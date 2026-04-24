"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { API_BASE_URL } from "@/lib/products";
import { CartItem, Order, Product, User } from "@/types/shop";

type ShopContextValue = {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  user: User | null;
  loading: boolean;
  addToCart: (productId: number, quantity?: number) => Promise<string | null>;
  updateCartItem: (productId: number, quantity: number) => Promise<string | null>;
  removeCartItem: (productId: number) => Promise<string | null>;
  refreshProducts: () => Promise<void>;
  refreshCart: () => Promise<void>;
  refreshOrders: () => Promise<void>;
  getCartCount: () => number;
  getCartTotal: () => number;
  login: (email: string, password: string) => Promise<string | null>;
  register: (name: string, email: string, password: string) => Promise<string | null>;
  logout: () => void;
  placeOrder: () => Promise<{ orderId?: number; error?: string }>;
  updateStock: (productId: number, stock: number) => Promise<string | null>;
};

const ShopContext = createContext<ShopContextValue | undefined>(undefined);
const STORAGE_KEY = "novashop_auth_v1";

function readSnapshot(): { token: string | null; user: User | null } {
  if (typeof window === "undefined") return { token: null, user: null };
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return { token: null, user: null };
  try {
    return JSON.parse(raw) as { token: string | null; user: User | null };
  } catch {
    return { token: null, user: null };
  }
}

async function parseResponse<T>(response: Response): Promise<T> {
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error((json as { message?: string }).message || "请求失败");
  }
  return json as T;
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const initial = readSnapshot();
  const [token, setToken] = useState<string | null>(initial.token);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [user, setUser] = useState<User | null>(initial.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
  }, [token, user]);

  const request = useCallback(
    async <T,>(path: string, options?: RequestInit): Promise<T> => {
      const headers = new Headers(options?.headers);
      headers.set("Content-Type", "application/json");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
      return parseResponse<T>(response);
    },
    [token],
  );

  const requestWithToken = useCallback(
    async <T,>(path: string, authToken: string): Promise<T> => {
      const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      });
      return parseResponse<T>(response);
    },
    [],
  );

  const refreshProducts = useCallback(async () => {
    const list = await fetch(`${API_BASE_URL}/products`).then((res) =>
      parseResponse<Product[]>(res),
    );
    setProducts(list);
  }, []);

  const refreshCart = useCallback(async () => {
    if (!token) {
      setCart([]);
      return;
    }
    const data = await request<{ items: CartItem[]; total: number }>("/cart");
    setCart(data.items || []);
  }, [request, token]);

  const refreshOrders = useCallback(async () => {
    if (!token) {
      setOrders([]);
      return;
    }
    const list = await request<Order[]>("/orders");
    setOrders(list || []);
  }, [request, token]);

  useEffect(() => {
    let mounted = true;
    async function bootstrap() {
      try {
        setLoading(true);
        const productList = await fetch(`${API_BASE_URL}/products`).then((res) =>
          parseResponse<Product[]>(res),
        );
        if (mounted) setProducts(productList || []);
        if (token) {
          const [cartData, orderData] = await Promise.all([
            request<{ items: CartItem[]; total: number }>("/cart"),
            request<Order[]>("/orders"),
          ]);
          if (mounted) {
            setCart(cartData.items || []);
            setOrders(orderData || []);
          }
        }
      } catch {
        if (mounted) {
          setCart([]);
          setOrders([]);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    bootstrap();
    return () => {
      mounted = false;
    };
  }, [request, token]);

  const addToCart = useCallback(
    async (productId: number, quantity = 1) => {
      try {
        if (!token) return "请先登录后再加入购物车";
        await request("/cart", {
          method: "POST",
          body: JSON.stringify({ productId, quantity }),
        });
        await refreshCart();
        return null;
      } catch (error) {
        return error instanceof Error ? error.message : "加入购物车失败";
      }
    },
    [request, refreshCart, token],
  );

  const updateCartItem = useCallback(
    async (productId: number, quantity: number) => {
      try {
        await request(`/cart/${productId}`, {
          method: "PUT",
          body: JSON.stringify({ quantity }),
        });
        await refreshCart();
        return null;
      } catch (error) {
        return error instanceof Error ? error.message : "更新购物车失败";
      }
    },
    [request, refreshCart],
  );

  const removeCartItem = useCallback(
    async (productId: number) => {
      try {
        await request(`/cart/${productId}`, { method: "DELETE" });
        await refreshCart();
        return null;
      } catch (error) {
        return error instanceof Error ? error.message : "删除购物车商品失败";
      }
    },
    [request, refreshCart],
  );

  const getCartCount = useCallback(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  );

  const getCartTotal = useCallback(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart],
  );

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const data = await fetch(`${API_BASE_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }).then((res) =>
          parseResponse<{ token: string; user: User }>(res),
        );

        setToken(data.token);
        setUser(data.user);
        const [cartData, orderData] = await Promise.all([
          requestWithToken<{ items: CartItem[]; total: number }>("/cart", data.token),
          requestWithToken<Order[]>("/orders", data.token),
        ]);
        setCart(cartData.items || []);
        setOrders(orderData || []);
        return null;
      } catch (error) {
        return error instanceof Error ? error.message : "登录失败";
      }
    },
    [requestWithToken],
  );

  const register = useCallback(async (name: string, email: string, password: string) => {
    try {
      const data = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      }).then((res) =>
        parseResponse<{ token: string; user: User }>(res),
      );

      setToken(data.token);
      setUser(data.user);
      setCart([]);
      setOrders([]);
      return null;
    } catch (error) {
      return error instanceof Error ? error.message : "注册失败";
    }
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    setCart([]);
    setOrders([]);
  }, []);

  const placeOrder = useCallback(async () => {
    try {
      if (!token) return { error: "请先登录再下单" };
      const order = await request<Order>("/orders", { method: "POST" });
      await Promise.all([refreshCart(), refreshOrders(), refreshProducts()]);
      return { orderId: order.id };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "下单失败" };
    }
  }, [refreshCart, refreshOrders, refreshProducts, request, token]);

  const updateStock = useCallback(
    async (productId: number, stock: number) => {
      try {
        await request(`/inventory/${productId}`, {
          method: "PUT",
          body: JSON.stringify({ stock }),
        });
        await refreshProducts();
        return null;
      } catch (error) {
        return error instanceof Error ? error.message : "库存更新失败";
      }
    },
    [refreshProducts, request],
  );

  const value = useMemo(
    () => ({
      products,
      cart,
      orders,
      user,
      loading,
      addToCart,
      updateCartItem,
      removeCartItem,
      refreshProducts,
      refreshCart,
      refreshOrders,
      getCartCount,
      getCartTotal,
      login,
      register,
      logout,
      placeOrder,
      updateStock,
    }),
    [
      products,
      cart,
      orders,
      user,
      loading,
      addToCart,
      updateCartItem,
      removeCartItem,
      refreshProducts,
      refreshCart,
      refreshOrders,
      getCartCount,
      getCartTotal,
      login,
      register,
      logout,
      placeOrder,
      updateStock,
    ],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}

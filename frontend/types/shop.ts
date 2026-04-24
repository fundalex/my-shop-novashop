export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  stock: number;
  createdAt?: string;
  updatedAt?: string;
};

export type CartItem = {
  id: number;
  productId: number;
  quantity: number;
  product: Product;
};

export type User = {
  id: number;
  name: string;
  email: string;
};

export type OrderItem = {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  product: Product;
};

export type Order = {
  id: number;
  items: OrderItem[];
  total: number;
  createdAt: string;
  status: "PENDING" | "PAID" | "SHIPPED" | "COMPLETED" | "CANCELED";
};

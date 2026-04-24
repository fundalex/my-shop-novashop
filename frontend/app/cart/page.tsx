"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useShop } from "@/context/shop-context";
import { getProductEmoji } from "@/lib/products";

export default function CartPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const { cart, user, updateCartItem, removeCartItem, getCartTotal, placeOrder } = useShop();

  const total = getCartTotal();

  const handleCheckout = async () => {
    if (!user) {
      setMessage("请先登录再下单。");
      router.push("/login");
      return;
    }
    const result = await placeOrder();
    if (result.orderId) {
      setMessage(`下单成功，订单号 ${result.orderId}`);
      router.push("/orders");
    } else if (result.error) {
      setMessage(result.error);
    }
  };

  return (
    <div className="w-full space-y-6">
      <h1 className="text-3xl font-bold">购物车</h1>
      {cart.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-slate-600">购物车还是空的，去挑几件好物吧。</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
          >
            去逛逛
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {cart.map((item) => (
              <div key={item.productId} className="card flex items-center gap-3 p-4">
                <div className="text-3xl">{getProductEmoji(item.product.id)}</div>
                <div className="flex-1">
                  <p className="font-semibold">{item.product.title}</p>
                  <p className="text-sm text-slate-600">¥{item.product.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={async () => {
                      if (item.quantity <= 1) {
                        const error = await removeCartItem(item.productId);
                        if (error) setMessage(error);
                        return;
                      }
                      const error = await updateCartItem(item.productId, item.quantity - 1);
                      if (error) setMessage(error);
                    }}
                    className="h-8 w-8 rounded border border-slate-300"
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={async () => {
                      const error = await updateCartItem(item.productId, item.quantity + 1);
                      if (error) setMessage(error);
                    }}
                    className="h-8 w-8 rounded border border-slate-300"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={async () => {
                    const error = await removeCartItem(item.productId);
                    if (error) setMessage(error);
                  }}
                  className="text-sm text-red-500"
                >
                  删除
                </button>
              </div>
            ))}
          </div>
          <aside className="card h-fit p-5">
            <h2 className="text-lg font-semibold">订单汇总</h2>
            <div className="mt-4 flex justify-between text-slate-600">
              <span>商品总价</span>
              <span>¥{total}</span>
            </div>
            <div className="mt-2 flex justify-between text-slate-600">
              <span>运费</span>
              <span>免运费</span>
            </div>
            <div className="mt-4 flex justify-between text-lg font-bold">
              <span>应付总额</span>
              <span className="text-blue-600">¥{total}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="mt-5 w-full rounded-lg bg-blue-600 py-2.5 text-white hover:bg-blue-700"
            >
              立即下单
            </button>
            {message ? <p className="mt-3 text-sm text-slate-600">{message}</p> : null}
          </aside>
        </div>
      )}
    </div>
  );
}

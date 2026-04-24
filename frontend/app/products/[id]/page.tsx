"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useMemo, useState } from "react";
import { useShop } from "@/context/shop-context";
import { getProductEmoji } from "@/lib/products";

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [message, setMessage] = useState("");
  const id = Number(params.id);
  const { products, addToCart, updateStock, user, loading } = useShop();
  const product = useMemo(() => products.find((item) => item.id === id), [id, products]);

  if (loading) {
    return <div className="card w-full p-6 text-slate-500">商品加载中...</div>;
  }
  if (!product) notFound();

  const handleAddToCart = async () => {
    const error = await addToCart(product.id);
    setMessage(error ? error : "已加入购物车");
  };

  const handleSetStock = async () => {
    const nextStock = Math.max(0, product.stock - 1);
    const error = await updateStock(product.id, nextStock);
    setMessage(error ? error : `库存已更新为 ${nextStock}`);
  };

  return (
    <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="card flex min-h-80 items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 text-8xl">
        {getProductEmoji(product.id)}
      </div>
      <section className="card p-6">
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="mt-3 text-slate-600">{product.description}</p>
        <div className="mt-4 flex items-center gap-3">
          <span className="text-3xl font-bold text-blue-600">¥{product.price}</span>
        </div>
        <div className="mt-4 text-sm text-slate-600">库存：{product.stock}</div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={handleAddToCart}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
          >
            加入购物车
          </button>
          {user ? (
            <button
              onClick={handleSetStock}
              className="rounded-lg border border-slate-300 px-5 py-2.5 hover:bg-slate-100"
            >
              库存 -1
            </button>
          ) : null}
          <Link
            href="/products"
            className="rounded-lg border border-slate-300 px-5 py-2.5 hover:bg-slate-100"
          >
            返回商品列表
          </Link>
        </div>
        {message ? <p className="mt-3 text-sm text-slate-600">{message}</p> : null}
      </section>
    </div>
  );
}

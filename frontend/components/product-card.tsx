"use client";

import Link from "next/link";
import { useState } from "react";
import { useShop } from "@/context/shop-context";
import { getProductEmoji } from "@/lib/products";
import { Product } from "@/types/shop";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useShop();
  const [message, setMessage] = useState("");

  const handleAdd = async () => {
    const error = await addToCart(product.id);
    setMessage(error ? error : "已加入购物车");
    setTimeout(() => setMessage(""), 1500);
  };

  return (
    <article className="card flex h-full flex-col p-4">
      <div className="mb-3 flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-slate-100 text-5xl">
        {getProductEmoji(product.id)}
      </div>
      <h3 className="line-clamp-2 text-base font-semibold">{product.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-slate-600">{product.description}</p>
      <div className="mt-3 flex items-end gap-2">
        <span className="text-xl font-bold text-blue-600">¥{product.price}</span>
        <span className="text-xs text-slate-500">库存 {product.stock}</span>
      </div>
      <div className="mt-4 flex gap-2">
        <Link
          href={`/products/${product.id}`}
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-center text-sm hover:bg-slate-100"
        >
          查看详情
        </Link>
        <button
          onClick={handleAdd}
          className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
        >
          加入购物车
        </button>
      </div>
      {message ? <p className="mt-2 text-xs text-slate-500">{message}</p> : null}
    </article>
  );
}

"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { useShop } from "@/context/shop-context";

export default function Home() {
  const { products, loading } = useShop();
  const featured = products.slice(0, 3);

  return (
    <div className="flex w-full flex-col gap-8">
      <section className="card relative overflow-hidden p-8">
        <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-blue-100" />
        <div className="relative z-10 max-w-2xl">
          <p className="mb-2 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">
            春季上新，限时 88 折
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            精选好物，一站式购齐
          </h1>
          <p className="mt-3 text-slate-600">
            从数码穿戴到家居生活，NovaShop 为你提供高品质、好价格、快配送的购物体验。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
            >
              立即选购
            </Link>
            <Link
              href="/orders"
              className="rounded-lg border border-slate-300 px-5 py-2.5 hover:bg-slate-100"
            >
              查看我的订单
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">热门推荐</h2>
          <Link href="/products" className="text-sm text-blue-600">
            查看全部商品
          </Link>
        </div>
        {loading ? (
          <div className="card p-6 text-slate-500">商品加载中...</div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

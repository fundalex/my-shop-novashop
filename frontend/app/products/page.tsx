"use client";

import { ProductCard } from "@/components/product-card";
import { useShop } from "@/context/shop-context";

export default function ProductsPage() {
  const { products, loading } = useShop();

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-3xl font-bold">全部商品</h1>
        <p className="mt-2 text-slate-600">
          共 {products.length} 件商品，支持移动端浏览和快速加入购物车。
        </p>
      </div>
      {loading ? (
        <div className="card p-6 text-slate-500">商品加载中...</div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

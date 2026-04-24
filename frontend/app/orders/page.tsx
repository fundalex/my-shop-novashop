"use client";

import Link from "next/link";
import { useShop } from "@/context/shop-context";

const statusMap: Record<string, string> = {
  PENDING: "待处理",
  PAID: "已支付",
  SHIPPED: "运输中",
  COMPLETED: "已完成",
  CANCELED: "已取消",
};

export default function OrdersPage() {
  const { orders, user } = useShop();

  if (!user) {
    return (
      <div className="card mx-auto w-full max-w-lg p-8 text-center">
        <h1 className="text-2xl font-bold">请先登录</h1>
        <p className="mt-2 text-slate-600">登录后可查看订单状态和历史购买记录。</p>
        <Link
          href="/login"
          className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          去登录
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full space-y-5">
      <h1 className="text-3xl font-bold">我的订单</h1>
      {orders.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-slate-600">你还没有订单，先去选购一些商品吧。</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-white"
          >
            去购物
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold">订单号：{order.id}</p>
                  <p className="text-sm text-slate-600">
                    下单时间：{new Date(order.createdAt).toLocaleString("zh-CN")}
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">
                  {statusMap[order.status] || order.status}
                </span>
              </div>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                {order.items.map((item) => {
                  return (
                    <p key={item.productId}>
                      {item.product?.title || `商品#${item.productId}`} × {item.quantity}
                    </p>
                  );
                })}
              </div>
              <p className="mt-4 text-right text-lg font-bold text-blue-600">
                合计：¥{order.total}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

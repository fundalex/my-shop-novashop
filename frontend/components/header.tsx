"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShop } from "@/context/shop-context";

const links = [
  { href: "/", label: "首页" },
  { href: "/products", label: "商品" },
  { href: "/cart", label: "购物车" },
  { href: "/orders", label: "我的订单" },
];

export function Header() {
  const pathname = usePathname();
  const { getCartCount, user, logout } = useShop();
  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold text-blue-600">
          NovaShop
        </Link>
        <nav className="flex items-center gap-1 rounded-full bg-slate-100 p-1 text-sm sm:gap-2">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1.5 transition ${
                  active ? "bg-white text-blue-600 shadow-sm" : "text-slate-600"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
            {cartCount}
          </span>
        </nav>
        <div className="flex items-center gap-2 text-sm">
          {user ? (
            <>
              <span className="hidden text-slate-600 sm:inline">
                你好，{user.name}
              </span>
              <button
                onClick={logout}
                className="rounded-lg border border-slate-200 px-3 py-1.5 hover:bg-slate-100"
              >
                退出
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-lg px-3 py-1.5 hover:bg-slate-100">
                登录
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700"
              >
                注册
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useShop } from "@/context/shop-context";

export default function LoginPage() {
  const { login } = useShop();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const message = await login(email, password);
    if (message) {
      setError(message);
      return;
    }
    router.push("/");
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <form onSubmit={onSubmit} className="card space-y-4 p-6">
        <h1 className="text-2xl font-bold">登录账号</h1>
        <label className="block space-y-1">
          <span className="text-sm text-slate-700">邮箱</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-200 focus:ring"
            placeholder="you@example.com"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-sm text-slate-700">密码</span>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-200 focus:ring"
            placeholder="至少 6 位"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2.5 text-white hover:bg-blue-700"
        >
          登录
        </button>
        {error ? <p className="text-sm text-red-500">{error}</p> : null}
        <p className="text-sm text-slate-600">
          还没有账号？{" "}
          <Link href="/register" className="text-blue-600">
            去注册
          </Link>
        </p>
      </form>
    </div>
  );
}

"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useShop } from "@/context/shop-context";

export default function RegisterPage() {
  const { register } = useShop();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const message = await register(name, email, password);
    if (message) {
      setError(message);
      return;
    }
    router.push("/");
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <form onSubmit={onSubmit} className="card space-y-4 p-6">
        <h1 className="text-2xl font-bold">创建账号</h1>
        <label className="block space-y-1">
          <span className="text-sm text-slate-700">昵称</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-200 focus:ring"
            placeholder="Alex"
          />
        </label>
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
          立即注册
        </button>
        {error ? <p className="text-sm text-red-500">{error}</p> : null}
        <p className="text-sm text-slate-600">
          已有账号？{" "}
          <Link href="/login" className="text-blue-600">
            去登录
          </Link>
        </p>
      </form>
    </div>
  );
}

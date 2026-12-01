"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.get("username"),
          password: form.get("password"),
        }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Login failed.");
      router.push("/admin");
      router.refresh();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Login failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F1EC] px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-sm bg-white p-8 shadow-xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9B8063]">Evolve Windows</p>
        <h1 className="mt-2 text-3xl font-medium text-[#292A27]">Admin Login</h1>
        <label className="mt-6 block">
          <span className="mb-2 block text-xs font-bold uppercase text-stone-500">Username</span>
          <input name="username" required autoComplete="username" className="h-12 w-full border border-stone-200 px-4" />
        </label>
        <label className="mt-4 block">
          <span className="mb-2 block text-xs font-bold uppercase text-stone-500">Password</span>
          <input name="password" type="password" required autoComplete="current-password" className="h-12 w-full border border-stone-200 px-4" />
        </label>
        {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
        <button disabled={submitting} className="mt-6 h-12 w-full bg-[#292A27] text-sm font-semibold text-white disabled:opacity-60">
          {submitting ? "Signing in..." : "Sign in"}
        </button>
        <p className="mt-5 text-center text-sm text-stone-500">
          Customer?{" "}
          <Link href="/" className="font-semibold text-[#8A6948] hover:underline">
            Continue to the website
          </Link>
        </p>
      </form>
    </main>
  );
}

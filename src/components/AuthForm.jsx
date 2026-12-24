"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode }) {
  const router = useRouter();
  const isSignup = mode === "signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isSignup
        ? "/api/auth/signup"
        : "/api/auth/login";

      const body = isSignup
        ? { name, email, password }
        : { email, password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (isSignup) {
        router.push("/login");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafaf8] px-5 py-10">

      <div className="w-full max-w-[420px]">

        {/* Logo */}
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c5ed32] font-bold text-black">
            T
          </span>

          <span className="text-2xl font-bold tracking-tight text-[#171717]">
            TraceKit
          </span>
        </Link>

        {/* Form Card */}
        <div className="rounded-2xl border border-[#e9e9e3] bg-white p-8 shadow-sm">

          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold text-[#171717]">
              {isSignup ? "Create your account" : "Welcome back"}
            </h1>

            <p className="mt-2 text-sm text-[#777777]">
              {isSignup
                ? "Start capturing and sharing bugs with TraceKit."
                : "Log in to continue to your TraceKit workspace."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {isSignup && (
              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Full name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-[#e5e5df] px-4 py-3 text-sm outline-none transition focus:border-[#a5cf25]"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Email address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-lg border border-[#e5e5df] px-4 py-3 text-sm outline-none transition focus:border-[#a5cf25]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                minLength={8}
                required
                className="w-full rounded-lg border border-[#e5e5df] px-4 py-3 text-sm outline-none transition focus:border-[#a5cf25]"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#c5ed32] py-3 text-sm font-semibold text-[#171717] transition hover:bg-[#b6df25] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : isSignup
                  ? "Create account"
                  : "Log in"}
            </button>

          </form>

          <div className="mt-6 text-center text-sm text-[#777777]">
            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}

            <Link
              href={isSignup ? "/login" : "/signup"}
              className="ml-1 font-semibold text-[#171717] hover:underline"
            >
              {isSignup ? "Log in" : "Sign up"}
            </Link>
          </div>

        </div>

        <p className="mt-6 text-center text-xs text-[#999999]">
          © 2026 TraceKit. All rights reserved.
        </p>

      </div>
    </main>
  );
}
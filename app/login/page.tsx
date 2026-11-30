
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) throw loginError;

      window.location.href = "/member";
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-white">
      <div className="w-full max-w-md">
        <header className="mb-8 text-center">
          <div className="text-4xl font-bold">
            Do-U<span className="text-cyan-400">.com</span>
          </div>

          <p className="mt-3 text-sm text-cyan-300">
            One World. One Connection. Endless Possibilities.
          </p>

          <h1 className="mt-8 text-3xl font-bold">
            Member Sign In
          </h1>

          <p className="mt-2 text-slate-400">
            Welcome back to the Do-U Global Ecosystem.
          </p>
        </header>

        <form
          onSubmit={handleLogin}
          className="space-y-5 rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8"
        >
          <label className="block text-sm">
            Email Address
            <input
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white outline-none focus:border-cyan-400"
            />
          </label>

          <label className="block text-sm">
            Password
            <input
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white outline-none focus:border-cyan-400"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/50 bg-red-950/40 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-cyan-500 p-4 font-bold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          <div className="text-center text-sm text-slate-400">
            <a
              href="/signup"
              className="font-semibold text-cyan-300 hover:underline"
            >
              Create a Do-U Account
            </a>
          </div>
        </form>

        <footer className="mt-8 text-center text-xs text-slate-500">
          Do-U Holdings, Inc.
          <br />
          One World. One Connection. Endless Possibilities.
        </footer>
      </div>
    </main>
  );
}

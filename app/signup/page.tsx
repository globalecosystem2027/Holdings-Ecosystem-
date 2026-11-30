
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [accountType, setAccountType] = useState("individual");
  const [plan, setPlan] = useState("basic");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Your password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (!ageConfirmed) {
      setError("Please confirm that you are at least 13 years old.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error: signupError } =
        await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              first_name: firstName.trim(),
              last_name: lastName.trim(),
              display_name: `${firstName.trim()} ${lastName.trim()}`,
              account_type: accountType,
              selected_plan: plan,
            },
          },
        });

      if (signupError) throw signupError;

      if (data.session) {
        setMessage(
          "Your Do-U.com account has been created successfully. You can now sign in."
        );
      } else {
        setMessage(
          "Registration received! Please check your email for the verification link to complete your account registration."
        );
      }

      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration could not be completed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const plans = [
    { id: "basic", name: "Basic", monthly: "$9.99", annual: "$100" },
    { id: "premium", name: "Premium", monthly: "$20", annual: "$200" },
    {
      id: "business_pro",
      name: "Business Pro",
      monthly: "$50",
      annual: "$550",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 text-center">
          <div className="mb-3 text-4xl font-bold tracking-tight">
            <span className="text-white">Do-U</span>
            <span className="text-cyan-400">.com</span>
          </div>
          <p className="text-sm text-cyan-300">
            One World. One Connection. Endless Possibilities.
          </p>
          <h1 className="mt-7 text-3xl font-bold">
            Create Your Account
          </h1>
          <p className="mt-2 text-slate-300">
            Join the Do-U Global Connection and Opportunity Ecosystem.
          </p>
        </header>

        <form
          onSubmit={handleSignup}
          className="space-y-6 rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-xl sm:p-8"
        >
          <section>
            <h2 className="mb-4 text-lg font-semibold text-cyan-300">
              Personal Information
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                First Name
                <input
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  autoComplete="given-name"
                  className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white outline-none focus:border-cyan-400"
                  placeholder="First name"
                />
              </label>

              <label className="block text-sm">
                Last Name
                <input
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  autoComplete="family-name"
                  className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white outline-none focus:border-cyan-400"
                  placeholder="Last name"
                />
              </label>
            </div>

            <label className="mt-4 block text-sm">
              Email Address
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white outline-none focus:border-cyan-400"
                placeholder="you@example.com"
              />
            </label>
          </section>

          <section>
            <h2 className="mb-4 text-lg font-semibold text-cyan-300">
              Account Type
            </h2>

            <select
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white"
            >
              <option value="individual">Individual Member</option>
              <option value="business">Business Member</option>
              <option value="merchant">Merchant / Vendor</option>
            </select>
          </section>

          <section>
            <h2 className="mb-4 text-lg font-semibold text-cyan-300">
              Select a Membership Plan
            </h2>

            <div className="space-y-3">
              {plans.map((item) => (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-4 ${
                    plan === item.id
                      ? "border-cyan-400 bg-cyan-950/40"
                      : "border-slate-700 bg-slate-800"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="plan"
                      value={item.id}
                      checked={plan === item.id}
                      onChange={() => setPlan(item.id)}
                      className="accent-cyan-400"
                    />
                    <span className="font-semibold">{item.name}</span>
                  </span>

                  <span className="text-right text-sm text-slate-300">
                    {item.monthly} / month
                    <br />
                    {item.annual} / year
                  </span>
                </label>
              ))}
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Selecting a plan here does not charge you. Payment and membership
              activation will be completed through a secure payment process.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-lg font-semibold text-cyan-300">
              Create Your Password
            </h2>

            <label className="block text-sm">
              Password
              <input
                required
                type="password"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white"
                placeholder="At least 8 characters"
              />
            </label>

            <label className="mt-4 block text-sm">
              Confirm Password
              <input
                required
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white"
                placeholder="Enter your password again"
              />
            </label>
          </section>

          <label className="flex items-start gap-3 text-sm text-slate-300">
            <input
              required
              type="checkbox"
              checked={ageConfirmed}
              onChange={(e) => setAgeConfirmed(e.target.checked)}
              className="mt-1 accent-cyan-400"
            />
            <span>
              I confirm that I am at least 13 years old.
            </span>
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/50 bg-red-950/40 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}

          {message && (
            <p
              role="status"
              className="rounded-lg border border-green-500/50 bg-green-950/40 p-3 text-sm text-green-300"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-cyan-500 p-4 font-bold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Do-U Account"}
          </button>

          <p className="text-center text-sm text-slate-400">
            Already registered?{" "}
            <a href="/login" className="font-semibold text-cyan-300">
              Sign in
            </a>
          </p>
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

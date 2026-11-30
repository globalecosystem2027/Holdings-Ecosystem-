
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const plans = [
  { id: "basic", name: "Basic", monthly: 9.99, annual: 100 },
  { id: "premium", name: "Premium", monthly: 20, annual: 200 },
  { id: "business_pro", name: "Business Pro", monthly: 50, annual: 550 },
];

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [accountType, setAccountType] = useState("individual");
  const [plan, setPlan] = useState("basic");
  const [billing, setBilling] = useState("monthly");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const selectedPlan = plans.find((item) => item.id === plan)!;
  const selectedPrice =
    billing === "monthly"
      ? selectedPlan.monthly
      : selectedPlan.annual;

  const fieldClass =
    "mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white";

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!ageConfirmed) {
      setError("Please confirm that you are at least 18 years old to register for a paid membership.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error: signupError } =
        await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              first_name: firstName.trim(),
              last_name: lastName.trim(),
              display_name: `${firstName.trim()} ${lastName.trim()}`,
              account_type: accountType,
              membership_tier: plan,
              billing_cycle:
                billing === "annual" ? "yearly" : "monthly",
            },
          },
        });

      if (signupError) throw signupError;

      setMessage(
        data.session
          ? "Your account has been created. Payment setup is the next step."
          : "Registration received. Please check your email for verification."
      );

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

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 text-center">
          <div className="text-4xl font-bold">
            Do-U<span className="text-cyan-400">.com</span>
          </div>
          <p className="mt-3 text-sm text-cyan-300">
            One World. One Connection. Endless Possibilities.
          </p>
          <h1 className="mt-7 text-3xl font-bold">
            Create Your Account
          </h1>
          <p className="mt-2 text-slate-300">
            Join the Do-U.com Global Ecosystem.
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
              <label className="text-sm">
                First Name
                <input
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  autoComplete="given-name"
                  className={fieldClass}
                />
              </label>

              <label className="text-sm">
                Last Name
                <input
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  autoComplete="family-name"
                  className={fieldClass}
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
                className={fieldClass}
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
              className={fieldClass}
            >
              <option value="individual">Individual Member</option>
              <option value="business">Business Member</option>
              <option value="merchant">Merchant / Vendor</option>
            </select>
          </section>

          <section>
            <h2 className="mb-4 text-lg font-semibold text-cyan-300">
              Choose Your Membership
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
                    ${item.monthly.toFixed(2)} / month
                    <br />
                    ${item.annual.toFixed(2)} / year
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-lg font-semibold text-cyan-300">
              Billing Frequency
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded-lg border p-3 font-semibold ${
                  billing === "monthly"
                    ? "border-cyan-400 bg-cyan-950 text-cyan-300"
                    : "border-slate-600 bg-slate-800"
                }`}
              >
                Monthly
              </button>

              <button
                type="button"
                onClick={() => setBilling("annual")}
                className={`rounded-lg border p-3 font-semibold ${
                  billing === "annual"
                    ? "border-cyan-400 bg-cyan-950 text-cyan-300"
                    : "border-slate-600 bg-slate-800"
                }`}
              >
                Annual
              </button>
            </div>

            <div className="mt-4 rounded-lg bg-slate-800 p-4">
              <p className="text-sm text-slate-300">
                Your selected membership price
              </p>
              <p className="mt-1 text-2xl font-bold text-cyan-300">
                ${selectedPrice.toFixed(2)}
              </p>
              <p className="text-sm text-slate-400">
                {selectedPlan.name} · {billing === "annual" ? "Annual billing" : "Monthly billing"}
              </p>
            </div>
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
                className={fieldClass}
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
                className={fieldClass}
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
              I confirm that I am at least 18 years old and authorized
              to register for this paid membership.
            </span>
          </label>

          {error && (
            <p role="alert" className="rounded-lg bg-red-950 p-3 text-sm text-red-300">
              {error}
            </p>
          )}

          {message && (
            <p role="status" className="rounded-lg bg-green-950 p-3 text-sm text-green-300">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-cyan-500 p-4 font-bold text-slate-950 hover:bg-cyan-400 disabled:opacity-60"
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

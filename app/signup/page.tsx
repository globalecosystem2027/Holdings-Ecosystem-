
"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const plans = [
  {
    name: "Basic",
    monthly: 9.99,
    yearly: 100,
    description: "Basic Do-U Global Ecosystem membership.",
  },
  {
    name: "Premium",
    monthly: 20,
    yearly: 200,
    description: "Premium Do-U Global Ecosystem membership.",
  },
  {
    name: "Business Pro",
    monthly: 50,
    yearly: 550,
    description: "Business-focused Do-U membership.",
  },
];

const accountTypes = [
  "Individual",
  "Family",
  "Business",
  "Merchant",
  "Vendor",
];

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("Individual");
  const [plan, setPlan] = useState("Basic");
  const [billing, setBilling] = useState("monthly");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const selectedPlan = plans.find((p) => p.name === plan)!;
  const price =
    billing === "monthly"
      ? selectedPlan.monthly
      : selectedPlan.yearly;

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            account_type: accountType,
            membership_plan: plan,
            billing_interval: billing,
            membership_price: price,
            currency: "USD",
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        setMessage(
          data.session
            ? "Your account has been created successfully."
            : "Account created. Please check your email to confirm your registration."
        );
      }
    } catch (error: unknown) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Registration could not be completed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white px-5 py-12">
      <div className="max-w-3xl mx-auto">

        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-cyan-400">
            Do-U.com
          </h1>

          <h2 className="text-2xl font-semibold mt-4">
            Become a Global Member
          </h2>

          <p className="text-slate-300 mt-3">
            One World. One Connection. Endless Possibilities.
          </p>
        </header>

        <form
          onSubmit={handleSignup}
          className="bg-slate-900 border border-slate-700 rounded-2xl p-6 space-y-6"
        >
          <div>
            <label className="block mb-2">Full Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block mb-2">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block mb-2">Password</label>
            <input
              required
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600"
              placeholder="Create a password"
            />
          </div>

          <div>
            <label className="block mb-2">Account Type</label>
            <select
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600"
            >
              {accountTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <section>
            <h3 className="text-xl font-bold text-cyan-400 mb-4">
              Choose Your Membership
            </h3>

            <div className="grid gap-4">
              {plans.map((p) => (
                <button
                  type="button"
                  key={p.name}
                  onClick={() => setPlan(p.name)}
                  className={`text-left p-4 rounded-xl border ${
                    plan === p.name
                      ? "border-cyan-400 bg-slate-800"
                      : "border-slate-700 bg-slate-900"
                  }`}
                >
                  <div className="flex justify-between gap-3">
                    <strong>{p.name}</strong>
                    <span className="text-cyan-400">
                      {billing === "monthly"
                        ? `$${p.monthly}/month`
                        : `$${p.yearly}/year`}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 mt-2">
                    {p.description}
                  </p>
                </button>
              ))}
            </div>
          </section>

          <div>
            <label className="block mb-2">Billing Frequency</label>
            <select
              value={billing}
              onChange={(e) => setBilling(e.target.value)}
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600"
            >
              <option value="monthly">Monthly</option>
              <option value="yearly">Annual</option>
            </select>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <p className="text-slate-300">Selected Membership</p>
            <p className="text-xl font-bold text-cyan-400">
              {plan}
            </p>
            <p className="text-2xl font-bold mt-2">
              ${price.toFixed(2)} USD
              <span className="text-sm text-slate-400">
                /{billing === "monthly" ? "month" : "year"}
              </span>
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold p-4 rounded-xl disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create My Do-U Account"}
          </button>

          {message && (
            <p className="text-center text-cyan-300">
              {message}
            </p>
          )}
        </form>

        <footer className="text-center text-slate-400 text-sm mt-8">
          Do-U Holdings, Inc.
          <p>A Global Connection and Opportunity Ecosystem</p>
          <p className="mt-2">
            One World. One Connection. Endless Possibilities.
          </p>
        </footer>

      </div>
    </main>
  );
}


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const dashboardSections = [
  {
    title: "My Profile",
    description: "Manage your personal information and account details.",
    icon: "👤",
  },
  {
    title: "Membership",
    description: "View your selected membership plan and account status.",
    icon: "⭐",
  },
  {
    title: "Global Business Network",
    description: "Connect with businesses, merchants, suppliers, and vendors.",
    icon: "🌐",
  },
  {
    title: "Do-U Connect",
    description: "Communication tools for members and business connections.",
    icon: "💬",
  },
  {
    title: "Commercial Compliance & Repairs",
    description: "Connect with commercial repair and compliance service providers.",
    icon: "🚛",
  },
  {
    title: "Travel & Experiences",
    description: "Explore travel, attractions, restaurants, and destinations.",
    icon: "✈️",
  },
];

export default function MemberDashboard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMember() {
      const supabase = createClient();

      const { data, error: authError } = await supabase.auth.getUser();

      if (!active) return;

      if (authError || !data.user) {
        router.replace("/login");
        return;
      }

      setEmail(data.user.email ?? "");
      setLoading(false);
    }

    loadMember();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSignOut() {
    setSigningOut(true);
    setError("");

    const supabase = createClient();
    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
      setError("Unable to sign out. Please try again.");
      setSigningOut(false);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-cyan-300">
        Loading your Do-U member dashboard...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900 px-4 py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-3xl font-bold">
              Do-U<span className="text-cyan-400">.com</span>
            </div>
            <p className="mt-1 text-xs text-cyan-300">
              One World. One Connection. Endless Possibilities.
            </p>
          </div>

          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="rounded-lg border border-cyan-500 px-4 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-950 disabled:opacity-60"
          >
            {signingOut ? "Signing Out..." : "Sign Out"}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <section className="mb-10 rounded-2xl border border-cyan-800 bg-gradient-to-r from-slate-900 to-cyan-950 p-6 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
            Member Dashboard
          </p>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Welcome to Do-U.com
          </h1>

          <p className="mt-3 break-all text-slate-300">
            Signed in as: {email}
          </p>

          <p className="mt-5 max-w-2xl text-slate-300">
            Your central starting point for connecting with people,
            families, communities, businesses, and opportunities.
          </p>
        </section>

        {error && (
          <p
            role="alert"
            className="mb-6 rounded-lg border border-red-500/50 bg-red-950/40 p-4 text-sm text-red-300"
          >
            {error}
          </p>
        )}

        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Your Ecosystem</h2>
            <p className="mt-2 text-slate-400">
              Explore the services planned for your Do-U membership.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dashboardSections.map((section) => (
              <article
                key={section.title}
                className="rounded-xl border border-slate-700 bg-slate-900 p-6 transition hover:border-cyan-500"
              >
                <div className="text-3xl">{section.icon}</div>

                <h3 className="mt-4 text-lg font-bold text-cyan-300">
                  {section.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {section.description}
                </p>

                <p className="mt-5 inline-block rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">
                  Coming soon
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-800 py-6 text-center text-xs text-slate-500">
          Do-U Holdings, Inc.
          <br />
          One World. One Connection. Endless Possibilities.
        </footer>
      </div>
    </main>
  );
}

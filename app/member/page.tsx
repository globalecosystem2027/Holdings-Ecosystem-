
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function MemberDashboard() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    async function loadMember() {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      setEmail(data.user.email ?? "");
      setLoading(false);
    }

    loadMember();
  }, [router, supabase]);

  async function handleSignOut() {
    setSigningOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      setSigningOut(false);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Loading your member dashboard...
      </main>
    );
  }

  const sections = [
    {
      title: "My Profile",
      description: "Manage your personal information and account.",
    },
    {
      title: "Membership",
      description: "View your membership plan and account status.",
    },
    {
      title: "Global Business Network",
      description: "Connect with businesses, merchants, and suppliers.",
    },
    {
      title: "Do-U Connect",
      description: "Communication, messaging, and business connections.",
    },
    {
      title: "Commercial Compliance & Repairs",
      description: "Connect with commercial repair and compliance providers.",
    },
    {
      title: "Travel & Experiences",
      description: "Explore destinations, attractions, and experiences.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-cyan-900 bg-slate-900 px-5 py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-cyan-400">
              Do-U.com
            </h1>
            <p className="text-sm text-slate-300">
              Global Connection and Opportunity Ecosystem
            </p>
          </div>

          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="rounded-lg border border-cyan-500 px-5 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-950 disabled:opacity-50"
          >
            {signingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8 rounded-2xl border border-cyan-900 bg-slate-900 p-6">
          <p className="text-sm text-cyan-400">MEMBER DASHBOARD</p>

          <h2 className="mt-2 text-3xl font-bold">
            Welcome to Do-U.com
          </h2>

          <p className="mt-3 text-slate-300">
            Your global connection starts here.
          </p>

          <p className="mt-4 break-all text-sm text-slate-400">
            Signed in as: {email}
          </p>
        </div>

        <h3 className="mb-5 text-xl font-semibold">
          Your Ecosystem
        </h3>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <div
              key={section.title}
              className="rounded-xl border border-slate-700 bg-slate-900 p-6"
            >
              <h4 className="text-lg font-semibold text-cyan-300">
                {section.title}
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                {section.description}
              </p>

              <span className="mt-5 inline-block rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-300">
                Coming soon
              </span>
            </div>
          ))}
        </div>

        <footer className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-400">
          Do-U Holdings, Inc.
          <p className="mt-2">
            One World. One Connection. Endless Possibilities.
          </p>
        </footer>
      </section>
    </main>
  );
}

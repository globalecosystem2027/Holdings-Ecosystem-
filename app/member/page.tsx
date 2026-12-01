
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type MemberDetails = {
  full_name?: string;
  account_type?: string;
  membership_plan?: string;
  billing_interval?: string;
  membership_price?: number | string;
  currency?: string;
};

const ecosystemSections = [
  {
    title: "My Profile",
    description: "View and manage your member information.",
    icon: "👤",
  },
  {
    title: "Membership",
    description: "View your selected membership and account details.",
    icon: "⭐",
  },
  {
    title: "Global Business Network",
    description: "Discover businesses, merchants, vendors, and suppliers.",
    icon: "🌎",
  },
  {
    title: "Do-U Connect",
    description: "A future home for messaging, voice, and video connections.",
    icon: "💬",
  },
  {
    title: "Commercial Compliance & Repairs",
    description: "Connect with commercial repair and compliance providers.",
    icon: "🚛",
  },
  {
    title: "Family & Community",
    description: "Build connections with family and communities.",
    icon: "👨‍👩‍👧‍👦",
  },
  {
    title: "Travel & Experiences",
    description: "Explore destinations, attractions, and experiences.",
    icon: "✈️",
  },
  {
    title: "Member Opportunities",
    description: "Discover future business and networking opportunities.",
    icon: "🤝",
  },
];

export default function MemberDashboard() {
  const router = useRouter();

  const [member, setMember] = useState<MemberDetails>({});
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMember() {
      try {
        const supabase = createClient();
        const { data, error: authError } =
          await supabase.auth.getUser();

        if (authError || !data.user) {
          router.replace("/login");
          return;
        }

        if (!active) return;

        setEmail(data.user.email ?? "");
        setMember(data.user.user_metadata as MemberDetails);
        setLoading(false);
      } catch {
        if (active) {
          setError("Unable to load your account. Please sign in again.");
          setLoading(false);
        }
      }
    }

    loadMember();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSignOut() {
    setSigningOut(true);

    try {
      const supabase = createClient();
      const { error: signOutError } = await supabase.auth.signOut();

      if (signOutError) {
        setError(signOutError.message);
        setSigningOut(false);
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch {
      setError("Unable to sign out. Please try again.");
      setSigningOut(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p className="text-cyan-300">
          Loading your Do-U member dashboard...
        </p>
      </main>
    );
  }

  const displayName = member.full_name || "Do-U Member";
  const plan = member.membership_plan || "Not selected";
  const accountType = member.account_type || "Not specified";
  const billing = member.billing_interval || "Not selected";
  const price = Number(member.membership_price);
  const currency = member.currency || "USD";

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-cyan-900 bg-slate-900 px-5 py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-cyan-400">
              Do-U.com
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Global Connection and Opportunity Ecosystem
            </p>
          </div>

          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="rounded-lg border border-cyan-500 px-5 py-3 font-semibold text-cyan-300 hover:bg-cyan-950 disabled:opacity-50"
          >
            {signingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="rounded-2xl border border-cyan-800 bg-gradient-to-br from-slate-900 to-slate-800 p-7">
          <p className="text-sm font-semibold tracking-widest text-cyan-400">
            MEMBER DASHBOARD
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Welcome, {displayName}
          </h2>

          <p className="mt-3 text-slate-300">
            Your global connections and opportunities start here.
          </p>

          <p className="mt-4 break-all text-sm text-slate-400">
            Account email: {email}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-red-500 bg-red-950/40 p-4 text-red-300"
          >
            {error}
          </div>
        )}

        <section className="mt-8">
          <h3 className="mb-5 text-2xl font-bold">
            My Account Information
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">Account Type</p>
              <p className="mt-2 text-xl font-bold text-cyan-300">
                {accountType}
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">Membership Plan</p>
              <p className="mt-2 text-xl font-bold text-cyan-300">
                {plan}
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">Billing Selection</p>
              <p className="mt-2 text-xl font-bold capitalize text-cyan-300">
                {billing}
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">
                Selected Membership Price
              </p>
              <p className="mt-2 text-xl font-bold text-cyan-300">
                {Number.isFinite(price) && price > 0
                  ? `$${price.toFixed(2)} ${currency}`
                  : "Not available"}
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            This displays your signup selection. It does not indicate
            that payment has been collected or membership billing is active.
          </p>
        </section>

        <section className="mt-12">
          <div className="mb-6">
            <h3 className="text-2xl font-bold">
              Explore the Do-U Ecosystem
            </h3>
            <p className="mt-2 text-slate-400">
              Your central access point for the Do-U platform.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystemSections.map((section) => (
              <article
                key={section.title}
                className="rounded-xl border border-slate-700 bg-slate-900 p-6 transition hover:border-cyan-500"
              >
                <div className="text-3xl">
                  {section.icon}
                </div>

                <h4 className="mt-4 text-lg font-bold text-cyan-300">
                  {section.title}
                </h4>

                <p className="mt-3 min-h-16 text-sm leading-6 text-slate-300">
                  {section.description}
                </p>

                <span className="mt-5 inline-block rounded-full border border-cyan-900 bg-slate-800 px-3 py-2 text-xs text-cyan-300">
                  In Development
                </span>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-14 border-t border-slate-800 py-8 text-center">
          <p className="font-semibold text-cyan-400">
            Do-U Holdings, Inc.
          </p>

          <p className="mt-2 text-sm text-slate-400">
            One World. One Connection. Endless Possibilities.
          </p>
        </footer>
      </section>
    </main>
  );
}

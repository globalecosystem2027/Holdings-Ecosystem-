
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ProfilePage() {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [accountType, setAccountType] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      const user = data.user;
      const metadata = user.user_metadata ?? {};

      setEmail(user.email ?? "");
      setFirstName(metadata.first_name ?? "");
      setLastName(metadata.last_name ?? "");
      setAccountType(metadata.account_type ?? "individual");
      setLoading(false);
    }

    loadProfile();
  }, [router, supabase]);

  async function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);

    const { error } = await supabase.auth.updateUser({
      data: {
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        display_name: `${firstName.trim()} ${lastName.trim()}`.trim(),
      },
    });

    setSaving(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Your profile information has been updated.");
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Loading your profile...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-cyan-400">
              Do-U.com
            </h1>
            <p className="mt-2 text-slate-300">
              Member Profile
            </p>
          </div>

          <button
            onClick={() => router.push("/member")}
            className="rounded-lg border border-cyan-500 px-4 py-2 text-cyan-300"
          >
            Back to Dashboard
          </button>
        </header>

        <section className="rounded-2xl border border-cyan-900 bg-slate-900 p-6 sm:p-8">
          <h2 className="mb-2 text-2xl font-semibold">
            Your Account Information
          </h2>

          <p className="mb-7 text-sm text-slate-400">
            Review and update your member profile.
          </p>

          <form onSubmit={saveProfile} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                disabled
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-slate-400"
              />
              <p className="mt-2 text-xs text-slate-500">
                Your email address is managed through account settings.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                First Name
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                required
                maxLength={60}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Last Name
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                required
                maxLength={60}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Account Type
              </label>
              <input
                type="text"
                value={accountType}
                disabled
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 capitalize text-slate-400"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white hover:bg-cyan-500 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </form>
        </section>

        <footer className="mt-8 text-center text-sm text-slate-400">
          Do-U Holdings, Inc.
          <p className="mt-2">
            One World. One Connection. Endless Possibilities.
          </p>
        </footer>
      </div>
    </main>
  );
}

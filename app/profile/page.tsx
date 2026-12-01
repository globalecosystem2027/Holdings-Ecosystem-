
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type ProfileMetadata = {
  full_name?: string;
  first_name?: string;
  last_name?: string;
  account_type?: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [accountType, setAccountType] = useState("Individual");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      const { data, error: authError } = await supabase.auth.getUser();

      if (authError || !data.user) {
        router.replace("/login");
        return;
      }

      if (!active) return;

      const metadata = (data.user.user_metadata ?? {}) as ProfileMetadata;
      const fullName = metadata.full_name ?? "";
      const nameParts = fullName.trim().split(/\s+/).filter(Boolean);

      setEmail(data.user.email ?? "");
      setFirstName(metadata.first_name ?? nameParts[0] ?? "");
      setLastName(
        metadata.last_name ??
          (nameParts.length > 1 ? nameParts.slice(1).join(" ") : "")
      );
      setAccountType(metadata.account_type ?? "Individual");
      setLoading(false);
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [router, supabase]);

  async function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();

    if (!cleanFirstName || !cleanLastName) {
      setError("Please enter both your first and last name.");
      setSaving(false);
      return;
    }

    const fullName = `${cleanFirstName} ${cleanLastName}`;

    const { error: updateError } = await supabase.auth.updateUser({
      data: {
        first_name: cleanFirstName,
        last_name: cleanLastName,
        full_name: fullName,
        display_name: fullName,
      },
    });

    setSaving(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setMessage("Your profile has been updated successfully.");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p className="text-cyan-300">Loading your profile...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-cyan-400">Do-U.com</h1>
            <p className="mt-2 text-slate-300">Member Profile</p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/member")}
            className="rounded-lg border border-cyan-500 px-4 py-2 text-cyan-300 hover:bg-cyan-950"
          >
            Back to Dashboard
          </button>
        </header>

        <section className="rounded-2xl border border-cyan-900 bg-slate-900 p-6 sm:p-8">
          <h2 className="mb-2 text-2xl font-semibold">
            Your Account Information
          </h2>
          <p className="mb-7 text-sm text-slate-400">
            Review and update the name shown on your Do-U member account.
          </p>

          {message && (
            <div role="status" className="mb-5 rounded-lg border border-emerald-700 bg-emerald-950/40 p-3 text-emerald-300">
              {message}
            </div>
          )}

          {error && (
            <div role="alert" className="mb-5 rounded-lg border border-red-700 bg-red-950/40 p-3 text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={saveProfile} className="space-y-6">
            <div>
              <label htmlFor="profile-email" className="mb-2 block text-sm text-slate-300">
                Email Address
              </label>
              <input
                id="profile-email"
                type="email"
                value={email}
                disabled
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-slate-400"
              />
              <p className="mt-2 text-xs text-slate-500">
                Email changes are handled separately through account security settings.
              </p>
            </div>

            <div>
              <label htmlFor="first-name" className="mb-2 block text-sm text-slate-300">
                First Name
              </label>
              <input
                id="first-name"
                type="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                required
                maxLength={60}
                autoComplete="given-name"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label htmlFor="last-name" className="mb-2 block text-sm text-slate-300">
                Last Name
              </label>
              <input
                id="last-name"
                type="text"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                required
                maxLength={60}
                autoComplete="family-name"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label htmlFor="account-type" className="mb-2 block text-sm text-slate-300">
                Account Type
              </label>
              <input
                id="account-type"
                type="text"
                value={accountType}
                disabled
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 capitalize text-slate-400"
              />
              <p className="mt-2 text-xs text-slate-500">
                Contact support if your account type needs to be changed.
              </p>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving Profile..." : "Save Profile"}
            </button>
          </form>
        </section>

        <footer className="mt-8 text-center text-sm text-slate-400">
          <p className="font-semibold text-cyan-400">Do-U Holdings, Inc.</p>
          <p className="mt-2">One World. One Connection. Endless Possibilities.</p>
        </footer>
      </div>
    </main>
  );
}

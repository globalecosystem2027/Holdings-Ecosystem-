
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Business = {
  id: string;
  business_name: string;
  business_description: string | null;
  business_category: string | null;
  city: string | null;
  country: string | null;
};

export default function BusinessNetworkPage() {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadBusinesses() {
      const { data: userData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !userData.user) {
        router.replace("/login");
        return;
      }

      const { data, error } = await supabase
        .from("business_profiles")
        .select("*")
        .limit(100);

      if (error) {
        setMessage(
          "The business directory is not available yet. Please try again later."
        );
      } else {
        setBusinesses((data ?? []) as Business[]);
      }

      setLoading(false);
    }

    loadBusinesses();
  }, [router, supabase]);

  const filteredBusinesses = businesses.filter((business) => {
    const searchText = search.toLowerCase();

    return [
      business.business_name,
      business.business_description,
      business.business_category,
      business.city,
      business.country,
    ]
      .filter(Boolean)
      .some((value) => value!.toLowerCase().includes(searchText));
  });

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Loading Global Business Network...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-cyan-400">
              Do-U.com
            </h1>
            <p className="mt-2 text-slate-300">
              Global Business Network
            </p>
          </div>

          <button
            onClick={() => router.push("/member")}
            className="rounded-lg border border-cyan-500 px-4 py-2 text-cyan-300"
          >
            Member Dashboard
          </button>
        </header>

        <section className="mb-8 rounded-2xl border border-cyan-900 bg-slate-900 p-7">
          <p className="text-sm font-semibold text-cyan-400">
            CONNECT • DISCOVER • GROW
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            Global Business Network
          </h2>

          <p className="mt-3 max-w-2xl text-slate-300">
            Discover businesses, merchants, vendors, suppliers,
            and new opportunities across the Do-U.com ecosystem.
          </p>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search business name, category, or location..."
            className="mt-6 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
          />
        </section>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-semibold">
            Business Directory
          </h3>

          <span className="text-sm text-slate-400">
            {filteredBusinesses.length} businesses found
          </span>
        </div>

        {message && (
          <div className="mb-6 rounded-lg border border-amber-700 bg-amber-950/40 p-4 text-amber-200">
            {message}
          </div>
        )}

        {filteredBusinesses.length === 0 ? (
          <div className="rounded-xl border border-slate-700 bg-slate-900 p-8 text-center">
            <h4 className="text-lg font-semibold text-cyan-300">
              No businesses to display yet
            </h4>

            <p className="mt-3 text-sm text-slate-400">
              Business listings will appear here as businesses
              join the Do-U.com network.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBusinesses.map((business) => (
              <article
                key={business.id}
                className="rounded-xl border border-slate-700 bg-slate-900 p-6"
              >
                <h4 className="text-lg font-semibold text-cyan-300">
                  {business.business_name}
                </h4>

                {business.business_category && (
                  <p className="mt-2 text-xs text-cyan-500">
                    {business.business_category}
                  </p>
                )}

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {business.business_description ||
                    "Business description not provided."}
                </p>

                <p className="mt-4 text-sm text-slate-400">
                  {[business.city, business.country]
                    .filter(Boolean)
                    .join(", ") || "Location not provided"}
                </p>
              </article>
            ))}
          </div>
        )}

        <footer className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-400">
          Do-U Holdings, Inc.
          <p className="mt-2">
            One World. One Connection. Endless Possibilities.
          </p>
        </footer>
      </div>
    </main>
  );
}

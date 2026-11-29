
"use client";

import { useMemo, useState } from "react";

const divisions = [
  {
    icon: "🌐",
    name: "Do-U Global Membership",
    description:
      "A connected membership experience for individuals, families, businesses, merchants, and vendors.",
    features: ["Member profiles", "Membership access", "Personal and business connections"],
  },
  {
    icon: "🏢",
    name: "Do-U Business Network",
    description:
      "Connect buyers, suppliers, businesses, and global business opportunities.",
    features: ["Business discovery", "Buyer and supplier connections", "Quotes and purchase orders"],
  },
  {
    icon: "💬",
    name: "Do-U Connect",
    description:
      "A communication hub designed for personal connections and professional relationships.",
    features: ["Private messaging", "Voice communication", "One-to-one and group video calls"],
  },
  {
    icon: "🚛",
    name: "Do-U Commercial Compliance & Repairs",
    description:
      "Connect commercial drivers and fleets with independent repair and compliance service providers.",
    features: ["Repair provider discovery", "Inspection and repair records", "Do-U Global Compliance Record concept"],
  },
  {
    icon: "🛍️",
    name: "Do-U Global Marketplace",
    description:
      "Discover independent merchants, vendors, products, and services.",
    features: ["Merchant discovery", "Product and service listings", "Direct customer-to-merchant connections"],
  },
  {
    icon: "✈️",
    name: "Do-U Travel & Vacation",
    description:
      "Explore destinations, vacations, attractions, and travel experiences.",
    features: ["Destination discovery", "Vacation opportunities", "Attractions and experiences"],
  },
  {
    icon: "👨‍👩‍👧‍👦",
    name: "Do-U Family Connections",
    description:
      "Bring families together through communication and shared experiences.",
    features: ["Family connections", "Group communication", "Family-friendly resources"],
  },
  {
    icon: "🎬",
    name: "Do-U Entertainment",
    description:
      "Discover entertainment, recreation, activities, and experiences.",
    features: ["Entertainment discovery", "Recreation opportunities", "Activity listings"],
  },
  {
    icon: "🚘",
    name: "Do-U Transportation Services",
    description:
      "Explore transportation resources and connect with service providers.",
    features: ["Transportation resources", "Service provider discovery", "Travel support"],
  },
  {
    icon: "🤝",
    name: "Do-U Community Connections",
    description:
      "Connect neighborhoods, communities, organizations, and people around the world.",
    features: ["Community discovery", "Organization connections", "Community opportunities"],
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number | null>(null);

  const filteredDivisions = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return divisions;

    return divisions.filter((division) =>
      `${division.name} ${division.description} ${division.features.join(" ")}`
        .toLowerCase()
        .includes(term)
    );
  }, [search]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#061426] text-white">
      <header className="border-b border-white/10 bg-[#071a30]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-8">
          <a href="#" className="text-3xl font-extrabold tracking-tight">
            Do-U<span className="text-teal-400">.com</span>
          </a>

          <nav className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
            <a href="#about" className="hover:text-teal-300">About</a>
            <a href="#divisions" className="hover:text-teal-300">Divisions</a>
            <a href="#network" className="hover:text-teal-300">Our Network</a>
          </nav>
        </div>
      </header>

      <section className="relative border-b border-teal-400/20 bg-gradient-to-br from-[#0b2948] via-[#071a30] to-[#061426]">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-teal-300">
            Do-U Holdings, Inc.
          </p>

          <h1 className="mx-auto max-w-5xl text-4xl font-black leading-tight md:text-6xl">
            A Opportunity Connection Global Ecosystem
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-slate-300">
            Bringing people, families, communities, businesses, merchants,
            vendors, and opportunities together in one connected global
            ecosystem.
          </p>

          <p className="mt-7 text-base font-semibold tracking-wide text-teal-300">
            One World. One Connection. Endless Possibilities.
          </p>

          <a
            href="#divisions"
            className="mt-9 inline-flex rounded-lg bg-teal-400 px-8 py-4 font-bold text-[#061426] shadow-lg transition hover:bg-teal-300"
          >
            Explore Do-U.com
          </a>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-300">
            One ecosystem. Many opportunities.
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            More Than a Website
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Do-U.com is being developed as a global connection and opportunity
            ecosystem. Its purpose is to help people, families, communities,
            and independent businesses discover one another and connect
            through dedicated divisions.
          </p>
        </div>
      </section>

      <section id="divisions" className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-300">
            Explore the ecosystem
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            The Do-U Divisions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Ten connected divisions, each designed around a different area
            of everyday life, business, and opportunity.
          </p>
        </div>

        <div className="mx-auto mt-9 max-w-xl">
          <label htmlFor="division-search" className="mb-2 block text-sm text-slate-300">
            Search the divisions
          </label>
          <input
            id="division-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search membership, business, travel..."
            className="w-full rounded-xl border border-slate-600 bg-[#0b2038] px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-teal-400"
          />
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDivisions.map((division) => {
            const originalIndex = divisions.findIndex(
              (item) => item.name === division.name
            );

            return (
              <article
                key={division.name}
                className="flex flex-col rounded-2xl border border-slate-700 bg-[#0b2038] p-6 shadow-lg transition hover:-translate-y-1 hover:border-teal-400/70"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-400/30 bg-teal-400/10 text-4xl">
                  <span aria-hidden="true">{division.icon}</span>
                </div>

                <h3 className="text-xl font-bold leading-snug text-teal-300">
                  {division.name}
                </h3>

                <p className="mt-4 flex-1 leading-7 text-slate-300">
                  {division.description}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setSelected(selected === originalIndex ? null : originalIndex)
                  }
                  className="mt-6 rounded-lg border border-teal-400 px-5 py-3 font-semibold text-teal-300 transition hover:bg-teal-400 hover:text-[#061426]"
                  aria-expanded={selected === originalIndex}
                >
                  {selected === originalIndex ? "Close Overview" : "View Overview"}
                </button>

                {selected === originalIndex && (
                  <div className="mt-5 rounded-xl border border-white/10 bg-[#061426] p-4">
                    <h4 className="font-bold text-white">Planned features</h4>
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      {division.features.map((feature) => (
                        <li key={feature}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {filteredDivisions.length === 0 && (
          <p className="mt-10 text-center text-slate-300">
            No divisions match that search. Try another word.
          </p>
        )}
      </section>

      <section id="network" className="border-y border-teal-400/20 bg-[#0a1e34]">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center md:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-300">
            Connected opportunities
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            People. Families. Businesses. Communities.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-300">
            The Do-U ecosystem is designed to bring independent businesses
            and customers together. Businesses remain responsible for their
            own products and services, while Do-U.com provides the planned
            connection platform.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 text-center md:px-8">
        <h2 className="text-3xl font-bold">The Vision for Do-U.com</h2>
        <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-300">
          A connected global environment where people can discover
          opportunities, businesses can build relationships, and communities
          can create connections that reach around the world.
        </p>
        <p className="mt-8 font-semibold text-teal-300">
          One World. One Connection. Endless Possibilities.
        </p>
      </section>

      <footer className="border-t border-white/10 bg-[#04101e] px-5 py-9 text-center">
        <p className="text-2xl font-extrabold">
          Do-U<span className="text-teal-400">.com</span>
        </p>
        <p className="mt-2 text-sm text-slate-400">
          Do-U Holdings, Inc.
        </p>
        <p className="mt-3 text-sm text-slate-500">
          © {new Date().getFullYear()} Do-U Holdings, Inc. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

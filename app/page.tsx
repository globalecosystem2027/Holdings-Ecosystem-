
"use client";

import { useMemo, useState } from "react";

const INTRO_IMAGE =
  "https://raw.githubusercontent.com/globalecosystem2027/Holdings-Ecosystem-/main/file_00000000755881f6af7cb17300400131.png";

const divisions = [
  {
    icon: "membership",
    name: "Do-U Global Membership",
    description: "A connected membership experience for individuals, families, businesses, merchants, and vendors.",
    features: ["Member profiles", "Membership access", "Personal and business connections"],
  },
  {
    icon: "business",
    name: "Do-U Business Network",
    description: "Connect buyers, suppliers, businesses, and global business opportunities.",
    features: ["Business discovery", "Buyer and supplier connections", "Quotes and purchase orders"],
  },
  {
    icon: "connect",
    name: "Do-U Connect",
    description: "A communication hub for personal connections and professional relationships.",
    features: ["Private messaging", "Voice communication", "One-to-one and group video calls"],
  },
  {
    icon: "commercial",
    name: "Do-U Commercial Compliance & Repairs",
    description: "Connect commercial drivers and fleets with independent repair and compliance providers.",
    features: ["Repair provider discovery", "Inspection and repair records", "Do-U Global Compliance Record concept"],
  },
  {
    icon: "marketplace",
    name: "Do-U Global Marketplace",
    description: "Discover independent merchants, vendors, products, and services.",
    features: ["Merchant discovery", "Product and service listings", "Direct customer-to-merchant connections"],
  },
  {
    icon: "travel",
    name: "Do-U Travel & Vacation",
    description: "Explore destinations, vacations, attractions, and travel experiences.",
    features: ["Destination discovery", "Vacation opportunities", "Attractions and experiences"],
  },
  {
    icon: "family",
    name: "Do-U Family Connections",
    description: "Bring families together through communication and shared experiences.",
    features: ["Family connections", "Group communication", "Family-friendly resources"],
  },
  {
    icon: "entertainment",
    name: "Do-U Entertainment",
    description: "Discover entertainment, recreation, activities, and experiences.",
    features: ["Entertainment discovery", "Recreation opportunities", "Activity listings"],
  },
  {
    icon: "transport",
    name: "Do-U Transportation Services",
    description: "Explore transportation resources and connect with service providers.",
    features: ["Transportation resources", "Service provider discovery", "Travel support"],
  },
  {
    icon: "community",
    name: "Do-U Community Connections",
    description: "Connect neighborhoods, communities, organizations, and people around the world.",
    features: ["Community discovery", "Organization connections", "Community opportunities"],
  },
];

const iconPaths: Record<string, string[]> = {
  membership: [
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
    "M3.5 9h17M3.5 15h17",
    "M12 3c4.4 5 4.4 13 0 18M12 3c-4.4 5-4.4 13 0 18",
  ],
  business: [
    "M4 21V5h10v16M14 9h6v12M2 21h20",
    "M8 9h2M8 13h2M8 17h2M17 13h1M17 17h1",
  ],
  connect: [
    "M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
    "M8 10h8M8 13h5",
  ],
  commercial: [
    "M3 7h11v11H3zM14 11h4l3 3v4h-7z",
    "M7 18a2 2 0 1 0 4 0M16 18a2 2 0 1 0 4 0",
    "M3 11h11",
  ],
  marketplace: [
    "M4 8h16l-1 13H5L4 8Z",
    "M8 8a4 4 0 0 1 8 0",
    "M9 12v2M15 12v2",
  ],
  travel: [
    "M3 13l8-2 2-8 2-1 1 9 5 3-1 2-5-1-3 6-2 1 1-7-8-1z",
  ],
  family: [
    "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    "M17 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
    "M2.5 20a5.5 5.5 0 0 1 11 0M14 16a4.5 4.5 0 0 1 7.5 3",
  ],
  entertainment: [
    "M4 5h16v14H4z",
    "M10 9l5 3-5 3z",
    "M7 2v3M17 2v3",
  ],
  transport: [
    "M5 16l1-7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2l1 7",
    "M4 16h16v3H4zM7 19v2M17 19v2M7 12h10",
  ],
  community: [
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    "M20 8v6M17 11h6",
  ],
};



function DivisionIcon({ name }: { name: string }) {
  const paths = iconPaths[name];

  if (!paths) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-9 w-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={`${name} division icon`}
    >
      {paths.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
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
    <>
      {showIntro && (
        <section className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-[#04101e] px-4 py-6">
          <img
            src={INTRO_IMAGE}
            alt="Official Do-U Holdings introduction"
            className="max-h-[78vh] w-full max-w-6xl object-contain"
          />
          <button
            type="button"
            onClick={() => setShowIntro(false)}
            className="mt-6 rounded-lg bg-teal-400 px-12 py-4 text-lg font-extrabold tracking-widest text-[#061426] shadow-lg transition hover:bg-teal-300"
          >
            ENTER
          </button>
        </section>
      )}

      <main className="min-h-screen overflow-hidden bg-[#061426] text-white">
        <header className="border-b border-white/10 bg-[#071a30]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-8">
            <a href="#" className="text-3xl font-extrabold tracking-tight">
              Do-U<span className="text-teal-400">.com</span>
            </a>
            <nav className="flex flex-wrap gap-5 text-sm text-slate-300">
              <a href="#about" className="hover:text-teal-300">About</a>
              <a href="#divisions" className="hover:text-teal-300">Divisions</a>
              <a href="#network" className="hover:text-teal-300">Our Network</a>
            </nav>
          </div>
        </header>

        <section className="border-b border-teal-400/20 bg-gradient-to-br from-[#0b2948] via-[#071a30] to-[#061426]">
          <div className="mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-teal-300">
              Do-U Holdings, Inc.
            </p>
            <h1 className="mx-auto max-w-5xl text-4xl font-black leading-tight md:text-6xl">
              A Opportunity Connection Global Ecosystem
            </h1>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              Bringing people, families, communities, businesses, merchants,
              vendors, and opportunities together in one connected global ecosystem.
            </p>
            <p className="mt-7 font-semibold tracking-wide text-teal-300">
              One World. One Connection. Endless Possibilities.
            </p>
            <a href="#divisions" className="mt-9 inline-flex rounded-lg bg-teal-400 px-8 py-4 font-bold text-[#061426] transition hover:bg-teal-300">
              Explore Do-U.com
            </a>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-5 py-16 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-teal-300">
              One ecosystem. Many opportunities.
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">More Than a Website</h2>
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
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">The Do-U Divisions</h2>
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
              const index = divisions.findIndex((item) => item.name === division.name);
              const isOpen = selected === index;

              return (
                <article
                  key={division.name}
                  className="flex flex-col rounded-2xl border border-slate-700 bg-[#0b2038] p-6 shadow-lg transition hover:-translate-y-1 hover:border-teal-400/70"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-400/40 bg-teal-400/10 text-teal-300">
                    <DivisionIcon name={division.icon} />
                  </div>
                  <h3 className="text-xl font-bold leading-snug text-teal-300">
                    {division.name}
                  </h3>
                  <p className="mt-4 flex-1 leading-7 text-slate-300">
                    {division.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelected(isOpen ? null : index)}
                    className="mt-6 rounded-lg border border-teal-400 px-5 py-3 font-semibold text-teal-300 transition hover:bg-teal-400 hover:text-[#061426]"
                    aria-expanded={isOpen}
                  >
                    {isOpen ? "Close Overview" : "View Overview"}
                  </button>
                  {isOpen && (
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
          <p className="mt-2 text-sm text-slate-400">Do-U Holdings, Inc.</p>
          <p className="mt-3 text-sm text-slate-500">
            © {new Date().getFullYear()} Do-U Holdings, Inc. All rights reserved.
          </p>
        </footer>
      </main>
    </>
  );
}
import { useMemo, useState } from "react";

const INTRO_IMAGE =
  "https://raw.githubusercontent.com/globalecosystem2027/Holdings-Ecosystem-/main/file_00000000755881f6af7cb17300400131.png";

const divisions = [
  {
    icon: "membership",
    name: "Do-U Global Membership",
    description: "A connected membership experience for individuals, families, businesses, merchants, and vendors.",
    features: ["Member profiles", "Membership access", "Personal and business connections"],
  },
  {
    icon: "business",
    name: "Do-U Business Network",
    description: "Connect buyers, suppliers, businesses, and global business opportunities.",
    features: ["Business discovery", "Buyer and supplier connections", "Quotes and purchase orders"],
  },
  {
    icon: "connect",
    name: "Do-U Connect",
    description: "A communication hub for personal connections and professional relationships.",
    features: ["Private messaging", "Voice communication", "One-to-one and group video calls"],
  },
  {
    icon: "commercial",
    name: "Do-U Commercial Compliance & Repairs",
    description: "Connect commercial drivers and fleets with independent repair and compliance providers.",
    features: ["Repair provider discovery", "Inspection and repair records", "Do-U Global Compliance Record concept"],
  },
  {
    icon: "marketplace",
    name: "Do-U Global Marketplace",
    description: "Discover independent merchants, vendors, products, and services.",
    features: ["Merchant discovery", "Product and service listings", "Direct customer-to-merchant connections"],
  },
  {
    icon: "travel",
    name: "Do-U Travel & Vacation",
    description: "Explore destinations, vacations, attractions, and travel experiences.",
    features: ["Destination discovery", "Vacation opportunities", "Attractions and experiences"],
  },
  {
    icon: "family",
    name: "Do-U Family Connections",
    description: "Bring families together through communication and shared experiences.",
    features: ["Family connections", "Group communication", "Family-friendly resources"],
  },
  {
    icon: "entertainment",
    name: "Do-U Entertainment",
    description: "Discover entertainment, recreation, activities, and experiences.",
    features: ["Entertainment discovery", "Recreation opportunities", "Activity listings"],
  },
  {
    icon: "transport",
    name: "Do-U Transportation Services",
    description: "Explore transportation resources and connect with service providers.",
    features: ["Transportation resources", "Service provider discovery", "Travel support"],
  },
  {
    icon: "community",
    name: "Do-U Community Connections",
    description: "Connect neighborhoods, communities, organizations, and people around the world.",
    features: ["Community discovery", "Organization connections", "Community opportunities"],
  },
];

const iconPaths: Record<string, string[]> = {
  membership: [
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
    "M3.5 9h17M3.5 15h17",
    "M12 3c4.4 5 4.4 13 0 18M12 3c-4.4 5-4.4 13 0 18",
  ],
  business: [
    "M4 21V5h10v16M14 9h6v12M2 21h20",
    "M8 9h2M8 13h2M8 17h2M17 13h1M17 17h1",
  ],
  connect: [
    "M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
    "M8 10h8M8 13h5",
  ],
  commercial: [
    "M3 7h11v11H3zM14 11h4l3 3v4h-7z",
    "M7 18a2 2 0 1 0 4 0M16 18a2 2 0 1 0 4 0",
    "M3 11h11",
  ],
  marketplace: [
    "M4 8h16l-1 13H5L4 8Z",
    "M8 8a4 4 0 0 1 8 0",
    "M9 12v2M15 12v2",
  ],
  travel: [
    "M3 13l8-2 2-8 2-1 1 9 5 3-1 2-5-1-3 6-2 1 1-7-8-1z",
  ],
  family: [
    "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    "M17 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
    "M2.5 20a5.5 5.5 0 0 1 11 0M14 16a4.5 4.5 0 0 1 7.5 3",
  ],
  entertainment: [
    "M4 5h16v14H4z",
    "M10 9l5 3-5 3z",
    "M7 2v3M17 2v3",
  ],
  transport: [
    "M5 16l1-7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2l1 7",
    "M4 16h16v3H4zM7 19v2M17 19v2M7 12h10",
  ],
  community: [
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    "M20 8v6M17 11h6",
  ],
};

function DivisionIcon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-9 w-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={`${name} division icon`}
    >
      {(iconPaths[name] || iconPaths.membership).map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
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
    <>
      {showIntro && (
        <section className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-[#04101e] px-4 py-6">
          <img
            src={INTRO_IMAGE}
            alt="Official Do-U Holdings introduction"
            className="max-h-[78vh] w-full max-w-6xl object-contain"
          />
          <button
            type="button"
            onClick={() => setShowIntro(false)}
            className="mt-6 rounded-lg bg-teal-400 px-12 py-4 text-lg font-extrabold tracking-widest text-[#061426] shadow-lg transition hover:bg-teal-300"
          >
            ENTER
          </button>
        </section>
      )}

      <main className="min-h-screen overflow-hidden bg-[#061426] text-white">
        <header className="border-b border-white/10 bg-[#071a30]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-8">
            <a href="#" className="text-3xl font-extrabold tracking-tight">
              Do-U<span className="text-teal-400">.com</span>
            </a>
            <nav className="flex flex-wrap gap-5 text-sm text-slate-300">
              <a href="#about" className="hover:text-teal-300">About</a>
              <a href="#divisions" className="hover:text-teal-300">Divisions</a>
              <a href="#network" className="hover:text-teal-300">Our Network</a>
            </nav>
          </div>
        </header>

        <section className="border-b border-teal-400/20 bg-gradient-to-br from-[#0b2948] via-[#071a30] to-[#061426]">
          <div className="mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-teal-300">
              Do-U Holdings, Inc.
            </p>
            <h1 className="mx-auto max-w-5xl text-4xl font-black leading-tight md:text-6xl">
              A Opportunity Connection Global Ecosystem
            </h1>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              Bringing people, families, communities, businesses, merchants,
              vendors, and opportunities together in one connected global ecosystem.
            </p>
            <p className="mt-7 font-semibold tracking-wide text-teal-300">
              One World. One Connection. Endless Possibilities.
            </p>
            <a href="#divisions" className="mt-9 inline-flex rounded-lg bg-teal-400 px-8 py-4 font-bold text-[#061426] transition hover:bg-teal-300">
              Explore Do-U.com
            </a>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-5 py-16 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-teal-300">
              One ecosystem. Many opportunities.
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">More Than a Website</h2>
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
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">The Do-U Divisions</h2>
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
              const index = divisions.findIndex((item) => item.name === division.name);
              const isOpen = selected === index;

              return (
                <article
                  key={division.name}
                  className="flex flex-col rounded-2xl border border-slate-700 bg-[#0b2038] p-6 shadow-lg transition hover:-translate-y-1 hover:border-teal-400/70"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-400/40 bg-teal-400/10 text-teal-300">
                    <DivisionIcon name={division.icon} />
                  </div>
                  <h3 className="text-xl font-bold leading-snug text-teal-300">
                    {division.name}
                  </h3>
                  <p className="mt-4 flex-1 leading-7 text-slate-300">
                    {division.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelected(isOpen ? null : index)}
                    className="mt-6 rounded-lg border border-teal-400 px-5 py-3 font-semibold text-teal-300 transition hover:bg-teal-400 hover:text-[#061426]"
                    aria-expanded={isOpen}
                  >
                    {isOpen ? "Close Overview" : "View Overview"}
                  </button>
                  {isOpen && (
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
          <p className="mt-2 text-sm text-slate-400">Do-U Holdings, Inc.</p>
          <p className="mt-3 text-sm text-slate-500">
            © {new Date().getFullYear()} Do-U Holdings, Inc. All rights reserved.
          </p>
        </footer>
      </main>
    </>
  );
}

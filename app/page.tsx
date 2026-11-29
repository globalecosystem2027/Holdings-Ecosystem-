
const divisions = [
  {
    icon: "🌐",
    name: "Do-U Global Membership",
    description: "One connected membership for individuals, families, businesses, merchants, and vendors."
  },
  {
    icon: "🏢",
    name: "Do-U Business Network",
    description: "Connect buyers, suppliers, businesses, and global opportunities."
  },
  {
    icon: "💬",
    name: "Do-U Connect",
    description: "Messaging, voice calls, and one-to-one or group video communication."
  },
  {
    icon: "🚛",
    name: "Do-U Commercial Compliance & Repairs",
    description: "Connect drivers and fleets with independent commercial repair providers."
  },
  {
    icon: "🛍️",
    name: "Do-U Global Marketplace",
    description: "Discover independent merchants, products, and services."
  },
  {
    icon: "✈️",
    name: "Do-U Travel & Vacation",
    description: "Explore destinations, vacations, attractions, and experiences."
  },
  {
    icon: "👨‍👩‍👧‍👦",
    name: "Do-U Family Connections",
    description: "Bring families together through communication and shared experiences."
  },
  {
    icon: "🎬",
    name: "Do-U Entertainment",
    description: "Discover entertainment, recreation, and activities."
  },
  {
    icon: "🚘",
    name: "Do-U Transportation Services",
    description: "Explore transportation resources and services."
  },
  {
    icon: "🤝",
    name: "Do-U Community Connections",
    description: "Connect neighborhoods, communities, organizations, and people."
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-5">
        <h1 className="text-3xl font-bold">
          Do-U<span className="text-teal-400">.com</span>
        </h1>
        <p className="mt-2 text-sm text-teal-300">
          One World. One Connection. Endless Possibilities.
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <p className="mb-4 text-teal-300">
          Do-U Holdings, Inc.
        </p>

        <h2 className="text-4xl font-bold md:text-6xl">
          A Opportunity Connection Global Ecosystem
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
          Bringing people, families, communities, businesses, merchants,
          vendors, and opportunities together in one global ecosystem.
        </p>

        <a
          href="#divisions"
          className="mt-8 inline-block rounded-lg bg-teal-500 px-8 py-3 font-bold text-slate-950"
        >
          Explore Do-U.com
        </a>
      </section>

      <section
        id="divisions"
        className="mx-auto max-w-6xl px-6 pb-20"
      >
        <h2 className="mb-8 text-center text-3xl font-bold">
          Explore Our Ecosystem
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {divisions.map((division) => (
            <article
              key={division.name}
              className="rounded-xl border border-slate-700 bg-slate-900 p-6 transition hover:border-teal-400"
            >
              <div className="mb-4 text-4xl" aria-hidden="true">
                {division.icon}
              </div>

              <h3 className="mb-3 text-xl font-semibold text-teal-300">
                {division.name}
              </h3>

              <p className="text-slate-300">
                {division.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-slate-400">
        © {new Date().getFullYear()} Do-U Holdings, Inc.
      </footer>
    </main>
  );
}

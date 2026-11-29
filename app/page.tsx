export default function Home() {
  const divisions = [
    {
      name: "Do-U Connect",
      description: "Connect through messaging, voice, and video communication."
    },
    {
      name: "Global Business Network",
      description: "Discover businesses, suppliers, buyers, and opportunities worldwide."
    },
    {
      name: "Commercial Compliance & Repairs",
      description: "Connect drivers and fleets with independent commercial repair providers."
    },
    {
      name: "Family & Community",
      description: "Bring families and communities together through shared connections."
    },
    {
      name: "Travel & Entertainment",
      description: "Explore travel destinations, attractions, and experiences."
    },
    {
      name: "Merchant & Opportunity Network",
      description: "Discover merchants, services, and business opportunities."
    }
  ];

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
          A Opportunity Connection Global
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
          A connected global ecosystem bringing people, families,
          communities, businesses, merchants, vendors, and opportunities
          together in one place.
        </p>

        <button className="mt-8 rounded-lg bg-teal-500 px-8 py-3 font-bold text-slate-950">
          Explore Do-U.com
        </button>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="mb-8 text-center text-3xl font-bold">
          Explore Our Ecosystem
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {divisions.map((division) => (
            <article
              key={division.name}
              className="rounded-xl border border-slate-700 bg-slate-900 p-6"
            >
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

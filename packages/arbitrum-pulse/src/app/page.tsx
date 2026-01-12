import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-10">
        <h1 className="text-3xl font-bold">Arbitrum Pulse</h1>
        <p className="text-gray-600">The heartbeat of the Arbitrum network</p>
      </header>

      {/* Featured Weekly Recap */}
      <section className="bg-gray-100 rounded-2xl p-6 mb-10">
        <h2 className="text-xl font-semibold mb-2">Last Week on Arbitrum</h2>
        <ul className="list-disc pl-5 text-gray-700 mb-4">
          <li>#1 chain by volume on WOWMAX</li>
          <li>$50M+ USDT0 deployed via Morpho & Bitget</li>
          <li>58M users gained USDT tipping</li>
        </ul>
        <Link href="/recap/last-week" className="text-blue-600 font-medium">
          Read full recap →
        </Link>
      </section>

      {/* News Feed */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Latest on Arbitrum</h2>
        <div className="space-y-4">
          <NewsCard
            title="Arbitrum Launches Open House 2026"
            summary="$800K global builder program kicks off in NYC."
            category="Ecosystem"
            time="3 hours ago"
          />
          <NewsCard
            title="Robinhood Chain Leverages Arbitrum"
            summary="Ethereum security meets Arbitrum execution."
            category="Infrastructure"
            time="44 minutes ago"
          />
        </div>
      </section>
    </main>
  );
}

function NewsCard({ title, summary, category, time }: {
  title: string;
  summary: string;
  category: string;
  time: string;
}) {
  return (
    <article className="border rounded-xl p-4">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-700 text-sm mb-2">{summary}</p>
      <div className="text-xs text-gray-500">
        {category} · {time}
      </div>
    </article>
  );
}


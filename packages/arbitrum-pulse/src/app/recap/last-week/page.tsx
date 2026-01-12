export default function WeeklyRecapPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Last Week on Arbitrum</h1>

      <section className="mb-6">
        <h2 className="font-semibold mb-2">Highlights</h2>
        <ul className="list-disc pl-5 text-gray-700">
          <li>Arbitrum topped WOWMAX by trading volume</li>
          <li>$270M+ tokenized T-bills live on-chain</li>
          <li>New launchpad and audit transparency report released</li>
        </ul>
      </section>

      <section>
        <h2 className="font-semibold mb-2">Top Stories</h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Rumble enabled USDT tipping for 58M users</li>
          <li>SafePal added noncustodial Earn on Arbitrum</li>
          <li>HuddlePad launched as an Arbitrum-native launchpad</li>
        </ol>
      </section>
    </main>
  );
}


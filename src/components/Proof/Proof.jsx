const proofItems = [
  {
    id: 1,
    title: 'Increased lead capture by 35%',
    description: 'Implemented seamless HubSpot integrations and optimized form workflows for faster, more accurate lead routing.',
  },
  {
    id: 2,
    title: 'Achieved 100% tracking accuracy',
    description: 'Set up GTM, Google Ads, and Meta Pixel with precise conversion attribution across all marketing channels.',
  },
  {
    id: 3,
    title: 'Deployed geo-targeting landing pages',
    description: 'Built location-specific campaigns with automated redirects, increasing regional conversion rates and user engagement.',
  },
]

function Proof() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
          Credibility
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          Proof that systems work in production.
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {proofItems.map((item) => (
          <article
            key={item.id}
            className="rounded-3xl border border-slate-700 bg-slate-900/75 p-6 transition hover:border-sky-500/60 hover:bg-slate-800"
          >
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Proof

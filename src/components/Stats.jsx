const STATS = [
  { value: '4,200+', label: 'Freelancers billing on Ledger' },
  { value: '$38M', label: 'Invoiced through the platform' },
  { value: '6 days', label: 'Average time to get paid' },
  { value: '92%', label: 'Invoices paid without a reminder' },
]

export default function Stats() {
  return (
    <section className="border-y border-[var(--color-line)] bg-paper-raised">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4 md:px-10 md:py-16">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center md:text-left">
            <p className="font-tabular text-3xl font-medium text-ink sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 font-body text-sm text-ink-soft">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

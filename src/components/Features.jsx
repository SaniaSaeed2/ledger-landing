import { Zap, BellRing, Activity, Globe, Timer, FileSpreadsheet } from 'lucide-react'

const FEATURES = [
  {
    icon: Zap,
    title: 'Invoices in under a minute',
    body: 'Pick a client, add your line items, send. No templates to fight with.',
  },
  {
    icon: BellRing,
    title: 'Automatic follow-ups',
    body: "Ledger emails the client for you on day 3, 7, and 14 if they haven't paid. You never have to send an awkward reminder.",
  },
  {
    icon: Activity,
    title: 'Paid status, live',
    body: 'See exactly which invoices are paid, pending, or overdue — one dashboard, no spreadsheet.',
  },
  {
    icon: Globe,
    title: 'Multi-currency',
    body: 'Bill clients in their currency. Ledger converts and tracks it in yours.',
  },
  {
    icon: Timer,
    title: 'Time tracking built in',
    body: 'Track hours against a project and turn them into a line item with one click.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Tax-ready exports',
    body: 'Export a clean CSV of everything you billed and collected, by quarter or by year.',
  },
]

export default function Features() {
  return (
    <section id="product" className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <div className="max-w-xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-brass-dark">
          Product
        </p>
        <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          Everything the invoice needs. Nothing it doesn't.
        </h2>
      </div>

      <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="border-t border-[var(--color-line)] pt-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[color-mix(in_srgb,var(--color-brass)_14%,transparent)]">
              <feature.icon size={18} className="text-brass-dark" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink">
              {feature.title}
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">
              {feature.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

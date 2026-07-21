import { useModal } from '../context/ModalContext'

const LINE_ITEMS = [
  { label: 'Website redesign — Acme Co.', value: '2,400.00' },
  { label: 'Brand consult — 6 hrs', value: '900.00' },
  { label: 'Retainer — March', value: '1,200.00' },
]

export default function Hero() {
  const { openModal } = useModal()
  const total = LINE_ITEMS.reduce((sum, item) => sum + Number(item.value.replace(',', '')), 0)

  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
      <div className="grid items-center gap-14 md:grid-cols-2 md:gap-10">
        <div>
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-brass-dark">
            Invoicing, kept honest
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl md:text-[3.4rem]">
            Bill your clients like you actually run a business.
          </h1>
          <p className="mt-6 max-w-md font-body text-lg leading-relaxed text-ink-soft">
            Ledger turns tracked hours into a clean invoice, chases the client
            for you, and tells you the moment it's paid. No spreadsheets. No
            "did they get it?"
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => openModal('signup')}
              className="rounded-sm bg-ink px-6 py-3 text-center font-body text-sm font-medium text-paper transition-colors hover:bg-brass-dark"
            >
              Start free — no card needed
            </button>
            <a
              href="#product"
              className="rounded-sm border border-[var(--color-line)] px-6 py-3 text-center font-body text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              See how it works
            </a>
          </div>

          <p className="mt-6 font-mono text-xs text-ink-soft">
            Used by 4,200+ independent consultants, designers, and devs.
          </p>
        </div>

        <div className="relative">
          <div className="rounded-sm border border-[var(--color-line)] bg-paper-raised p-7 shadow-[6px_6px_0_0_var(--color-line)] sm:p-9">
            <div className="mb-6 flex items-baseline justify-between border-b border-[var(--color-line)] pb-4">
              <span className="font-display text-lg font-semibold text-ink">Invoice</span>
              <span className="font-mono text-xs text-ink-soft">#0148 · Mar 04</span>
            </div>

            <ul className="flex flex-col gap-3">
              {LINE_ITEMS.map((item) => (
                <li key={item.label} className="ledger-line">
                  <span className="font-body text-sm text-ink-soft">{item.label}</span>
                  <span className="leader" aria-hidden="true" />
                  <span className="font-tabular text-sm text-ink">${item.value}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-baseline justify-between border-t border-[var(--color-line)] pt-4">
              <span className="font-display text-base font-semibold text-ink">Total due</span>
              <span className="font-tabular text-xl font-medium text-ink">
                ${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[color-mix(in_srgb,var(--color-brass)_14%,transparent)] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brass-dark" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-wide text-brass-dark">
                Paid in 6 days, on average
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

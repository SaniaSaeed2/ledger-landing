import { useModal } from '../context/ModalContext'

const PLANS = [
  {
    name: 'Solo',
    price: '0',
    tagline: 'For getting started',
    features: ['Up to 3 clients', 'Unlimited invoices', 'Manual reminders'],
    cta: 'Start free',
    highlighted: false,
  },
  {
    name: 'Freelance',
    price: '12',
    tagline: 'For a full-time practice',
    features: [
      'Unlimited clients',
      'Automatic follow-ups',
      'Time tracking',
      'Multi-currency',
    ],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    name: 'Studio',
    price: '29',
    tagline: 'For small teams billing together',
    features: [
      'Everything in Freelance',
      '5 team seats',
      'Tax-ready exports',
      'Priority support',
    ],
    cta: 'Start free trial',
    highlighted: false,
  },
]

export default function Pricing() {
  const { openModal } = useModal()
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <div className="max-w-xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-brass-dark">
          Pricing
        </p>
        <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          One plan for every stage of freelancing.
        </h2>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-sm border p-7 ${
              plan.highlighted
                ? 'border-ink bg-ink text-paper'
                : 'border-[var(--color-line)] bg-paper-raised text-ink'
            }`}
          >
            <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
            <p
              className={`mt-1 font-body text-sm ${
                plan.highlighted ? 'text-paper/70' : 'text-ink-soft'
              }`}
            >
              {plan.tagline}
            </p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="font-tabular text-4xl font-medium">${plan.price}</span>
              <span
                className={`font-body text-sm ${
                  plan.highlighted ? 'text-paper/70' : 'text-ink-soft'
                }`}
              >
                / month
              </span>
            </div>

            <ul className="mt-8 flex flex-1 flex-col gap-3">
              {plan.features.map((f) => (
                <li key={f} className="ledger-line">
                  <span className="font-body text-sm">{f}</span>
                  <span
                    className="leader"
                    aria-hidden="true"
                    style={
                      plan.highlighted
                        ? { borderBottomColor: 'rgba(240,239,230,0.25)' }
                        : undefined
                    }
                  />
                  <span className="font-tabular text-xs text-brass">✓</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => openModal('signup')}
              className={`mt-8 rounded-sm px-4 py-2.5 text-center font-body text-sm font-medium transition-colors ${
                plan.highlighted
                  ? 'bg-paper text-ink hover:bg-brass hover:text-ink'
                  : 'bg-ink text-paper hover:bg-brass-dark'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

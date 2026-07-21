import { useState } from 'react'

const FAQS = [
  {
    q: 'Do I need to give a credit card to start?',
    a: 'No. The Solo plan is free with no card required. You only add billing details if you upgrade.',
  },
  {
    q: 'Can I bill clients in a currency other than my own?',
    a: 'Yes. Set a currency per client, and Ledger converts it back to your reporting currency automatically.',
  },
  {
    q: 'What happens if a client just never pays?',
    a: "Ledger keeps sending scheduled reminders and marks the invoice overdue in your dashboard. It won't chase them by phone, but you'll never lose track of it.",
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, monthly plans with no lock-in. Cancel from account settings and you keep access until the period ends.',
  },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-[var(--color-line)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-display text-base font-semibold text-ink sm:text-lg">{q}</span>
        <span
          className={`shrink-0 font-mono text-xl text-brass-dark transition-transform ${
            open ? 'rotate-45' : ''
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      {open && (
        <p className="max-w-2xl pb-5 font-body text-sm leading-relaxed text-ink-soft">{a}</p>
      )}
    </div>
  )
}

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-brass-dark">
        FAQ
      </p>
      <h2 className="max-w-xl font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        Questions before you switch.
      </h2>

      <div className="mt-10">
        {FAQS.map((item) => (
          <FaqItem key={item.q} {...item} />
        ))}
      </div>
    </section>
  )
}

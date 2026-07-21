const TESTIMONIALS = [
  {
    quote:
      "I used to lose track of who owed me what. Now I open one tab and know exactly where every invoice stands.",
    name: 'Amara Chen',
    role: 'Freelance product designer',
    initials: 'AC',
  },
  {
    quote:
      'The automatic reminders alone paid for a year of the subscription in the first month. I stopped chasing people.',
    name: 'Daniyar Suleimenov',
    role: 'Independent web developer',
    initials: 'DS',
  },
  {
    quote:
      'Switched from spreadsheets after a client "lost" an invoice for the third time. Never happened again.',
    name: 'Priya Raghavan',
    role: 'Marketing consultant',
    initials: 'PR',
  },
]

export default function Testimonials() {
  return (
    <section id="customers" className="border-y border-[var(--color-line)] bg-paper-raised">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-brass-dark">
          Customers
        </p>
        <h2 className="max-w-xl font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          Freelancers switch and don't go back.
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-paper p-6"
            >
              <blockquote className="font-body text-base leading-relaxed text-ink">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--color-line)] pt-4">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-medium text-paper"
                  aria-hidden="true"
                >
                  {t.initials}
                </span>
                <span>
                  <p className="font-body text-sm font-medium text-ink">{t.name}</p>
                  <p className="font-mono text-xs text-ink-soft">{t.role}</p>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

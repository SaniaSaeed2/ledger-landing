const COLUMNS = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers'],
  },
  {
    title: 'Support',
    links: ['Help center', 'Contact', 'Status'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <span className="font-display text-xl font-semibold text-ink">Ledger</span>
            <p className="mt-3 max-w-[220px] font-body text-sm text-ink-soft">
              Invoicing built for people who bill by the hour, not the headache.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
                {col.title}
              </h4>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="font-body text-sm text-ink-soft hover:text-ink"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--color-line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-ink-soft">
            © {new Date().getFullYear()} Ledger. All rights reserved.
          </p>
          <p className="font-mono text-xs text-ink-soft">
            Built with React &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}

import { useState } from 'react'
import { useModal } from '../context/ModalContext'

const NAV_LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Customers', href: '#customers' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { openModal } = useModal()

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-paper)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2">
          <span className="font-display text-2xl font-semibold tracking-tight text-ink">
            Ledger
          </span>
          
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={() => openModal('signin')}
            className="font-body text-sm text-ink-soft hover:text-ink"
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => openModal('signup')}
            className="rounded-sm bg-ink px-4 py-2 font-body text-sm font-medium text-paper transition-colors hover:bg-brass-dark"
          >
            Start free
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--color-line)] md:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            {open ? (
              <path d="M2 2L16 16M16 2L2 16" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M1 4H17M1 9H17M1 14H17" stroke="currentColor" strokeWidth="1.5" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-[var(--color-line)] px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-body text-base text-ink-soft"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="flex flex-col gap-3 pt-2">
              <button
                type="button"
                onClick={() => { openModal('signin'); setOpen(false) }}
                className="text-left font-body text-sm text-ink-soft"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => { openModal('signup'); setOpen(false) }}
                className="rounded-sm bg-ink px-4 py-2 text-center font-body text-sm font-medium text-paper"
              >
                Start free
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}

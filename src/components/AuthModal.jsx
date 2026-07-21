import { useState } from 'react'
import { X, CheckCircle2 } from 'lucide-react'
import { useModal } from '../context/ModalContext'

export default function AuthModal() {
  const { open, mode, closeModal } = useModal()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!open) return null

  const isSignup = mode === 'signup'

  function handleSubmit(e) {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  function handleClose() {
    closeModal()
    setEmail('')
    setError('')
    setSubmitted(false)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-sm rounded-sm border border-[var(--color-line)] bg-paper-raised p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between">
          <h2 id="auth-modal-title" className="font-display text-xl font-semibold text-ink">
            {isSignup ? 'Start free' : 'Sign in'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="text-ink-soft hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-start gap-3">
            <CheckCircle2 className="text-brass-dark" size={28} />
            <p className="font-body text-sm leading-relaxed text-ink-soft">
              Form works — but this is a frontend-only demo project, so there's no account
              behind it yet. No backend is connected in this phase of the build.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 rounded-sm bg-ink px-4 py-2 font-body text-sm font-medium text-paper hover:bg-brass-dark"
            >
              Got it
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="auth-email" className="font-body text-sm text-ink-soft">
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@studio.com"
              className="mt-2 w-full rounded-sm border border-[var(--color-line)] bg-paper px-3 py-2.5 font-body text-sm text-ink outline-none focus-visible:border-brass"
            />
            {error && (
              <p className="mt-2 font-body text-xs text-[var(--color-ledger-red)]">{error}</p>
            )}
            <button
              type="submit"
              className="mt-5 w-full rounded-sm bg-ink px-4 py-2.5 font-body text-sm font-medium text-paper hover:bg-brass-dark"
            >
              {isSignup ? 'Continue' : 'Sign in'}
            </button>
            <p className="mt-4 font-body text-xs text-ink-soft">
              This is a demo form for a portfolio project — no real account will be created.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

import { useModal } from '../context/ModalContext'

export default function Cta() {
  const { openModal } = useModal()

  return (
    <section id="signup" className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
      <div className="rounded-sm bg-ink px-8 py-14 text-center sm:px-16 sm:py-20">
        <h2 className="font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
          Send your next invoice in the next five minutes.
        </h2>
        <p className="mx-auto mt-4 max-w-md font-body text-base text-paper/70">
          Free to start. No card. Cancel whenever.
        </p>
        <button
          type="button"
          onClick={() => openModal('signup')}
          className="mt-8 inline-block rounded-sm bg-paper px-7 py-3 font-body text-sm font-medium text-ink transition-colors hover:bg-brass"
        >
          Create your first invoice
        </button>
      </div>
    </section>
  )
}

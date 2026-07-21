import { createContext, useContext, useState } from 'react'

const ModalContext = createContext(null)

export function ModalProvider({ children }) {
  const [state, setState] = useState({ open: false, mode: 'signup' })

  const openModal = (mode = 'signup') => setState({ open: true, mode })
  const closeModal = () => setState((s) => ({ ...s, open: false }))

  return (
    <ModalContext.Provider value={{ ...state, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}

export function useModal() {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useModal must be used inside ModalProvider')
  return ctx
}

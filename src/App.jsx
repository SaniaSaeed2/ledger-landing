import { ModalProvider } from './context/ModalContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import Cta from './components/Cta'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'

function App() {
  return (
    <ModalProvider>
      <div className="min-h-screen bg-paper font-body text-ink">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <Features />
          <Testimonials />
          <Pricing />
          <Faq />
          <Cta />
        </main>
        <Footer />
        <AuthModal />
      </div>
    </ModalProvider>
  )
}

export default App

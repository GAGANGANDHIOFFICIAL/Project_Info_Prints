import Header from './components/Header'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import Services from './components/Services'
import Promises from './components/Promises'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Cta from './components/Cta'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Services />
        <Promises />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <Cta />
      </main>
      <Footer />
    </>
  )
}

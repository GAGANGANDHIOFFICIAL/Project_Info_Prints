import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Landing from './components/landing/landing'
import Pricing from './components/Pricing/Pricing'
import Contact from './components/Contact/Contact'
export default function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Landing />} />=
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
      </main>

      <Footer />
    </>
  )
}

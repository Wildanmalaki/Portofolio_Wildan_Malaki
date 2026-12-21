import { SpeedInsights } from '@vercel/speed-insights/react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import About from './components/About.jsx'
import Works from './components/Works.jsx'
import Journey from './components/Journey.jsx'
import Certificates from './components/Certificates.jsx'
import Contact from './components/Contact.jsx'
import ScrollEffects from './components/ScrollEffects.jsx'
import SmoothScroll from './smoothScroll.js'

function App() {
  return (
    <>
      <SmoothScroll />
      <ScrollEffects />
      <a className="skip-link" href="#konten">
        Lewati ke konten
      </a>
      <Header />
      <main id="konten" tabIndex="-1">
        <Hero />
        <Ticker />
        <About />
        <Works />
        <Journey />
        <Certificates />
      </main>
      <Contact />
      <SpeedInsights />
    </>
  )
}

export default App

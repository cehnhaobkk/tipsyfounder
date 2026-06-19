import './App.css'
import { Analytics } from '@vercel/analytics/react'

import Nav from './sections/Nav'
import Marquee from './sections/Marquee'
import Hero from './sections/Hero'
import Stats from './sections/Stats'
import About from './sections/About'
import WhoSection from './sections/WhoSection'
import Rules from './sections/Rules'
import BigQuote from './sections/BigQuote'
import Signup from './sections/Signup'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <Marquee />
      <Hero />
      <Stats />
      <About />
      <WhoSection />
      <Rules />
      <BigQuote />
      <Signup />
      <Footer />
      <Analytics />
    </>
  )
}

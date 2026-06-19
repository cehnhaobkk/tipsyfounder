import { useEffect } from 'react'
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
  useEffect(() => {
    const measureSectionPadding = () => {
      const viewportWidth = window.innerWidth
      const selectors = [
        { id: 'nav', el: document.querySelector('nav') },
        { id: 'hero', el: document.querySelector('section[class*="hero"]') },
        { id: 'stats-cell', el: document.querySelector('[class*="cell"]') },
        { id: 'about-left', el: document.querySelector('[class*="left"]') },
        { id: 'who', el: document.querySelector('#who') },
        { id: 'rules-left', el: document.querySelector('[class*="rules"] [class*="left"]') },
        { id: 'big-quote', el: document.querySelector('[class*="BigQuote"]') || document.querySelectorAll('section')[7] },
        { id: 'signup', el: document.querySelector('#signup') },
        { id: 'footer', el: document.querySelector('footer') },
      ]

      const measurements = selectors
        .filter(({ el }) => el)
        .map(({ id, el }) => {
          const style = window.getComputedStyle(el)
          return {
            id,
            paddingTop: style.paddingTop,
            paddingBottom: style.paddingBottom,
            paddingBlock: style.paddingBlock,
          }
        })

      const featuresEl = document.querySelector('section[class*="hero"] ul')
      const featureItemEl = document.querySelector('section[class*="hero"] ul li')
      const featuresStyle = featuresEl ? window.getComputedStyle(featuresEl) : null
      const featureItemStyle = featureItemEl ? window.getComputedStyle(featureItemEl) : null
      const statsCaptionEl = document.querySelector('section[class*="stats"] [class*="caption"]')
      const statsCellEl = document.querySelector('section[class*="stats"] [class*="cell"]')
      const statsCaptionStyle = statsCaptionEl ? window.getComputedStyle(statsCaptionEl) : null
      const statsCellStyle = statsCellEl ? window.getComputedStyle(statsCellEl) : null
      const rulesTextEl = document.querySelector('#rules [class*="text"]')
      const rulesTextStyle = rulesTextEl ? window.getComputedStyle(rulesTextEl) : null

      // #region agent log
      fetch('http://127.0.0.1:7584/ingest/28ee0d55-1d10-4964-a49e-db7da2c5c473',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'caa3bd'},body:JSON.stringify({sessionId:'caa3bd',runId:'rules-text',hypothesisId:'H',location:'App.jsx:measureSectionPadding',message:'Mobile layout audit',data:{viewportWidth,measurements,heroFeatures:{gap:featuresStyle?.gap,marginBottom:featuresStyle?.marginBottom,fontSize:featureItemStyle?.fontSize,lineHeight:featureItemStyle?.lineHeight},statsCaption:{fontSize:statsCaptionStyle?.fontSize,whiteSpace:statsCaptionStyle?.whiteSpace,maxWidth:statsCaptionStyle?.maxWidth,cellHeight:statsCellStyle?.height,captionText:statsCaptionEl?.textContent},rulesText:{fontSize:rulesTextStyle?.fontSize,lineHeight:rulesTextStyle?.lineHeight}},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
    }

    measureSectionPadding()
    window.addEventListener('resize', measureSectionPadding)
    return () => window.removeEventListener('resize', measureSectionPadding)
  }, [])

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

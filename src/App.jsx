import { useEffect } from 'react'
import { initPortfolioAnalytics } from './portfolioAnalytics.js'
import BlockchainBackground from './components/BlockchainBackground.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Hackathons from './components/Hackathons.jsx'
import ResearchPapers from './components/ResearchPapers.jsx'
import Threads from './components/Threads.jsx'
import Contact from './components/Contact.jsx'
import Socials from './components/Socials.jsx'

export default function App() {
  // Effects run after the sections exist in the DOM. React also calls the
  // returned cleanup before remounting in StrictMode.
  useEffect(() => initPortfolioAnalytics(), [])

  return (
    <>
      {/* z-index: 0 — stays fixed in background always */}
      <BlockchainBackground />

      {/* z-index: 1 — all content scrolls on top of canvas */}
      <div style={{ position: 'relative', zIndex: 1, isolation: 'isolate' }}>
        <Header />
        <main>
          <Hero />
          <Experience />
          <Projects />
          <Hackathons />
          <ResearchPapers />
          <Threads />
          <Contact />
        </main>
        <Socials />
      </div>
    </>
  )
}

import { Analytics } from '@vercel/analytics/react'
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
  return (
    <>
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
      <Analytics />
    </>
  )
}
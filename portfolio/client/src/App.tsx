import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Achievements from './sections/Achievements'
import Experience from './sections/Experience'
import Learning from './sections/Learning'
import Cybersecurity from './sections/Cybersecurity'
import GitHub from './sections/GitHub'
import Services from './sections/Services'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import './App.css'

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <Navbar scrolled={scrolled} />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Experience />
        <Learning />
        <Cybersecurity />
        <GitHub />
        <Services />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}

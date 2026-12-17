import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Navigation from './components/Navigation'
import Marquee from './components/ui/Marquee'
import CursorGlow from './components/ui/CursorGlow'
import ScrollProgress from './components/ui/ScrollProgress'
import './index.css'
import SampuBeta from './components/sampu'

const STACK = [
  'React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'Nginx',
  'AWS EC2', 'GitHub Actions', 'Tailwind CSS', 'Next.js', 'Supabase', 'Razorpay',
]

const readTheme = () => {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
  } catch {
    /* storage unavailable - fall through to default */
  }
  return true
}

export default function App() {
  const [isDark, setIsDark] = useState(readTheme)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }, [isDark])

  return (
    <div className="bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-100 min-h-screen">
      <ScrollProgress />
      <CursorGlow />
      <Navigation
        isDark={isDark}
        toggleTheme={() => setIsDark((d) => !d)}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      <SampuBeta />

      <main>
        <Hero />
        <div className="py-5 border-y border-gray-200 dark:border-white/10 bg-gray-50/60 dark:bg-dark-surface/60">
          <Marquee items={STACK} />
        </div>
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

import { useEffect, useState } from 'react'
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi'
import { Link } from 'react-scroll'

const navLinks = ['About', 'Projects', 'Skills', 'Experience', 'Contact']

export default function Navigation({ isDark, toggleTheme, isMenuOpen, setIsMenuOpen }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed w-full top-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-dark-bg/75 border-gray-200 dark:border-white/10 shadow-lg shadow-black/5'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#" className="flex items-center group" aria-label="Shivam Coder - home">
            <span className="font-display font-extrabold text-lg gradient-text">Shivam Coder</span>
            <span className="cursor-blink text-fuchsia-500 font-mono ml-0.5">_</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((label) => (
              <Link
                key={label}
                to={label.toLowerCase()}
                spy
                smooth
                offset={-64}
                duration={600}
                activeClass="nav-active"
                className="nav-link"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="relative w-10 h-10 grid place-items-center rounded-xl border border-gray-200 dark:border-white/10 hover:bg-fuchsia-500/10 hover:border-fuchsia-500/50 text-gray-700 dark:text-gray-200 transition-colors"
              aria-label="Toggle theme"
            >
              <span key={isDark ? 'sun' : 'moon'} className="block animate-fadeIn">
                {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
              </span>
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-10 h-10 grid place-items-center rounded-xl border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 pt-1 grid gap-1 animate-slideUp">
            {navLinks.map((label) => (
              <Link
                key={label}
                to={label.toLowerCase()}
                smooth
                offset={-64}
                duration={600}
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-xl font-mono text-sm text-gray-700 dark:text-gray-200 hover:bg-fuchsia-500/10 cursor-pointer transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

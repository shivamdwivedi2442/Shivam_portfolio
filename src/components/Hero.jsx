import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiExternalLink } from 'react-icons/fi'
import { Link } from 'react-scroll'
import TechSphere from './ui/TechSphere'
import ScrambleText from './ui/ScrambleText'
import Typewriter from './ui/Typewriter'
import Magnetic from './ui/Magnetic'

const socialLinks = [
  { href: 'https://github.com/shivamdwivedi2442', icon: FiGithub, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/shivam-dwivedi-08b45b334/', icon: FiLinkedin, label: 'LinkedIn' },
  { href: 'mailto:shivamdwivedi2442@gmail.com', icon: FiMail, label: 'Email', email: true },
]

const ROLES = [
  'Full Stack Developer',
  'React · Node.js · MongoDB',
  'Docker · AWS · CI/CD',
  'Creator of Botnoob',
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-fuchsia-50 via-white to-white dark:from-dark-surface dark:via-dark-bg dark:to-dark-bg"
    >
      <div className="aurora -top-24 -left-24 w-[420px] h-[420px] bg-fuchsia-500" />
      <div className="aurora -bottom-32 right-0 w-[480px] h-[480px] bg-teal-400" style={{ animationDelay: '-6s' }} />
      <div className="absolute inset-0 dot-grid text-gray-900 dark:text-gray-100 opacity-[0.07] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="order-2 lg:order-1 text-center lg:text-left space-y-6">
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Open to opportunities
            </span>
            <a
              href="https://botnoob.new.tg/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-300 font-mono text-xs hover:bg-fuchsia-500/20 transition-colors"
            >
              Now live: Botnoob <FiExternalLink size={12} />
            </a>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-sm text-gray-500 dark:text-gray-400">Hi, I'm</p>
            <h1 className="font-display font-extrabold leading-tight whitespace-nowrap text-4xl sm:text-5xl lg:text-6xl">
              <ScrambleText text="Shivam Dwivedi" className="gradient-text" />
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-gray-700 dark:text-gray-200 h-9">
              <Typewriter words={ROLES} />
            </p>
          </div>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
            I build and ship full stack products end to end, from React interfaces people enjoy using to
            Dockerised Node.js microservices running on AWS.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-1">
            <Magnetic>
              <Link to="projects" smooth offset={-64} duration={600} className="btn-primary cursor-pointer">
                View My Work <FiArrowRight />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="contact" smooth offset={-64} duration={600} className="btn-ghost cursor-pointer">
                Get in Touch
              </Link>
            </Magnetic>
          </div>

          <div className="flex gap-3 justify-center lg:justify-start pt-1">
            {socialLinks.map((l) => (
              <Magnetic key={l.label} strength={0.45}>
                <a
                  href={l.href}
                  target={l.email ? undefined : '_blank'}
                  rel={l.email ? undefined : 'noopener noreferrer'}
                  aria-label={l.label}
                  className="grid place-items-center w-11 h-11 rounded-xl border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-300 hover:border-fuchsia-500/60 hover:bg-fuchsia-500/10 transition-colors"
                >
                  <l.icon size={20} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2 relative h-[340px] sm:h-[440px] lg:h-[540px]">
          <TechSphere photo="/photo.jpg" />
        </div>
      </div>
    </section>
  )
}

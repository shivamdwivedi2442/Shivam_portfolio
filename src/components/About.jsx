import { FiDownload, FiExternalLink } from 'react-icons/fi'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Tilt from './ui/Tilt'
import Counter from './ui/Counter'
import Magnetic from './ui/Magnetic'

const STATS = [
  { to: 8, suffix: '', label: 'Docker containers in Botnoob' },
  { to: 5, suffix: '', label: 'Node.js microservices' },
  { to: 4, suffix: '+', label: 'Deployed projects' },
]

function CodeCard() {
  return (
    <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl shadow-black/20 bg-[#0d1117] font-mono text-[13px] sm:text-sm">
      <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-[#f2a33c]" />
        <span className="w-3 h-3 rounded-full bg-[#5eead4]" />
        <span className="w-3 h-3 rounded-full bg-[#b4a7f5]" />
        <span className="ml-3 text-xs text-gray-400">about-me.jsx</span>
      </div>
      <div className="p-5 leading-relaxed text-gray-300 overflow-x-auto">
        <p><span className="text-[#b4a7f5]">const</span> <span className="text-[#5eead4]">developer</span> <span className="text-gray-500">=</span> {'{'}</p>
        <p className="pl-4"><span className="text-gray-400">name:</span> <span className="text-[#f6ad55]">"Shivam Dwivedi"</span>,</p>
        <p className="pl-4"><span className="text-gray-400">role:</span> <span className="text-[#f6ad55]">"Full Stack Developer"</span>,</p>
        <p className="pl-4">
          <span className="text-gray-400">stack:</span> [<span className="text-[#f6ad55]">"React"</span>, <span className="text-[#f6ad55]">"Node"</span>, <span className="text-[#f6ad55]">"Docker"</span>, <span className="text-[#f6ad55]">"AWS"</span>],
        </p>
        <p className="pl-4"><span className="text-gray-400">shipped:</span> <span className="text-[#f6ad55]">"Botnoob (live SaaS)"</span>,</p>
        <p className="pl-4"><span className="text-gray-400">status:</span> <span className="text-[#f6ad55]">"open to internships & full-time roles"</span></p>
        <p>{'}'}<span className="cursor-blink text-gray-400">▍</span></p>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="01" label="about" title="About Me" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm <span className="font-semibold text-fuchsia-600 dark:text-fuchsia-400">Shivam Dwivedi</span>, a Full
              Stack Developer who builds responsive, scalable web applications with the{' '}
              <span className="font-semibold">MERN stack</span> and ships them to production.
            </p>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              I specialize in <span className="font-semibold">React.js, Node.js, Express.js, MongoDB</span> and REST
              APIs, and I'm just as comfortable with the infrastructure side: Docker Compose, Nginx, Redis,
              PostgreSQL (Supabase) and CI/CD on AWS EC2.
            </p>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              My latest build is <span className="font-semibold">Botnoob</span>, a live multi-tenant SaaS that hosts
              Telegram and Discord bots 24/7. Before that I built a Doctor Appointment Booking System and an
              E-Learning Platform, and I'm eager to contribute, learn and grow as a software engineer.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-4 text-center">
                  <Counter to={s.to} suffix={s.suffix} className="block font-display text-3xl font-extrabold gradient-text" />
                  <p className="mt-1 text-xs text-gray-600 dark:text-gray-400 leading-snug">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Magnetic>
                <a href="/Shivam_Dwivedi_resume.pdf" download="Shivam_Dwivedi_Resume.pdf" className="btn-primary">
                  <FiDownload /> Download Resume
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="https://www.linkedin.com/in/shivam-dwivedi-08b45b334/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  View LinkedIn <FiExternalLink />
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <Tilt max={7} className="rounded-xl">
              <CodeCard />
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

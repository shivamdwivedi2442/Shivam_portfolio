import { useState } from 'react'
import { FiGithub, FiExternalLink, FiCheck } from 'react-icons/fi'
import Nova from './assets/Nova'
import SwiftCartIllustration from './assets/SwiftCartIllustration'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Tilt from './ui/Tilt'
import Magnetic from './ui/Magnetic'
import ArchStack from './ui/ArchStack'
import Terminal from './ui/Terminal'

/* ───────────────────────── Data ───────────────────────── */

const botnoob = {
  title: 'Botnoob — Cloud-Native Multi-Tenant AI Bot Hosting & Studio SaaS',
  description:
    'A production SaaS that lets developers, creators and businesses build, edit and host Telegram and Discord bots 24/7 without touching a server. It replaces the VPS + SSH + PM2/Docker + .env routine with a one-click cloud dashboard and an AI bot generator.',
  points: [
    ['24/7 hosting', 'Node.js and Python bots on Telegram and Discord, with dependencies installed automatically from package.json / requirements.txt.'],
    ['Cloud IDE + GitHub deploy', 'Multi-file editor and one-click auto-deploy from any GitHub repo; bot data (data/*.json, .db) survives restarts.'],
    ['Prompt-to-bot AI', 'Generate a working bot from plain language, with an encrypted BYOK vault for Gemini, OpenAI and Anthropic keys.'],
    ['MCP integration', 'Manage and deploy live bots straight from Cursor, Claude Desktop or VS Code.'],
    ['Secrets, logs, recovery', 'Per-bot encrypted .env vault, live streaming console logs and automatic crash recovery.'],
    ['Razorpay billing', 'HMAC-SHA256 verified webhooks for instant plan upgrades, renewal carry-forward and auto-pause of paid bots on expiry.'],
    ['Security & admin', 'Google/GitHub OAuth, email OTP, Cloudflare Turnstile, Nginx rate limiting, Supabase RLS and a Super Admin control centre.'],
    ['DevOps', '8-container Docker Compose microservices on AWS EC2 behind Nginx, with GitHub Actions CI/CD deploying on every push.'],
  ],
  tech: [
    'Node.js', 'React', 'Vite', 'Tailwind CSS', 'Docker Compose', 'Nginx', 'Redis',
    'PostgreSQL (Supabase)', 'Razorpay API', 'Cloudflare Turnstile', 'GitHub Actions CI/CD', 'AWS EC2',
  ],
  link: 'https://botnoob.new.tg/',
  github: '', // TODO: paste the Botnoob GitHub repo URL here when it is ready
}

const swiftcart = {
  title: 'SwiftCart: Multi-Portal E-Commerce Ecosystem',
  description:
    'A full-stack e-commerce ecosystem featuring robust JWT authentication and a personalized product recommendation engine. The platform seamlessly integrates three dedicated portals: a dynamic buyer storefront, a comprehensive seller dashboard for real-time sales and profit analytics, and a streamlined delivery management app for tracking order fulfillment and logistics earnings.',
  tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Vercel'],
  link: 'https://swiftcart-ashen.vercel.app',
  github: 'https://github.com/shivamdwivedi2442/swiftcart',
}

const otherProjects = [
  {
    id: 'quiz',
    title: 'Telegram Quiz Bot — Multi-Tenant Quiz Automation SaaS',
    description:
      'A multi-tenant SaaS platform automating Telegram quizzes, featuring secure JWT authentication and AI-powered MCQ extraction from images via Google Gemini. The platform seamlessly integrates a smart scheduling engine for recurring polls, a real-time analytics dashboard tracking per-student performance, and a dedicated leaderboard for daily and weekly rankings.',
    tech: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Telegraf', 'Google Gemini API', 'JWT'],
    badge: <span className="text-3xl leading-none" role="img" aria-label="Telegram quiz bot">✈️</span>,
    link: 'https://telegram-quiz-bot-mu.vercel.app',
    github: 'https://github.com/shivamdwivedi2442/telegram-quiz-bot',
  },
  {
    id: 'nova',
    title: 'NOVA — Team Productivity Platform',
    description:
      'A full-stack team productivity platform for planning and tracking projects, featuring Supabase authentication with PostgreSQL Row-Level Security and Redis-backed caching for instant load times. The platform seamlessly integrates a drag-and-drop kanban board for task management, an email-based team invitation system with role-based access control, and live progress tracking that updates automatically as tasks move across the board.',
    tech: ['Next.js', 'React.js', 'Node.js', 'Supabase', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
    badge: <Nova className="w-12 h-12" />,
    link: 'https://nova-assignment-tau.vercel.app',
    github: 'https://github.com/shivamdwivedi2442/nova-assignment',
  },
]

/* ───────────────────────── Bits ───────────────────────── */

function ProjectLinks({ link, github }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {link && (
        <Magnetic strength={0.2}>
          <a href={link} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2.5 !px-5 text-sm">
            Live Demo <FiExternalLink />
          </a>
        </Magnetic>
      )}
      {github ? (
        <a href={github} target="_blank" rel="noopener noreferrer" className="link-btn">
          GitHub <FiGithub />
        </a>
      ) : (
        <span className="link-btn" aria-disabled="true" title="Repository link coming soon">
          GitHub · coming soon <FiGithub />
        </span>
      )}
    </div>
  )
}

function TechChips({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="chip">
          {t}
        </span>
      ))}
    </div>
  )
}

function OtherCard({ project, delay }) {
  const [open, setOpen] = useState(false)
  return (
    <Reveal delay={delay}>
      <Tilt max={6} className="card card-hover h-full flex flex-col">
        <div className="flex items-center gap-4 mb-4">
          <div className="grid place-items-center w-14 h-14 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-500/20 shrink-0">
            {project.badge}
          </div>
          <h4 className="text-lg sm:text-xl font-display font-bold text-gray-900 dark:text-white leading-snug">
            {project.title}
          </h4>
        </div>

        <p className={`text-sm text-gray-600 dark:text-gray-400 leading-relaxed ${open ? '' : 'line-clamp-4'}`}>
          {project.description}
        </p>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="self-start mt-2 mb-4 text-xs font-mono text-fuchsia-600 dark:text-fuchsia-300 hover:underline"
          aria-expanded={open}
        >
          {open ? 'Show less' : 'Read more'}
        </button>

        <div className="mt-auto space-y-5">
          <TechChips items={project.tech} />
          <ProjectLinks link={project.link} github={project.github} />
        </div>
      </Tilt>
    </Reveal>
  )
}

/* ───────────────────────── Section ───────────────────────── */

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-dark-surface overflow-hidden">
      <div className="aurora top-40 -right-40 w-[420px] h-[420px] bg-fuchsia-500" />
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          index="02"
          label="projects"
          title="Featured Projects"
          subtitle="Products I designed, built and deployed end to end."
        />

        {/* ── Featured 1: Botnoob ── */}
        <Reveal>
          <Tilt max={2.5} className="card card-hover !p-6 sm:!p-8 mb-10 !border-fuchsia-500/30">
            <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-10">
              <div className="space-y-6 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-mono text-xs">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    Live in production
                  </span>
                  <span className="px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-600 dark:text-fuchsia-300 font-mono text-xs">
                    Featured
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-extrabold leading-tight text-gray-900 dark:text-white">
                  <span className="gradient-text">Botnoob</span> — Cloud-Native Multi-Tenant AI Bot Hosting &amp; Studio SaaS
                </h3>

                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{botnoob.description}</p>

                <ul className="space-y-2.5">
                  {botnoob.points.map(([lead, text]) => (
                    <li key={lead} className="flex gap-3 text-sm leading-relaxed">
                      <span className="mt-1 grid place-items-center w-4 h-4 rounded-full bg-teal-500/15 text-teal-500 shrink-0">
                        <FiCheck size={11} strokeWidth={3} />
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        <strong className="font-semibold text-gray-900 dark:text-gray-100">{lead}.</strong> {text}
                      </span>
                    </li>
                  ))}
                </ul>

                <TechChips items={botnoob.tech} />
                <ProjectLinks link={botnoob.link} github={botnoob.github} />
              </div>

              <div className="space-y-5 lg:pt-2 min-w-0">
                <ArchStack />
                <Terminal />
              </div>
            </div>
          </Tilt>
        </Reveal>

        {/* ── Featured 2: SwiftCart ── */}
        <Reveal>
          <Tilt max={3} className="card card-hover !p-6 sm:!p-8 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-8 items-center">
              <div className="rounded-2xl p-6 bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/10">
                <SwiftCartIllustration className="w-full h-auto float-y" />
              </div>

              <div className="space-y-5 min-w-0">
                <span className="inline-block px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-600 dark:text-fuchsia-300 font-mono text-xs">
                  Featured
                </span>
                <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white leading-snug">
                  {swiftcart.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{swiftcart.description}</p>
                <TechChips items={swiftcart.tech} />
                <ProjectLinks link={swiftcart.link} github={swiftcart.github} />
              </div>
            </div>
          </Tilt>
        </Reveal>

        {/* ── Other projects ── */}
        <Reveal>
          <h3 className="text-2xl font-display font-bold mb-6 text-gray-900 dark:text-white">Other Projects</h3>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {otherProjects.map((p, i) => (
            <OtherCard key={p.id} project={p} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  )
}

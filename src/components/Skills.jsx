import {
  FrontendIcon,
  BackendIcon,
  DatabaseIcon,
  LanguagesIcon,
  ToolsIcon,
  CloudIcon,
} from './assets/SkillCategoryIcons'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Tilt from './ui/Tilt'
import useInView from '../hooks/useInView'

const skills = {
  Frontend: {
    icon: <FrontendIcon className="w-14 h-14" />,
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'Tailwind CSS', 'Vite', 'Responsive Design'],
  },
  Backend: {
    icon: <BackendIcon className="w-14 h-14" />,
    items: ['Node.js', 'Express.js', 'REST APIs', 'Microservices', 'JWT Authentication', 'Middleware', 'Razorpay API'],
  },
  Database: {
    icon: <DatabaseIcon className="w-14 h-14" />,
    items: ['MongoDB', 'PostgreSQL (Supabase)', 'Redis', 'Database Design', 'Row-Level Security'],
  },
  Languages: {
    icon: <LanguagesIcon className="w-14 h-14" />,
    items: ['JavaScript', 'Java', 'HTML', 'CSS'],
  },
  'DevOps & Cloud': {
    icon: <CloudIcon className="w-14 h-14" />,
    items: ['Docker Compose', 'Nginx', 'AWS EC2', 'GitHub Actions CI/CD', 'Cloudflare Turnstile', 'Deployment'],
  },
  'Tools & Platforms': {
    icon: <ToolsIcon className="w-14 h-14" />,
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Render', 'MongoDB Atlas', 'Problem Solving'],
  },
}

const expertise = [
  { label: 'MERN Stack (React, Node.js, MongoDB)', value: 85 },
  { label: 'Frontend Development', value: 95 },
  { label: 'Backend Development', value: 65 },
  { label: 'Problem Solving & DSA', value: 5 },
]

function Bar({ row, delay }) {
  const [ref, inView] = useInView({ threshold: 0.5 })
  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-800 dark:text-gray-200">{row.label}</span>
        <span className="font-mono font-bold text-fuchsia-600 dark:text-fuchsia-400">{row.value}%</span>
      </div>
      <div className="h-2.5 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-teal-400"
          style={{
            width: inView ? `${row.value}%` : '0%',
            transition: `width 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="03"
          label="skills"
          title="Skills & Technologies"
          subtitle="From pixel-level UI to containers in the cloud."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {Object.entries(skills).map(([category, data], idx) => (
            <Reveal key={category} delay={idx * 80}>
              <Tilt max={9} className="card card-hover h-full">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 shrink-0 transition-transform duration-300 hover:rotate-6 hover:scale-110">
                    {data.icon}
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.items.map((skill) => (
                    <span key={skill} className="chip !text-[13px]">
                      {skill}
                    </span>
                  ))}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="rounded-2xl p-6 sm:p-8 border border-fuchsia-300/40 dark:border-fuchsia-500/20 bg-gradient-to-r from-fuchsia-50 to-teal-50 dark:from-fuchsia-500/[0.06] dark:to-teal-500/[0.06]">
            <h3 className="text-2xl font-display font-bold mb-6 text-gray-900 dark:text-white">Expertise Level</h3>
            <div className="space-y-6">
              {expertise.map((row, i) => (
                <Bar key={row.label} row={row} delay={i * 120} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

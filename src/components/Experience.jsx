import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Tilt from './ui/Tilt'

const experience = [
  {
    period: 'MARCH 2026',
    title: 'MERN Full Stack Developer',
    company: 'Learning',
    description:
      'Started learning the MERN stack from scratch — building a strong foundation in JavaScript, React.js, Node.js, Express.js, and MongoDB through structured coursework and hands-on projects.',
    type: 'started',
  },
  {
    period: 'JULY 2026 - PRESENT',
    title: 'Bsc Computer Science',
    company: 'Learning',
    description:
      'Studying core first-year computer science fundamentals — Programming in C/C++, Data Structures, Discrete Mathematics, Digital Logic Design, and Computer Organization — alongside self-driven MERN stack and Java development training.',
    type: 'education',
  },
  {
    period: 'AUGUST 2026',
    title: 'MERN Full Stack Developer',
    company: 'Completed',
    description:
      'Completed the MERN Full Stack Developer program, gaining hands-on experience building end-to-end web applications with React.js, Node.js, Express.js, and MongoDB.',
    type: 'coursecompleted',
  },
  {
    period: 'AUGUST 2026 - PRESENT',
    title: 'Frontend Developer Intern',
    company: 'She Can Foundation',
    description:
      'Currently working as a Frontend Developer Intern, building and maintaining responsive, accessible UI features and integrating REST APIs in a production-style workflow.',
    type: 'current',
  },
]

const badgeStyles = {
  current: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
  education: 'bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-600 dark:text-fuchsia-400',
  coursecompleted: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
  started: 'bg-sky-500/10 border-sky-500/30 text-sky-600 dark:text-sky-400',
}

const badgeLabels = {
  current: 'Current',
  education: 'Education',
  coursecompleted: 'Completed',
  started: 'Started',
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-dark-surface">
      <div className="max-w-5xl mx-auto">
        <SectionHeading index="04" label="experience" title="Experience & Timeline" />

        <div className="relative">
          <div
            className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px md:-translate-x-1/2 bg-gradient-to-b from-fuchsia-500 via-violet-500 to-teal-400 opacity-60"
            aria-hidden="true"
          />

          {experience.map((item, idx) => {
            const left = idx % 2 === 0
            return (
              <Reveal key={`${item.period}-${item.title}`} className="relative pl-12 md:pl-0 mb-10 last:mb-0 md:grid md:grid-cols-2 md:gap-16">
                <span
                  className="absolute left-4 md:left-1/2 top-7 -translate-x-1/2 w-4 h-4 rounded-full bg-white dark:bg-dark-bg border-[3px] border-fuchsia-500 shadow-[0_0_0_5px_rgba(242,60,227,0.15)]"
                  aria-hidden="true"
                />
                <div className={left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}>
                  <Tilt max={5} className="card card-hover group">
                    <span className={`inline-block mb-3 px-3 py-1 text-xs font-mono font-semibold rounded-full border ${badgeStyles[item.type]}`}>
                      {badgeLabels[item.type]}
                    </span>
                    <p className="text-xs font-mono font-semibold text-fuchsia-600 dark:text-fuchsia-400 uppercase tracking-wider">
                      {item.period}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 dark:text-white mt-1 group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-base text-teal-600 dark:text-teal-400 font-medium mt-1">{item.company}</p>
                    <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed text-left">
                      {item.description}
                    </p>
                  </Tilt>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

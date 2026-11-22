import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'
import { Link } from 'react-scroll'

const quickLinks = ['About', 'Projects', 'Skills', 'Contact']

export default function Footer() {
  return (
    <footer className="relative bg-gray-950 text-white py-14 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent" />
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <a href="#" className="inline-block mb-4">
              <span className="font-display font-extrabold text-xl gradient-text">Shivam Coder</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              Full Stack Developer crafting beautiful, scalable and cloud-native web experiences.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l}>
                  <Link to={l.toLowerCase()} smooth offset={-64} duration={600} className="text-gray-400 hover:text-white hover:pl-1 cursor-pointer transition-all">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="mailto:shivamdwivedi2442@gmail.com" className="hover:text-white transition-colors">Email</a>
              </li>
              <li>
                <a href="tel:+919795167984" className="hover:text-white transition-colors">+91 9795167984</a>
              </li>
              <li>Prayagraj, Uttar Pradesh, India.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Follow</h4>
            <div className="flex gap-3">
              {[
                { icon: FiGithub, href: 'https://github.com/shivamdwivedi2442', label: 'GitHub', ext: true },
                { icon: FiLinkedin, href: 'https://www.linkedin.com/in/shivam-dwivedi-08b45b334/', label: 'LinkedIn', ext: true },
                { icon: FiMail, href: 'mailto:shivamdwivedi2442@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label, ext }) => (
                <a
                  key={label}
                  href={href}
                  {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={label}
                  className="grid place-items-center w-10 h-10 rounded-xl bg-white/5 text-gray-300 hover:bg-fuchsia-600 hover:text-white hover:-translate-y-1 transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm font-mono text-center md:text-left">
            &copy; {new Date().getFullYear()} Shivam Coder. All rights reserved.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-500 rounded-xl flex items-center gap-2 text-white transition-colors"
            aria-label="Scroll to top"
          >
            <FiArrowUp size={18} className="transition-transform group-hover:-translate-y-0.5" />
            <span className="text-sm font-medium">Top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}

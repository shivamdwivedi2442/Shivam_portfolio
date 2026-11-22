import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Tilt from './ui/Tilt'
import Magnetic from './ui/Magnetic'

const contactRows = [
  { icon: FiMail, label: 'Email', value: 'shivamdwivedi2442@gmail.com', href: 'mailto:shivamdwivedi2442@gmail.com' },
  { icon: FiPhone, label: 'Phone', value: '+91 9795167984', href: 'tel:+919795167984' },
  { icon: FiMapPin, label: 'Location', value: 'Prayagraj, Uttar Pradesh, India' },
]

const socials = [
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/shivamdwivedi2442' },
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shivam-dwivedi-08b45b334/' },
  { icon: FiInstagram, label: 'Instagram', href: 'https://www.instagram.com/lucky47ig/' },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitStatus({ type: 'error', message: 'Please fill in all fields' })
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('https://formspree.io/f/mqpkzlqa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (response.ok) {
        setSubmitStatus({ type: 'success', message: "Message sent successfully! I'll get back to you soon." })
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitStatus({ type: 'error', message: 'Failed to send message. Please try again.' })
      }
    } catch {
      setSubmitStatus({ type: 'error', message: 'Error sending message. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-bg overflow-hidden">
      <div className="aurora -bottom-40 -left-32 w-[420px] h-[420px] bg-teal-400" />
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          index="05"
          label="contact"
          title="Get In Touch"
          subtitle="Open to internships, full-time roles and interesting projects."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <Reveal className="space-y-8">
            <div>
              <h3 className="text-2xl font-display font-bold mb-4 text-gray-900 dark:text-white">Let's Connect</h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                I'm always open to new opportunities and interesting projects. Feel free to reach out to discuss
                collaboration, internships, or just to say hello!
              </p>
            </div>

            <div className="space-y-3">
              {contactRows.map(({ icon: Icon, label, value, href }) => {
                const Tag = href ? 'a' : 'div'
                return (
                  <Tag
                    key={label}
                    {...(href ? { href } : {})}
                    className="group flex items-center gap-4 p-4 rounded-2xl border border-transparent hover:border-fuchsia-500/30 hover:bg-fuchsia-500/[0.06] transition-colors"
                  >
                    <div className="p-3 bg-gradient-to-br from-fuchsia-500 to-teal-400 rounded-xl text-white shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon size={22} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 dark:text-white">{label}</p>
                      <p className="text-gray-600 dark:text-gray-400 break-words">{value}</p>
                    </div>
                  </Tag>
                )
              })}
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white mb-4">Connect on Social Media</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <Magnetic key={label} strength={0.4}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid place-items-center w-12 h-12 rounded-xl border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:text-white hover:border-transparent hover:bg-gradient-to-br hover:from-fuchsia-500 hover:to-teal-400 transition-all"
                    >
                      <Icon size={22} />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Tilt max={4} className="card card-hover">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Name
                  </label>
                  <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Email
                  </label>
                  <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    required
                    rows="5"
                    className="resize-none"
                  />
                </div>

                {submitStatus && (
                  <div
                    role="status"
                    className={`p-4 rounded-xl text-sm ${
                      submitStatus.type === 'success'
                        ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400'
                        : 'bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-400'
                    }`}
                  >
                    {submitStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary group w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <FiSend className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

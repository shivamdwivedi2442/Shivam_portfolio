import { useEffect, useState } from 'react'
import useInView from '../../hooks/useInView'

/** Stylised live-console preview of the bot lifecycle on Botnoob (illustrative). */
const LINES = [
  { tone: 'info', text: '[deploy] cloning repository from GitHub…' },
  { tone: 'ok', text: '[build]  dependencies installed from package.json' },
  { tone: 'ok', text: '[vault]  BOT_TOKEN decrypted · env injected' },
  { tone: 'ok', text: '[worker] isolated container started' },
  { tone: 'live', text: '[bot]    online · telegram · 24/7' },
  { tone: 'warn', text: '[watch]  crash detected → auto-restart' },
  { tone: 'live', text: '[bot]    recovered · back online' },
]

const TONE = {
  info: 'text-sky-300',
  ok: 'text-emerald-300',
  live: 'text-fuchsia-300',
  warn: 'text-amber-300',
}

export default function Terminal() {
  const [ref, inView] = useInView({ once: false, threshold: 0.3 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(LINES.length)
      return undefined
    }
    const t = setTimeout(() => setN((c) => (c >= LINES.length ? 0 : c + 1)), n >= LINES.length ? 3200 : 750)
    return () => clearTimeout(t)
  }, [inView, n])

  return (
    <div ref={ref} className="term">
      <div className="term-bar">
        <span style={{ background: '#f2a33c' }} />
        <span style={{ background: '#5eead4' }} />
        <span style={{ background: '#b4a7f5' }} />
        <em>live console · preview</em>
      </div>
      <div className="term-body" aria-label="Illustrative console output of a hosted bot">
        {LINES.map((l, i) => (
          <p key={l.text} className={`${TONE[l.tone]} ${i < n ? 'term-in' : 'term-out'}`}>
            {l.text}
          </p>
        ))}
      </div>
    </div>
  )
}

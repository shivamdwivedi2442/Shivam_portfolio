import { useState } from 'react'

/**
 * Isometric exploded view of Botnoob's architecture built with pure CSS 3D.
 * Hover / focus a chip and the matching layer lifts and lights up.
 * Layers run bottom → top.
 */
const LAYERS = [
  { name: 'Bot workers', note: 'Docker · Node 22 / Python 3', color: '#f59e0b' },
  { name: 'Supabase', note: 'PostgreSQL + RLS', color: '#3ecf8e' },
  { name: 'Redis', note: 'Cache', color: '#ff6b5c' },
  { name: '5 microservices', note: 'auth · bots · billing · ai-proxy · support', color: '#a78bfa' },
  { name: 'Nginx gateway', note: 'SSL · rate limit', color: '#2dd4bf' },
  { name: 'React + Vite', note: 'Dashboard & IDE', color: '#f23ce3' },
]

export default function ArchStack() {
  const [active, setActive] = useState(null)

  return (
    <div className="arch-wrap">
      <div className="arch" onPointerLeave={() => setActive(null)}>
        <div className="arch-scene" aria-hidden="true">
          {LAYERS.map((l, i) => (
            <div
              key={l.name}
              className={`arch-layer ${active === i ? 'is-active' : ''} ${active !== null && active !== i ? 'is-dim' : ''}`}
              style={{ '--i': i, '--c': l.color }}
            >
              <span className="arch-dots">
                {i === 3 ? [0, 1, 2, 3, 4].map((d) => <b key={d} />) : <b />}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ul className="arch-legend" aria-label="Botnoob architecture layers">
        {[...LAYERS].reverse().map((l, ri) => {
          const i = LAYERS.length - 1 - ri
          return (
            <li key={l.name}>
              <button
                type="button"
                className={`arch-chip ${active === i ? 'is-active' : ''}`}
                style={{ '--c': l.color }}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
              >
                <span className="arch-chip-dot" />
                <span className="arch-chip-name">{l.name}</span>
                <span className="arch-chip-note">{l.note}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

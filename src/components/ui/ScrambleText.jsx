import { useEffect, useState } from 'react'

const GLYPHS = '!<>-_\\/[]{}=+*^?#abcdefghijklmnopqrstuvwxyz'

const scramble = (text, keep = 0) =>
  text
    .split('')
    .map((ch, i) => (ch === ' ' || i < keep ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
    .join('')

/** Headline that "decodes" from random glyphs into the real text on load. */
export default function ScrambleText({ text, className = '', duration = 1100, delay = 250 }) {
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOut(text)
      return undefined
    }
    let raf = 0
    const t0 = performance.now() + delay
    setOut(scramble(text))
    const tick = (now) => {
      if (now < t0) {
        raf = requestAnimationFrame(tick)
        return
      }
      const p = Math.min(1, (now - t0) / duration)
      setOut(scramble(text, Math.floor(p * text.length)))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setOut(text)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, duration, delay])

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}

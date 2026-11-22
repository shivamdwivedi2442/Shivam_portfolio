import { useEffect, useState } from 'react'
import useInView from '../../hooks/useInView'

/** Counts up to `to` once it scrolls into view. */
export default function Counter({ to, suffix = '', duration = 1400, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(to)
      return undefined
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(to * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration])

  return (
    <span ref={ref} className={className}>
      {val}
      {suffix}
    </span>
  )
}

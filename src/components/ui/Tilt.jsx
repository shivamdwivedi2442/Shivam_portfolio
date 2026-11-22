import { useRef } from 'react'

/**
 * 3D tilt card. Rotates toward the pointer and paints a soft light glare
 * that follows the cursor. Mouse only (touch/pen are ignored on purpose).
 */
export default function Tilt({ children, className = '', max = 8, glare = true, ...rest }) {
  const ref = useRef(null)

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--ry', `${(px - 0.5) * 2 * max}deg`)
    el.style.setProperty('--rx', `${-(py - 0.5) * 2 * max}deg`)
    el.style.setProperty('--gx', `${px * 100}%`)
    el.style.setProperty('--gy', `${py * 100}%`)
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }

  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
      {glare && <span className="tilt-glare" aria-hidden="true" />}
    </div>
  )
}

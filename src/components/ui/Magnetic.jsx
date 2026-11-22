import { useRef } from 'react'

/** Wrapper whose child gets gently pulled toward the cursor. */
export default function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) * strength
    const dy = (e.clientY - (r.top + r.height / 2)) * strength
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
  }

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0,0,0)'
  }

  return (
    <span ref={ref} className={`magnetic inline-block ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </span>
  )
}

import { useEffect, useRef } from 'react'

/**
 * Interactive 3D "tech globe" drawn on a canvas (no WebGL / no deps).
 * Skill nodes sit on a Fibonacci sphere around the profile photo, linked by
 * faint depth-faded lines. The globe drifts on its own and leans toward the
 * cursor. Pauses when off-screen; renders one still frame for reduced-motion.
 */
const NODES = [
  ['React', '#61dafb'],
  ['Node.js', '#7cd66b'],
  ['Express', '#cbd5e1'],
  ['MongoDB', '#4fd16e'],
  ['PostgreSQL', '#7aa7ff'],
  ['Redis', '#ff6b5c'],
  ['Docker', '#4aa8ff'],
  ['Nginx', '#35d07f'],
  ['AWS EC2', '#ffb23e'],
  ['Tailwind', '#38d6e8'],
  ['Vite', '#c084fc'],
  ['Next.js', '#e5e7eb'],
  ['Supabase', '#3ecf8e'],
  ['CI/CD', '#f472b6'],
  ['Razorpay', '#6b9bff'],
  ['JWT', '#f23ce3'],
  ['Telegraf', '#38bdf8'],
  ['Gemini', '#a78bfa'],
  ['Git', '#fb7c4d'],
  ['REST', '#2dd4bf'],
]

const POINTS = NODES.map((n, i) => {
  const y = 1 - (i / (NODES.length - 1)) * 2
  const r = Math.sqrt(1 - y * y)
  const theta = Math.PI * (3 - Math.sqrt(5)) * i
  return { label: n[0], color: n[1], x: Math.cos(theta) * r, y, z: Math.sin(theta) * r }
})

const LINKS = []
for (let a = 0; a < POINTS.length; a += 1) {
  for (let b = a + 1; b < POINTS.length; b += 1) {
    const dx = POINTS[a].x - POINTS[b].x
    const dy = POINTS[a].y - POINTS[b].y
    const dz = POINTS[a].z - POINTS[b].z
    if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 0.95) LINKS.push([a, b])
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export default function TechSphere({ photo }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    let angY = 0.6
    let angX = 0.28
    let velY = 0.0042
    let targetX = 0.28
    let targetVel = 0.0042

    const img = new Image()
    let imgReady = false
    if (photo) {
      img.decoding = 'async'
      img.onload = () => {
        imgReady = true
        if (reduce) draw()
      }
      img.src = photo
    }

    const resize = () => {
      const r = wrap.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduce) draw()
    }

    function project() {
      const R = Math.min(w, h) * 0.4
      const cy = Math.cos(angY)
      const sy = Math.sin(angY)
      const cx = Math.cos(angX)
      const sx = Math.sin(angX)
      return POINTS.map((p) => {
        const x1 = p.x * cy + p.z * sy
        const z1 = -p.x * sy + p.z * cy
        const y2 = p.y * cx - z1 * sx
        const z2 = p.y * sx + z1 * cx
        const s = 1 / (1 - z2 * 0.32)
        return { p, sx: w / 2 + x1 * R * s, sy: h / 2 + y2 * R * s, z: z2, s }
      })
    }

    function drawNode(n, dark) {
      const depth = (n.z + 1) / 2
      const alpha = 0.3 + depth * 0.7
      const fs = Math.max(10, 12.5 * n.s)
      ctx.font = `600 ${fs}px "JetBrains Mono", ui-monospace, monospace`
      const tw = ctx.measureText(n.p.label).width
      const padX = 10 * n.s
      const bw = tw + padX * 2 + 10 * n.s
      const bh = fs + 12 * n.s
      const x = n.sx - bw / 2
      const y = n.sy - bh / 2
      ctx.globalAlpha = alpha
      roundRect(ctx, x, y, bw, bh, bh / 2)
      ctx.fillStyle = dark ? 'rgba(15,20,32,0.88)' : 'rgba(255,255,255,0.92)'
      ctx.fill()
      ctx.lineWidth = 1
      ctx.strokeStyle = n.p.color
      ctx.globalAlpha = alpha * 0.8
      ctx.stroke()
      ctx.globalAlpha = alpha
      ctx.beginPath()
      ctx.arc(x + padX, n.sy, 3 * n.s, 0, Math.PI * 2)
      ctx.fillStyle = n.p.color
      ctx.fill()
      ctx.fillStyle = dark ? '#e5e7eb' : '#1f2937'
      ctx.textBaseline = 'middle'
      ctx.fillText(n.p.label, x + padX + 9 * n.s, n.sy + 0.5)
      ctx.globalAlpha = 1
    }

    function drawPhoto(dark) {
      const pr = Math.min(w, h) * 0.2
      const cx = w / 2
      const cy = h / 2
      const glow = ctx.createRadialGradient(cx, cy, pr * 0.6, cx, cy, pr * 2.1)
      glow.addColorStop(0, dark ? 'rgba(242,60,227,0.32)' : 'rgba(212,45,184,0.22)')
      glow.addColorStop(1, 'rgba(242,60,227,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, cy, pr * 2.1, 0, Math.PI * 2)
      ctx.fill()

      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, pr, 0, Math.PI * 2)
      ctx.clip()
      if (imgReady) {
        const ir = img.width / img.height
        const dw = pr * 2 * Math.max(1, ir)
        const dh = (pr * 2) / Math.min(1, ir)
        ctx.drawImage(img, cx - dw / 2, cy - pr - (dh - pr * 2) * 0.22, dw, dh)
      } else {
        ctx.fillStyle = dark ? '#1a1f2e' : '#f3e8ff'
        ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2)
      }
      ctx.restore()

      const ring = ctx.createLinearGradient(cx - pr, cy - pr, cx + pr, cy + pr)
      ring.addColorStop(0, '#f23ce3')
      ring.addColorStop(1, '#2dd4bf')
      ctx.lineWidth = 3
      ctx.strokeStyle = ring
      ctx.beginPath()
      ctx.arc(cx, cy, pr + 3, 0, Math.PI * 2)
      ctx.stroke()
    }

    function draw() {
      const dark = document.documentElement.classList.contains('dark')
      ctx.clearRect(0, 0, w, h)
      const pts = project()

      ctx.lineWidth = 1
      for (let i = 0; i < LINKS.length; i += 1) {
        const a = pts[LINKS[i][0]]
        const b = pts[LINKS[i][1]]
        const d = ((a.z + b.z) / 2 + 1) / 2
        ctx.globalAlpha = 0.05 + d * 0.22
        ctx.strokeStyle = dark ? '#c4b5fd' : '#7c3aed'
        ctx.beginPath()
        ctx.moveTo(a.sx, a.sy)
        ctx.lineTo(b.sx, b.sy)
        ctx.stroke()
      }
      ctx.globalAlpha = 1

      const sorted = [...pts].sort((a, b) => a.z - b.z)
      sorted.filter((n) => n.z < 0).forEach((n) => drawNode(n, dark))
      drawPhoto(dark)
      sorted.filter((n) => n.z >= 0).forEach((n) => drawNode(n, dark))
    }

    const loop = () => {
      raf = 0
      if (!visible) return
      angY += velY
      velY += (targetVel - velY) * 0.05
      angX += (targetX - angX) * 0.06
      draw()
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      const r = wrap.getBoundingClientRect()
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2
      targetX = 0.28 - ny * 0.45
      targetVel = 0.0042 + nx * 0.014
    }
    const onLeave = () => {
      targetX = 0.28
      targetVel = 0.0042
    }

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    resize()

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop)
    })
    io.observe(wrap)

    wrap.addEventListener('pointermove', onMove)
    wrap.addEventListener('pointerleave', onLeave)

    if (reduce) draw()
    else raf = requestAnimationFrame(loop)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
    }
  }, [photo])

  return (
    <div ref={wrapRef} className="absolute inset-0" role="img" aria-label="Rotating 3D globe of the technologies I use">
      <canvas ref={canvasRef} />
    </div>
  )
}

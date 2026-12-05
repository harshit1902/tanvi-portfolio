import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { profile } from '../data'
import avatar from '../assets/tanvi.webp'

const ease = [0.16, 1, 0.3, 1]

// Transparency-style checkerboard. Squares under the pointer fill with a brand colour, then fade.
const FILL_COLORS = ['#2b3bff', '#5b6bff', '#ff6fa3', '#ff9b45', '#7c3aed']
const HOLD = 200 // ms a square stays fully filled
const FADE = 600 // ms to fade back out

function PixelGrid({ hostRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    const ctx = canvas.getContext('2d')
    const lit = new Map()
    let w = 0, h = 0, dpr = 1, size = 17, raf = 0, last = null

    const draw = (now) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, w, h)

      for (const [key, cell] of lit) {
        const age = now - cell.t
        const a = age < HOLD ? 1 : 1 - (age - HOLD) / FADE
        if (a <= 0) { lit.delete(key); continue }
        ctx.globalAlpha = a * 0.9
        ctx.fillStyle = cell.color
        ctx.fillRect(cell.c * size, cell.r * size, size, size)
      }
      ctx.globalAlpha = 1

      // white grid lines on top, so filled squares keep their border
      ctx.strokeStyle = 'rgba(255,255,255,0.1)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x <= w; x += size) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h) }
      for (let y = 0; y <= h; y += size) { ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5) }
      ctx.stroke()
    }

    const loop = (now) => {
      draw(now)
      raf = lit.size ? requestAnimationFrame(loop) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop) }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      size = w < 640 ? 13 : 17
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      lit.clear()
      draw(performance.now())
    }

    const light = (c, r) => {
      const key = `${c},${r}`
      const prev = lit.get(key)
      lit.set(key, {
        c, r, t: performance.now(),
        color: prev ? prev.color : FILL_COLORS[(Math.random() * FILL_COLORS.length) | 0],
      })
    }

    const move = (e) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left, y = e.clientY - rect.top
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) { last = null; return }
      const c = Math.floor(x / size), r = Math.floor(y / size)
      if (last && (last.c !== c || last.r !== r)) {
        // fill the squares between samples so fast moves leave an unbroken trail
        const steps = Math.max(Math.abs(c - last.c), Math.abs(r - last.r))
        for (let i = 1; i <= steps; i++)
          light(Math.round(last.c + ((c - last.c) * i) / steps), Math.round(last.r + ((r - last.r) * i) / steps))
      } else {
        light(c, r)
      }
      last = { c, r }
      kick()
    }
    const leave = () => { last = null }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      ro.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [hostRef])

  return <canvas ref={canvasRef} className="hero__pixels" aria-hidden="true" />
}

export default function Hero() {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })

  // Parallax layers driven by the pointer
  const avX = useTransform(sx, (v) => v * -12)
  const titleX = useTransform(sx, (v) => v * 10)

  // Scroll: avatar rises a little, title sinks and fades
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const avY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const titleO = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  useEffect(() => {
    const move = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [mx])

  const word = `HI, I'M ${profile.firstName.toUpperCase()}`

  return (
    <section className="hero" id="top" ref={ref}>
      <PixelGrid hostRef={ref} />
      <div className="hero__grain" />

      <motion.h1 className="hero__title" style={{ x: titleX, y: titleY, opacity: titleO }} aria-label={word}>
        {[`HI, I'M`, profile.firstName.toUpperCase()].map((line, li) => (
          <span className="hero__line" key={li}>
            {line.split('').map((ch, i) => (
              <span className="hero__clip" key={i}>
                <motion.span
                  className="hero__char"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, delay: 0.15 + (li * 7 + i) * 0.045, ease }}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              </span>
            ))}
          </span>
        ))}
      </motion.h1>

      <motion.div className="hero__glow" style={{ x: avX }} />

      <motion.div className="hero__avatar-wrap" style={{ x: avX, y: avY }}>
        <motion.img
          src={avatar}
          alt={`${profile.fullName} illustrated avatar`}
          className="hero__avatar"
          initial={{ y: 140, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.3, delay: 0.5, ease }}
          draggable="false"
        />
      </motion.div>

      <motion.p className="hero__tagline"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8, ease }}>
        {profile.tagline}
      </motion.p>

      <motion.div className="hero__meta"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: 0.8, ease }}>
        <span className="status"><i /> {profile.status}</span>
        <span>{profile.role} — {profile.location}</span>
      </motion.div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about">
        <span>Scroll</span>
      </a>
    </section>
  )
}

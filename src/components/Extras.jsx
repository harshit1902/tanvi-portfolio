import { motion, useMotionValue } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile, services } from '../data'

export function Marquee() {
  const items = [...services, ...services]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__row" key={k}>
            {items.map((s, i) => (
              <span key={i}>{s} <b>✦</b></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Footer() {
  const links = [
    { label: 'Mail', href: `mailto:${profile.email}` },
    { label: 'Behance', href: profile.behance },
    profile.instagram && { label: 'Instagram', href: profile.instagram },
    profile.linkedin && { label: 'LinkedIn', href: profile.linkedin },
  ].filter(Boolean)

  return (
    <footer className="footer">
      <div className="footer__bar">
        <span className="footer__name">{profile.fullName}</span>
        <nav>
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          ))}
        </nav>
        <span className="footer__copy">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}

// Pen-tool cursor (desktop only). The nib tip is the hotspot; shows "+" over interactive elements.
export function Cursor() {
  const [on, setOn] = useState(false)
  const [big, setBig] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setOn(true)
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setBig(!!e.target.closest('a, button, .card__media, .tile'))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!on) return null
  return (
    <motion.div className={`cursor ${big ? 'cursor--add' : ''}`} style={{ x, y }} aria-hidden="true">
      <svg className="cursor__pen" viewBox="0 0 22 22" width="28" height="28">
        <g transform="translate(2 2) rotate(-45) translate(-12 -1)" strokeLinejoin="round">
          <path d="M12 1 L18 13 L15.5 18.5 H8.5 L6 13 Z" fill="#111" stroke="#fff" strokeWidth="1.4" />
          <path d="M12 1.5 V9.6" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="12" cy="11" r="1.5" fill="#fff" />
          <rect x="8" y="18.5" width="8" height="3.5" rx="0.6" fill="#111" stroke="#fff" strokeWidth="1.4" />
        </g>
      </svg>
      <span className="cursor__plus">+</span>
    </motion.div>
  )
}

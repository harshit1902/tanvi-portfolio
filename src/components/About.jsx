import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { about, services } from '../data'
import { PenTool, Brush, Toolbar, Bucket } from './ToolIcons'

// Anton has no ∞ glyph, so draw one with matching weight and height.
function InfinityGlyph() {
  return (
    <svg className="stat__inf" viewBox="0 0 88 60" role="img" aria-label="Infinity">
      <path
        d="M44 30C36 16 28 6 20 6 11 6 6 16 6 30S11 54 20 54C28 54 36 44 44 30S60 6 68 6C77 6 82 16 82 30S77 54 68 54C60 54 52 44 44 30Z"
        fill="none" stroke="currentColor" strokeWidth="12" strokeLinejoin="round"
      />
    </svg>
  )
}

function Word({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return <motion.span style={{ opacity }} className="about__word">{children} </motion.span>
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], [120, -160])
  const down = useTransform(scrollYProgress, [0, 1], [-80, 140])
  const spin = useTransform(scrollYProgress, [0, 1], [-25, 35])
  const spinB = useTransform(scrollYProgress, [0, 1], [30, -20])

  const textRef = useRef(null)
  const { scrollYProgress: textP } = useScroll({ target: textRef, offset: ['start 0.85', 'end 0.45'] })
  const words = about.text.split(' ')

  return (
    <section className="about" id="about" ref={ref}>
      <motion.div className="tool tool--pen" style={{ y: down, rotate: spin }}><PenTool /></motion.div>
      <motion.div className="tool tool--brush" style={{ y: up, rotate: spinB }}><Brush /></motion.div>
      <motion.div className="tool tool--toolbar" style={{ y: up, rotate: spin }}><Toolbar /></motion.div>
      <motion.div className="tool tool--bucket" style={{ y: down, rotate: spinB }}><Bucket /></motion.div>

      <motion.h2
        className="display display--3d about__title"
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(14px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        About me
      </motion.h2>

      <p className="about__text" ref={textRef}>
        {words.map((w, i) => (
          <Word key={i} progress={textP} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
        ))}
      </p>

      <ul className="about__services">
        {services.map((s, i) => (
          <motion.li key={s}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
            {s}
          </motion.li>
        ))}
      </ul>

      <div className="about__stats">
        {about.stats.map((s, i) => (
          <motion.div key={s.label} className="stat"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }}>
            <strong>{s.value === '∞' ? <InfinityGlyph /> : s.value}</strong>
            <span>{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

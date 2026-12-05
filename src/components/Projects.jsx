import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { featured, more, profile } from '../data'

// If an image is missing, show a styled title placeholder instead
const hide = (e) => { e.currentTarget.style.display = 'none' }

function Card({ p, i, total, progress }) {
  // Each card shrinks a little as the ones after it slide over it
  const start = i / total
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.035])
  const dim = useTransform(progress, [start, Math.min(start + 1 / total, 1)], [0, i === total - 1 ? 0 : 0.35])

  return (
    <div className="stack__slot" style={{ top: `calc(12vh + ${i * 22}px)` }}>
      <motion.article className="card" style={{ scale, '--accent': p.color }}>
        <motion.div className="card__dim" style={{ opacity: dim }} />
        <div className="card__info">
          <span className="card__tag">{String(i + 1).padStart(2, '0')} &nbsp;·&nbsp; {p.tag} &nbsp;·&nbsp; {p.year}</span>
          <h3 className="card__title">{p.title}</h3>
          <p className="card__desc">{p.desc}</p>
          <a className="card__link" href={p.url} target="_blank" rel="noreferrer">
            View on Behance <span>↗</span>
          </a>
        </div>
        <a className="card__media" href={p.url} target="_blank" rel="noreferrer" data-title={p.title}>
          <img src={p.image} alt={p.title} loading="lazy" onError={hide} />
        </a>
      </motion.article>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section className="projects" id="work">
      <div className="projects__head">
        <motion.h2 className="display projects__title"
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          Projects
        </motion.h2>
        <p className="projects__intro">A few favourites from Behance: brands, campaigns and visuals made for real clients.</p>
      </div>

      <div className="stack" ref={ref}>
        {featured.map((p, i) => (
          <Card key={p.title} p={p} i={i} total={featured.length} progress={scrollYProgress} />
        ))}
      </div>

      <div className="more">
        <h3 className="more__title">More work</h3>
        <div className="more__grid">
          {more.map((p, i) => (
            <motion.a key={p.title} href={p.url} target="_blank" rel="noreferrer" className="tile"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }} transition={{ delay: (i % 3) * 0.08, duration: 0.7 }}>
              <div className="tile__img" data-title={p.title}>
                <img src={p.image} alt={p.title} loading="lazy" onError={hide} />
              </div>
              <div className="tile__meta">
                <span>{p.title}</span>
                <em>{p.tag}</em>
              </div>
            </motion.a>
          ))}
        </div>
        <a className="pill pill--ghost more__all" href={profile.behance} target="_blank" rel="noreferrer">
          See everything on Behance ↗
        </a>
      </div>
    </section>
  )
}

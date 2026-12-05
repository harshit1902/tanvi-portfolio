import { motion } from 'framer-motion'
import { skills } from '../data'

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <motion.h2 className="display skills__title"
        initial={{ opacity: 0, filter: 'blur(16px)', x: -60 }}
        whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
        Skills
      </motion.h2>

      <ul className="skills__list">
        {skills.map((s, i) => (
          <motion.li key={s.name} className="skill"
            initial={{ opacity: 0, filter: 'blur(14px)', x: -80 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}>
            <span className="skill__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="skill__name">{s.name}</span>
            <span className="skill__note">{s.note}</span>
            <span className="skill__arrow">→</span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

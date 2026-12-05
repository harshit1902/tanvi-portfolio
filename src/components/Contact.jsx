import { motion } from 'framer-motion'
import { useState } from 'react'
import { profile } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // No backend needed: opens the visitor's mail app with everything filled in.
  // Swap this for Formspree / EmailJS / your own API if you prefer.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`New project enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.project}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="contact" id="contact">
      <div className="contact__left">
        <motion.h2 className="display contact__title"
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          Let's get<br />in touch
        </motion.h2>
        <p className="contact__lead">
          Have a brand, a launch or a campaign that needs to look its best? Tell me about it and I'll get back to you.
        </p>
        <div className="contact__pills">
          <a className="pill pill--dark" href={profile.behance} target="_blank" rel="noreferrer">Bē&nbsp; /tanviparnami</a>
          <a className="pill pill--dark" href={`mailto:${profile.email}`}>
            <svg className="pill__icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M3.5 6.5 12 13l8.5-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {profile.email}
          </a>
        </div>
      </div>

      <motion.form className="form" onSubmit={submit}
        initial={{ opacity: 0, y: 60, rotate: 2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
        <label>
          <span>Name</span>
          <input required value={form.name} onChange={set('name')} placeholder="Your name" />
        </label>
        <label>
          <span>Email</span>
          <input required type="email" value={form.email} onChange={set('email')} placeholder="you@studio.com" />
        </label>
        <label>
          <span>Project</span>
          <textarea required rows="4" value={form.project} onChange={set('project')} placeholder="Tell me what you're building…" />
        </label>
        <button type="submit">Send message</button>
      </motion.form>
    </section>
  )
}

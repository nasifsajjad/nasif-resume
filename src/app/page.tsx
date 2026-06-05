'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'

/* ── Animation helpers ── */
const e = [0.22, 1, 0.36, 1] as const
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (d: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: d, ease: e } }),
}
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }

/* ── Data ── */
const NAV = ['About', 'Work', 'Projects', 'Skills', 'Education']

const EXP = [
  { period: 'Feb 2026 — Now', role: 'Creative & Technical Design Lead', place: 'Tetris Fabrication', type: 'Freelance', desc: 'Design CAD drawings of metal doors, car shades, and pergola. Create social media posts and manage the company website.' },
  { period: 'Feb 2026 — Now', role: 'Bug Bounty Participant', place: 'Google Bug Hunters & Meta', type: '', desc: 'Identified and documented logic flaws in ad-delivery systems of major iOS applications; submitted technical vulnerability reports to Google and Meta on ad-bypass mechanisms.' },
  { period: 'Oct 2024 — Nov 2025', role: 'Web Developer & Social Media Manager', place: 'Freelance', type: 'Bahrain', desc: 'Generated $500 in revenue building 2 custom websites and managing social media strategies for 5 local businesses.' },
  { period: 'Sep 2025 — Now', role: 'Founder & President', place: 'Debate Club — BSB', type: '', desc: "Established the school's first student-led debate program; recruited and training 8 members in public speaking and argumentation." },
  { period: 'Feb 2023 — Now', role: 'Head Boy · Counsellor · Prefect', place: 'Student Leadership — BSB', type: '', desc: 'Elected Head Boy; represent the student body, liaise with administration, and coordinate school-wide events. Previously Class Counsellor and Prefect.' },
  { period: 'Aug 2022 — Sep 2024', role: 'Co-Founder & Content Lead', place: 'Easy Learning — YouTube', type: 'Remote', desc: 'Co-founded educational content platform serving SSC & HSC students in Bangladesh; managed production and strategic content planning.' },
]

const PROJ = [
  { name: 'Daleel', url: 'https://daleelbh.com', tag: 'RegTech', desc: 'AI assistant for Bahrain entrepreneurs — RAG with Claude API & Voyage AI embeddings for semantic retrieval across government regulatory documents.', stack: ['Claude', 'RAG', 'Voyage AI'] },
  { name: 'Forge AI', url: '', tag: 'SaaS', desc: 'B2B SaaS tool that autonomously generates optimised business websites and social media designs for SMEs. MVP in progress.', stack: ['AI', 'SaaS', 'Prototyping'] },
  { name: 'Thrift Trip', url: 'https://thrifttrip.vercel.app', tag: 'Travel', desc: 'AI budget travel platform using Google Gemini to compare flights/hotels across 30+ destinations with sub-150ms search across 90+ airports.', stack: ['Gemini', 'REST', 'CI/CD'] },
  { name: 'Motamot', url: 'https://motamotbd.vercel.app', tag: 'Civic', desc: 'Civic engagement platform for Bangladesh with real-time voting, AI Bengali ↔ English translation, and admin moderation dashboard.', stack: ['Translation', 'Real-time', 'SSR'] },
]

const SKILLS = [
  { cat: 'AI & LLM', items: ['Claude API', 'Gemini AI', 'RAG', 'Voyage AI', 'Prompt Eng.', 'Vibe Coding'], pct: 90 },
  { cat: 'Full-Stack', items: ['React 18', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Supabase', 'Tailwind'], pct: 85 },
  { cat: 'Security & DevOps', items: ['RLS', 'AES-256', 'OAuth', 'CI/CD', 'REST Design', 'Caching'], pct: 75 },
  { cat: 'Business', items: ['Product Mgmt', 'B2B SaaS', 'Client Comm.', 'Social Media', 'Public Speaking'], pct: 80 },
  { cat: 'Languages', items: ['English', 'Bangla', 'Hindi', 'Arabic'], pct: 95 },
]

const CERTS = [
  { name: '5-Day AI Agents Intensive', org: 'Google / Kaggle', when: 'Dec 2025' },
  { name: 'CS50: Intro to Computer Science', org: 'Harvard University', when: 'Jul 2024' },
  { name: 'Digital Marketing', org: 'HubSpot Academy', when: 'Jun 2024' },
]

/* ── Nav ── */
function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: e }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-50 hidden md:block"
      >
        <div className="flex items-center" style={{ background: '#252422', borderRadius: 1440, padding: '3px 20px' }}>
          <a href="#" className="font-display" style={{ fontSize: 13, letterSpacing: '0.08em', color: '#e2e0d9', fontWeight: 400, marginRight: 16, textDecoration: 'none' }}>
            NS
          </a>
          <div style={{ width: 1, height: 14, background: 'rgba(226,224,217,0.15)', marginRight: 14 }} />
          {NAV.map(n => (
            <a key={n} href={`#${n.toLowerCase()}`} className="font-mono relative" style={{
              fontSize: 11, letterSpacing: '0.1em', lineHeight: 3, fontWeight: 400,
              color: active === n.toLowerCase() ? '#e2e0d9' : 'rgba(226,224,217,0.3)',
              marginLeft: 5, marginRight: 5, textDecoration: 'none', transition: 'color 0.3s',
            }}>
              {n}
              {active === n.toLowerCase() && (
                <motion.div layoutId="nd" className="absolute left-1/2 -translate-x-1/2" style={{ width: 3, height: 3, borderRadius: '50%', background: '#e2e0d9', bottom: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
              )}
            </a>
          ))}
        </div>
      </motion.header>

      {/* Mobile */}
      <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        onClick={() => setOpen(!open)} className="fixed top-5 right-5 z-50 md:hidden flex items-center justify-center"
        style={{ width: 44, height: 44, background: '#252422', borderRadius: 1440, border: 'none', cursor: 'pointer' }}
      >
        <div className="flex flex-col gap-1">
          <motion.span animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} style={{ width: 14, height: 1.5, background: '#e2e0d9', display: 'block' }} />
          <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} style={{ width: 14, height: 1.5, background: '#e2e0d9', display: 'block' }} />
          <motion.span animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }} style={{ width: 14, height: 1.5, background: '#e2e0d9', display: 'block' }} />
        </div>
      </motion.button>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 md:hidden flex items-center justify-center" style={{ background: 'rgba(37,36,34,0.97)' }}
          onClick={() => setOpen(false)}
        >
          <div className="flex flex-col items-center gap-3">
            {NAV.map((n, i) => (
              <motion.a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, ease: e }}
                className="font-display" style={{ fontSize: 'clamp(28px,7vw,44px)', lineHeight: 1.2, letterSpacing: '-0.03em', fontWeight: 400, textDecoration: 'none', color: active === n.toLowerCase() ? '#e2e0d9' : 'rgba(226,224,217,0.25)' }}
              >{n}</motion.a>
            ))}
          </div>
        </motion.div>
      )}</AnimatePresence>
    </>
  )
}

/* ── Progress ── */
function Progress() {
  const { scrollYProgress } = useScroll()
  return <motion.div className="progress-bar" style={{ scaleX: scrollYProgress }} />
}

/* ── Divider ── */
function Divider() {
  const ref = useRef<HTMLDivElement>(null)
  const vis = useInView(ref, { once: true })
  return (
    <div ref={ref} className="mx-6 md:mx-16 lg:mx-24">
      <motion.div initial={{ scaleX: 0 }} animate={vis ? { scaleX: 1 } : {}} transition={{ duration: 0.8, ease: e }}
        style={{ height: 1, background: 'rgba(37,36,34,0.15)', transformOrigin: 'left' }} />
    </div>
  )
}

/* ── Hero ── */
function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 600], [0, -40])
  const y2 = useTransform(scrollY, [0, 600], [0, -20])

  return (
    <section className="flex flex-col justify-center" style={{ minHeight: '100vh', paddingTop: 100 }}>
      <div className="px-6 md:px-16 lg:px-24">
        <motion.div style={{ y: y1 }}>
          <h1 className="font-display text-press-ink" style={{ fontSize: 'clamp(56px,16vw,280px)', letterSpacing: '-0.05em', lineHeight: 0.95, fontWeight: 400 }}>
            <W text="NASIF" d={0.05} />
          </h1>
        </motion.div>
        <motion.div style={{ y: y2 }}>
          <h1 className="font-display text-press-ink" style={{ fontSize: 'clamp(56px,16vw,280px)', letterSpacing: '-0.05em', lineHeight: 0.95, fontWeight: 400 }}>
            <W text="SAJJAD" d={0.25} />
          </h1>
        </motion.div>

        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.6, ease: e }}
          className="my-5" style={{ height: 1, background: '#252422', transformOrigin: 'left' }} />

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7, ease: e }}>
          <p className="font-body text-press-ink" style={{ fontSize: 16, lineHeight: '1.35', fontWeight: 400, maxWidth: 480 }}>
            Full-Stack AI Developer — Shipped 4 AI products to production. Seeking AI/Business internships 2026.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.85 }}
          className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          <span className="flex items-center gap-2">
            <span className="relative pulse" style={{ width: 5, height: 5, borderRadius: '50%', background: '#252422', display: 'inline-block' }} />
            <span className="font-mono text-press-ink uppercase" style={{ fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, opacity: 0.55 }}>Open to work</span>
          </span>
          <span style={{ width: 1, height: 8, background: 'rgba(37,36,34,0.15)', display: 'inline-block' }} />
          {[
            { l: 'Sitra, Bahrain', h: '' },
            { l: 'Email', h: 'mailto:sajjadbd.nasif@gmail.com' },
            { l: 'LinkedIn', h: 'https://linkedin.com/in/nasif-sajjad' },
            { l: 'GitHub', h: 'https://github.com/nasifsajjad' },
          ].map(x => x.h ? (
            <a key={x.l} href={x.h} target="_blank" rel="noopener noreferrer" className="font-mono text-press-ink uppercase link-u"
              style={{ fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, textDecoration: 'none', opacity: 0.5 }}>{x.l}</a>
          ) : (
            <span key={x.l} className="font-mono text-press-ink uppercase" style={{ fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, opacity: 0.35 }}>{x.l}</span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* Word reveal */
function W({ text, d = 0 }: { text: string; d?: number }) {
  return (
    <span style={{ display: 'inline-block', overflow: 'hidden' }}>
      {text.split('').map((c, i) => (
        <motion.span key={i} style={{ display: 'inline-block' }}
          initial={{ y: '105%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.45, delay: d + i * 0.03, ease: e }}
        >{c}</motion.span>
      ))}
    </span>
  )
}

/* ── About ── */
function About() {
  const ref = useRef<HTMLElement>(null)
  const vis = useInView(ref, { once: true, amount: 0.3 })
  return (
    <section id="about" ref={ref} className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <div className="md:flex md:gap-16 lg:gap-24">
        <div className="md:w-1/3 shrink-0">
          <motion.h2 className="font-display text-press-ink" initial={{ opacity: 0, y: 25 }} animate={vis ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: e }}
            style={{ fontSize: 'clamp(36px,6vw,64px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 400, scrollMarginTop: 100 }}
          >About</motion.h2>
        </div>
        <div className="mt-6 md:mt-0 md:flex-1">
          <motion.p className="font-body text-press-ink" initial={{ opacity: 0, y: 15 }} animate={vis ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: e }}
            style={{ fontSize: 16, lineHeight: 1.5, fontWeight: 400, maxWidth: 560 }}
          >
            17-year-old student builder and entrepreneur. Shipped 4 full-stack AI applications to production using Claude API, Google Gemini, RAG architecture, and Voyage AI embeddings — all on free-tier infrastructure. Leverages AI-assisted vibe coding workflows to design, develop, and deploy at startup speed. Head Boy, Debate Club Founder, and multi-year school leader.
          </motion.p>

          <motion.div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6"
            initial="hidden" animate={vis ? 'visible' : 'hidden'} variants={stagger}
          >
            {[
              { n: '4', l: 'AI Products' },
              { n: '5.00', l: 'GPA' },
              { n: '8', l: 'Debaters' },
              { n: '$500', l: 'Revenue' },
            ].map((s, i) => (
              <motion.div key={s.l} variants={fadeUp} custom={i}
                className="p-4" style={{ border: '1px solid rgba(37,36,34,0.12)' }}
              >
                <div className="font-display text-press-ink" style={{ fontSize: 'clamp(26px,4vw,40px)', lineHeight: 1, letterSpacing: '-0.04em', fontWeight: 400 }}>{s.n}</div>
                <div className="font-mono text-press-ink uppercase mt-1.5" style={{ fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, opacity: 0.4 }}>{s.l}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ── Dark Banner ── */
function Banner() {
  return (
    <section style={{ background: '#252422' }} className="py-14 md:py-20 px-6 md:px-16 lg:px-24">
      <motion.p className="font-display" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6, ease: e }}
        style={{ fontSize: 'clamp(20px,3.5vw,34px)', lineHeight: 1.25, letterSpacing: '-0.03em', fontWeight: 400, color: '#e2e0d9', maxWidth: 640 }}
      >
        I leverage AI-assisted workflows to design, develop, and deploy at startup speed.
      </motion.p>
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2, ease: e }}
        className="mt-5" style={{ height: 1, background: 'rgba(226,224,217,0.1)', transformOrigin: 'left' }} />
      <motion.span className="font-mono uppercase mt-3 inline-block" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.3 }}
        style={{ fontSize: 9, letterSpacing: '0.14em', fontWeight: 400, color: 'rgba(226,224,217,0.25)' }}
      >
        Vibe coding · RAG architecture · Free-tier infrastructure
      </motion.span>
    </section>
  )
}

/* ── Experience ── */
function Experience() {
  const ref = useRef<HTMLElement>(null)
  const vis = useInView(ref, { once: true, amount: 0.1 })
  return (
    <section id="work" ref={ref} className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <div className="md:flex md:gap-16 lg:gap-24">
        <div className="md:w-1/3 shrink-0">
          <motion.h2 className="font-display text-press-ink" initial={{ opacity: 0, y: 25 }} animate={vis ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: e }}
            style={{ fontSize: 'clamp(36px,6vw,64px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 400, scrollMarginTop: 100 }}
          >Work</motion.h2>
        </div>
        <div className="mt-6 md:mt-0 md:flex-1">
          <motion.div initial="hidden" animate={vis ? 'visible' : 'hidden'} variants={stagger} className="flex flex-col">
            {EXP.map((x, i) => (
              <motion.div key={i} variants={fadeUp} className="py-5 group" style={{ borderBottom: i < EXP.length - 1 ? '1px solid rgba(37,36,34,0.1)' : 'none' }}>
                <div className="flex flex-col md:flex-row md:items-start gap-1 md:gap-0">
                  <div className="md:w-44 shrink-0">
                    <span className="font-mono text-press-ink uppercase" style={{ fontSize: 10, letterSpacing: '0.1em', fontWeight: 400, opacity: 0.35 }}>{x.period}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-press-ink group-hover:translate-x-1 transition-transform duration-300"
                      style={{ fontSize: 15, lineHeight: 1.3, fontWeight: 400, letterSpacing: '0.1px' }}>
                      {x.role}
                    </h3>
                    <span className="font-mono text-press-ink uppercase" style={{ fontSize: 9, letterSpacing: '0.1em', fontWeight: 400, opacity: 0.35 }}>
                      {x.place}{x.type ? ` · ${x.type}` : ''}
                    </span>
                    <p className="font-body text-press-ink mt-2" style={{ fontSize: 14, lineHeight: 1.45, fontWeight: 400, opacity: 0.75 }}>{x.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ── Projects ── */
function Projects() {
  const ref = useRef<HTMLElement>(null)
  const vis = useInView(ref, { once: true, amount: 0.1 })
  return (
    <section id="projects" ref={ref} className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <motion.h2 className="font-display text-press-ink" initial={{ opacity: 0, y: 25 }} animate={vis ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: e }}
        style={{ fontSize: 'clamp(36px,6vw,64px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 400, scrollMarginTop: 100 }}
      >Projects</motion.h2>

      <motion.div initial="hidden" animate={vis ? 'visible' : 'hidden'} variants={stagger}
        className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {PROJ.map((p, i) => (
          <motion.div key={i} variants={fadeUp}
            className="group p-6 md:p-8 relative overflow-hidden" style={{ border: '1px solid rgba(37,36,34,0.12)' }}
          >
            {/* Tag pill */}
            <span className="font-mono text-press-ink uppercase" style={{
              fontSize: 9, letterSpacing: '0.1em', fontWeight: 400, opacity: 0.4,
              border: '1px solid rgba(37,36,34,0.15)', borderRadius: 1440, padding: '2px 10px', display: 'inline-block',
            }}>{p.tag}</span>

            <h3 className="font-display text-press-ink mt-4" style={{ fontSize: 'clamp(22px,3vw,30px)', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 400 }}>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>{p.name}</a>
              ) : p.name}
              {p.url && <span className="inline-block ml-2" style={{ fontSize: 14, opacity: 0.3, transition: 'transform 0.3s', transform: 'translateX(0)' }}>→</span>}
            </h3>

            <p className="font-body text-press-ink mt-3" style={{ fontSize: 14, lineHeight: 1.5, fontWeight: 400, opacity: 0.7 }}>{p.desc}</p>

            <div className="flex flex-wrap gap-2 mt-4">
              {p.stack.map(s => (
                <span key={s} className="font-mono text-press-ink uppercase" style={{ fontSize: 9, letterSpacing: '0.08em', fontWeight: 400, opacity: 0.35 }}>{s}</span>
              ))}
            </div>

            {/* Hover line at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-press-ink origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" style={{ transformOrigin: 'left' }} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* ── Skills ── */
function Skills() {
  const ref = useRef<HTMLElement>(null)
  const vis = useInView(ref, { once: true, amount: 0.2 })
  return (
    <section id="skills" ref={ref} className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <div className="md:flex md:gap-16 lg:gap-24">
        <div className="md:w-1/3 shrink-0">
          <motion.h2 className="font-display text-press-ink" initial={{ opacity: 0, y: 25 }} animate={vis ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: e }}
            style={{ fontSize: 'clamp(36px,6vw,64px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 400, scrollMarginTop: 100 }}
          >Skills</motion.h2>
        </div>
        <div className="mt-6 md:mt-0 md:flex-1">
          <motion.div initial="hidden" animate={vis ? 'visible' : 'hidden'} variants={stagger} className="flex flex-col gap-5">
            {SKILLS.map((s, i) => (
              <motion.div key={s.cat} variants={fadeUp} custom={i}>
                <div className="flex items-center justify-between">
                  <span className="font-display text-press-ink" style={{ fontSize: 14, fontWeight: 400, letterSpacing: '0.1px' }}>{s.cat}</span>
                  <span className="font-mono text-press-ink" style={{ fontSize: 9, letterSpacing: '0.1em', fontWeight: 400, opacity: 0.3 }}>{s.pct}%</span>
                </div>
                {/* Bar */}
                <div className="mt-2" style={{ height: 2, background: 'rgba(37,36,34,0.08)', borderRadius: 1, overflow: 'hidden' }}>
                  <motion.div className="skill-fill" initial={{ scaleX: 0 }} animate={vis ? { scaleX: s.pct / 100 } : {}}
                    transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: e }}
                    style={{ height: '100%', background: '#252422', borderRadius: 1, opacity: 0.35 }}
                  />
                </div>
                <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1">
                  {s.items.map(t => (
                    <span key={t} className="font-mono text-press-ink" style={{ fontSize: 11, fontWeight: 400, opacity: 0.55 }}>{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ── Education ── */
function Education() {
  const ref = useRef<HTMLElement>(null)
  const vis = useInView(ref, { once: true, amount: 0.3 })
  return (
    <section id="education" ref={ref} className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <div className="md:flex md:gap-16 lg:gap-24">
        <div className="md:w-1/3 shrink-0">
          <motion.h2 className="font-display text-press-ink" initial={{ opacity: 0, y: 25 }} animate={vis ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: e }}
            style={{ fontSize: 'clamp(36px,6vw,64px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 400, scrollMarginTop: 100 }}
          >Education</motion.h2>
        </div>
        <div className="mt-6 md:mt-0 md:flex-1">
          <motion.div initial="hidden" animate={vis ? 'visible' : 'hidden'} variants={stagger}>
            <motion.div variants={fadeUp}>
              <h3 className="font-display text-press-ink" style={{ fontSize: 18, lineHeight: 1.2, letterSpacing: '-0.02em', fontWeight: 400 }}>
                Bangladesh School Bahrain
              </h3>
              <p className="font-body text-press-ink mt-1.5" style={{ fontSize: 14, lineHeight: 1.4, fontWeight: 400, opacity: 0.7 }}>
                Higher Secondary Certificate (HSC) — Science · Projected GPA: 5.00 · SSC GPA: 5.00
              </p>
              <span className="font-mono text-press-ink uppercase mt-1 inline-block" style={{ fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, opacity: 0.3 }}>
                2025 — 2027
              </span>
            </motion.div>

            <motion.div variants={fadeUp} className="my-6" style={{ height: 1, background: 'rgba(37,36,34,0.1)' }} />

            <motion.div variants={fadeUp}>
              <span className="font-mono text-press-ink uppercase" style={{ fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, opacity: 0.35 }}>Certifications</span>
              <div className="mt-3 flex flex-col gap-3">
                {CERTS.map((c, i) => (
                  <div key={i} className="flex flex-col md:flex-row md:items-center gap-0.5 md:gap-0">
                    <div className="md:w-28 shrink-0">
                      <span className="font-mono text-press-ink uppercase" style={{ fontSize: 9, letterSpacing: '0.1em', fontWeight: 400, opacity: 0.3 }}>{c.when}</span>
                    </div>
                    <div className="flex-1">
                      <span className="font-body text-press-ink" style={{ fontSize: 14, lineHeight: 1.4, fontWeight: 400 }}>{c.name}</span>
                      <span className="font-mono text-press-ink uppercase ml-2" style={{ fontSize: 9, fontWeight: 400, opacity: 0.3 }}>{c.org}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ── Footer ── */
function Footer() {
  const ref = useRef<HTMLElement>(null)
  const vis = useInView(ref, { once: true })
  return (
    <footer ref={ref} style={{ background: '#252422' }} className="px-6 md:px-16 lg:px-24 py-12 md:py-16">
      <motion.div initial="hidden" animate={vis ? 'visible' : 'hidden'} variants={stagger}>
        <motion.span variants={fadeUp} className="font-display block" style={{ fontSize: 'clamp(28px,5vw,48px)', lineHeight: 1.1, letterSpacing: '-0.04em', fontWeight: 400, color: '#e2e0d9' }}>
          Let&apos;s build<br />something great.
        </motion.span>
        <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {[
            { l: 'sajjadbd.nasif@gmail.com', h: 'mailto:sajjadbd.nasif@gmail.com' },
            { l: 'LinkedIn', h: 'https://linkedin.com/in/nasif-sajjad' },
            { l: 'GitHub', h: 'https://github.com/nasifsajjad' },
          ].map(x => (
            <a key={x.l} href={x.h} target={x.h.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer"
              className="font-mono uppercase link-u" style={{ fontSize: 11, letterSpacing: '0.08em', fontWeight: 400, color: 'rgba(226,224,217,0.6)', textDecoration: 'none' }}
            >{x.l}</a>
          ))}
        </motion.div>
        <motion.div variants={fadeUp} className="mt-8 flex items-center justify-between">
          <span className="font-mono uppercase" style={{ fontSize: 8, letterSpacing: '0.12em', fontWeight: 400, color: 'rgba(226,224,217,0.2)' }}>© 2026 Nasif Sajjad</span>
          <span className="font-mono uppercase" style={{ fontSize: 8, letterSpacing: '0.12em', fontWeight: 400, color: 'rgba(226,224,217,0.2)' }}>Sitra, Bahrain</span>
        </motion.div>
      </motion.div>
    </footer>
  )
}

/* ── Page ── */
export default function Home() {
  const [active, setActive] = useState('about')

  const onScroll = useCallback(() => {
    const s = NAV.map(n => n.toLowerCase())
    const y = window.scrollY + 200
    for (let i = s.length - 1; i >= 0; i--) {
      const el = document.getElementById(s[i])
      if (el && el.offsetTop <= y) { setActive(s[i]); break }
    }
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [onScroll])

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#e2e0d9' }}>
      <div className="grain" />
      <Progress />
      <Nav active={active} />
      <main className="flex-1">
        <Hero />
        <Divider />
        <About />
        <Banner />
        <Experience />
        <Divider />
        <Projects />
        <Divider />
        <Skills />
        <Divider />
        <Education />
      </main>
      <Footer />
    </div>
  )
}

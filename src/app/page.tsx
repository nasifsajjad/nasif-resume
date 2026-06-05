'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

/* ─────────────────────── Animations ─────────────────────── */

const ease = [0.77, 0, 0.175, 1] as const
const easeSpring = { type: 'spring', stiffness: 300, damping: 30 } as const

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

/* ─────────────────────── Data ─────────────────────── */

const NAV_ITEMS = ['About', 'Experience', 'Projects', 'Skills', 'Education']

interface ExperienceItem { period: string; title: string; org: string; location?: string; bullets: string[] }
const EXPERIENCE: ExperienceItem[] = [
  { period: 'Feb 2026 — Present', title: 'Creative & Technical Design Lead', org: 'Tetris Fabrication', location: 'Freelance', bullets: ['Design CAD drawings of metal doors, car shades and pergola', 'Create social media posts and manage the company website'] },
  { period: 'Feb 2026 — Present', title: 'Bug Bounty Participant', org: 'Google Bug Hunters & Meta', bullets: ['Identified and documented logic flaws in ad-delivery systems of major iOS applications; submitted technical vulnerability reports to Google and Meta on ad-bypass mechanisms in pre/mid-roll and Reels video advertisements.'] },
  { period: 'Oct 2024 — Nov 2025', title: 'Web Developer & Social Media Manager', org: 'Freelance', location: 'Bahrain', bullets: ['Generated $500 in revenue building 2 custom websites and managing social media strategies for 5 local businesses, handling the full client lifecycle from requirements to deployment.'] },
  { period: 'Sep 2025 — Present', title: 'Founder & President', org: 'Debate Club — Bangladesh School Bahrain', bullets: ["Established the school's first student-led debate program; recruited and started training 8 members in public speaking, critical thinking, and argumentation on current affairs and policy issues."] },
  { period: 'Feb 2023 — Present', title: 'Head Boy · Class Counsellor · Class Prefect', org: 'Student Leadership — Bangladesh School Bahrain', bullets: ['Elected Head Boy; represent the student body, liaise with administration, and coordinate school-wide events.', 'Previously served as Class Counsellor (Grade 11) and Class Prefect (Grades 9–10), supporting peers and maintaining a positive learning environment.'] },
  { period: 'Aug 2022 — Sep 2024', title: 'Co-Founder & Content Lead', org: 'Easy Learning with Sadman Sir — YouTube', location: 'Remote', bullets: ['Co-founded educational content platform serving SSC & HSC students in Bangladesh; managed video production, editing, and strategic content planning for science subjects.'] },
]

interface ProjectItem { name: string; url?: string; description: string; tags: string[]; num: string }
const PROJECTS: ProjectItem[] = [
  { name: 'Daleel', url: 'https://daleelbh.com', description: 'AI RegTech assistant for Bahrain entrepreneurs — RAG system using Claude API and Voyage AI embeddings for semantic retrieval across government regulatory documents with cited answers.', tags: ['Claude API', 'RAG', 'Voyage AI', 'RegTech'], num: '01' },
  { name: 'Forge AI', description: 'B2B SaaS tool that autonomously generates optimised business websites and social media post designs for SMEs — built with AI-assisted rapid prototyping. MVP in Progress.', tags: ['B2B SaaS', 'AI', 'Rapid Prototyping'], num: '02' },
  { name: 'Thrift Trip', url: 'https://thrifttrip.vercel.app', description: 'AI budget travel platform using Google Gemini to compare flights/hotels across 30+ destinations; offline autocomplete across 90+ airports with sub-150ms search; stateless REST API with 6-hour server-side caching; CI/CD via GitHub Actions.', tags: ['Gemini AI', 'REST API', 'CI/CD', 'Caching'], num: '03' },
  { name: 'Motamot', url: 'https://motamotbd.vercel.app', description: 'Civic engagement platform for Bangladesh with real-time voting, AI-powered Bengali ↔ English translation, profanity filtering, admin moderation dashboard, and SSR.', tags: ['AI Translation', 'Real-time', 'SSR', 'Moderation'], num: '04' },
]

interface SkillCategory { label: string; items: string[] }
const SKILLS: SkillCategory[] = [
  { label: 'AI & LLM', items: ['Claude / Anthropic API', 'Google Gemini AI', 'RAG Architecture', 'Voyage AI Embeddings', 'Prompt Engineering', 'Vibe Coding'] },
  { label: 'Full-Stack', items: ['React 18', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'Python', 'PostgreSQL', 'Supabase', 'Tailwind CSS', 'Vercel', 'Framer Motion'] },
  { label: 'Security & DevOps', items: ['Row Level Security (RLS)', 'AES-256 Encryption', 'Google OAuth', 'CI/CD (GitHub Actions)', 'REST API Design', 'Server-Side Caching'] },
  { label: 'Business', items: ['Product Management', 'B2B SaaS', 'Client Communication', 'Social Media Strategy', 'Public Speaking'] },
  { label: 'Languages', items: ['English (Fluent)', 'Bangla (Native)', 'Hindi (Conversational)', 'Arabic (Basic)'] },
]

const ALL_SKILLS_FLAT = SKILLS.flatMap(c => c.items)

const CERTIFICATIONS = [
  { name: '5-Day AI Agents Intensive', issuer: 'Google / Kaggle', date: 'Dec 2025' },
  { name: 'CS50: Introduction to Computer Science', issuer: 'Harvard University', date: 'Jul 2024' },
  { name: 'Digital Marketing', issuer: 'HubSpot Academy', date: 'Jun 2024' },
]

/* ─────────────────────── Hooks ─────────────────────── */

function useSectionInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, amount: threshold })
  return { ref, isInView }
}

/* ─────────────────────── Page Curtain ─────────────────────── */

function PageCurtain({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2200)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div className="page-curtain flex items-center justify-center" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease }}
      >
        <motion.span
          className="font-eg-metaphor"
          style={{ fontSize: 'clamp(48px, 10vw, 120px)', color: '#e2e0d9', letterSpacing: '-0.05em', lineHeight: 0.9, fontWeight: 400 }}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          NS
        </motion.span>
      </motion.div>
    </motion.div>
  )
}

/* ─────────────────────── Scroll Progress ─────────────────────── */

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])
  return <motion.div className="scroll-progress" style={{ scaleX }} />
}

/* ─────────────────────── Pill Nav ─────────────────────── */

function PillNav({ activeSection, visible }: { activeSection: string; visible: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <ScrollProgress />

      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={visible ? { y: 0, opacity: 1 } : { y: -60, opacity: 0 }}
        transition={{ duration: 0.8, ease }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-50 hidden md:block"
      >
        <div style={{ background: '#252422', borderRadius: '1440px', padding: '3px 18px' }}>
          <div className="flex items-center">
            <span className="font-s85" style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '3.0', fontWeight: 400, color: '#e2e0d9', marginRight: '14px' }}>
              NS
            </span>
            <div style={{ width: '1px', height: '14px', background: 'rgba(226,224,217,0.2)', marginRight: '14px' }} />
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-s85 relative"
                style={{
                  fontSize: '12px', letterSpacing: '0.1em', lineHeight: '3.0', fontWeight: 400,
                  color: activeSection === item.toLowerCase() ? '#e2e0d9' : 'rgba(226,224,217,0.35)',
                  marginLeft: '6px', marginRight: '6px', textDecoration: 'none',
                  transition: 'color 0.3s',
                }}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <motion.div layoutId="nav-dot" className="absolute -bottom-0 left-1/2 -translate-x-1/2" style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#e2e0d9' }} transition={easeSpring} />
                )}
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Mobile */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : { opacity: 0 }}
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-5 right-5 z-50 md:hidden flex items-center justify-center"
        style={{ width: '48px', height: '48px', background: '#252422', borderRadius: '1440px', border: 'none', cursor: 'pointer' }}
        aria-label="Toggle menu"
      >
        <div className="flex flex-col gap-1.5 items-center justify-center">
          <motion.span animate={mobileOpen ? { rotate: 45, y: 4.5 } : { rotate: 0, y: 0 }} style={{ width: '16px', height: '1.5px', background: '#e2e0d9', display: 'block' }} />
          <motion.span animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }} style={{ width: '16px', height: '1.5px', background: '#e2e0d9', display: 'block' }} />
          <motion.span animate={mobileOpen ? { rotate: -45, y: -4.5 } : { rotate: 0, y: 0 }} style={{ width: '16px', height: '1.5px', background: '#e2e0d9', display: 'block' }} />
        </div>
      </motion.button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-40 md:hidden flex items-center justify-center" style={{ background: 'rgba(37,36,34,0.97)' }} onClick={() => setMobileOpen(false)}>
            <motion.nav initial="hidden" animate="visible" exit="hidden" variants={staggerContainer} className="flex flex-col items-center gap-2" onClick={(e) => e.stopPropagation()}>
              {NAV_ITEMS.map((item) => (
                <motion.a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileOpen(false)} variants={fadeUp} className="font-eg-metaphor" style={{ fontSize: 'clamp(32px, 8vw, 48px)', lineHeight: 1.2, letterSpacing: '-0.03em', fontWeight: 400, textDecoration: 'none', color: activeSection === item.toLowerCase() ? '#e2e0d9' : 'rgba(226,224,217,0.3)' }}>
                  {item}
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ─────────────────────── Letter-by-Letter Animated Heading ─────────────────────── */

function AnimatedLetters({ text, delay = 0, className, style }: { text: string; delay?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <span className={className} style={{ ...style, display: 'inline-block', overflow: 'hidden' }}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block' }}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.6, delay: delay + i * 0.04, ease }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

/* ─────────────────────── Hero Section ─────────────────────── */

function DisplayWordmark({ visible }: { visible: boolean }) {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 700], [0, -100])
  const y2 = useTransform(scrollY, [0, 700], [0, -50])
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0])
  const portraitScale = useTransform(scrollY, [0, 500], [1, 0.85])

  return (
    <section className="relative overflow-hidden flex flex-col justify-center" style={{ minHeight: '100vh' }}>
      <motion.div className="relative px-6 md:px-16 lg:px-24" style={{ opacity: heroOpacity }}>
        {/* NASIF */}
        <motion.div style={{ y: y1 }}>
          <h1 className="font-eg-metaphor text-press-ink" style={{ fontSize: 'clamp(70px, 24vw, 399px)', letterSpacing: '-0.055em', lineHeight: 0.97, fontWeight: 400 }}>
            <AnimatedLetters text="NASIF" delay={0.3} />
          </h1>
        </motion.div>

        {/* SAJJAD */}
        <motion.div style={{ y: y2 }} className="relative">
          <h1 className="font-eg-metaphor text-press-ink" style={{ fontSize: 'clamp(70px, 24vw, 399px)', letterSpacing: '-0.055em', lineHeight: 0.97, fontWeight: 400 }}>
            <AnimatedLetters text="SAJJAD" delay={0.55} />
          </h1>

          {/* Circular portrait overlapping the wordmark */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={visible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 1, delay: 1.4, ease }}
            style={{ y: portraitScale }}
            className="circular-portrait absolute right-4 md:right-16 lg:right-24 -bottom-8 md:-bottom-12"
          >
            <div style={{ width: 'clamp(100px, 14vw, 200px)', height: 'clamp(100px, 14vw, 200px)', borderRadius: '50%', overflow: 'hidden' }}>
              <Image src="/portrait.png" alt="Nasif Sajjad" width={200} height={200} style={{ width: '100%', height: '100%', objectFit: 'cover' }} priority />
            </div>
          </motion.div>
        </motion.div>

        {/* Animated hairline */}
        <motion.div initial={{ scaleX: 0 }} animate={visible ? { scaleX: 1 } : { scaleX: 0 }} transition={{ duration: 1.2, delay: 1.1, ease }} className="my-8 md:my-10" style={{ height: '1px', background: '#252422', transformOrigin: 'left' }} />

        {/* Subtitle + availability */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 max-w-3xl">
          <motion.p className="font-times text-press-ink flex-1" initial={{ opacity: 0, y: 20 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 1.3, ease }} style={{ fontSize: '18px', lineHeight: '1.4', fontWeight: 400 }}>
            Full-Stack AI Developer · Shipped 4 AI Products to Production · Seeking AI/Business Internships 2026
          </motion.p>

          {/* Availability badge */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={visible ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, delay: 1.6, ease }} className="shrink-0 flex items-center gap-2.5 self-start">
            <span className="relative pulse-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#252422', display: 'inline-block' }} />
            <span className="font-s85 text-press-ink uppercase" style={{ fontSize: '10px', letterSpacing: '0.14em', fontWeight: 400, opacity: 0.6 }}>
              Available for 2026 internships
            </span>
          </motion.div>
        </div>

        {/* Contact links */}
        <motion.div className="mt-6 flex flex-wrap gap-x-6 gap-y-2" initial={{ opacity: 0 }} animate={visible ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 1.5 }}>
          {[
            { label: 'Sitra, Bahrain', href: undefined },
            { label: '+973 66388203', href: undefined },
            { label: 'Email', href: 'mailto:sajjadbd.nasif@gmail.com' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/nasif-sajjad' },
            { label: 'GitHub', href: 'https://github.com/nasifsajjad' },
          ].map((item) => (
            item.href ? (
              <a key={item.label} href={item.href} target={item.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" className="font-s85 text-press-ink uppercase link-underline" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 400, textDecoration: 'none', opacity: 0.7 }}>
                {item.label}
              </a>
            ) : (
              <span key={item.label} className="font-s85 text-press-ink uppercase" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.45 }}>
                {item.label}
              </span>
            )
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3" initial={{ opacity: 0 }} animate={visible ? { opacity: 0.35 } : {}} transition={{ delay: 2.5, duration: 0.8 }}>
        <span className="font-s85 text-press-ink uppercase" style={{ fontSize: '9px', letterSpacing: '0.2em' }}>Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }} style={{ width: '1px', height: '24px', background: '#252422' }} />
      </motion.div>
    </section>
  )
}

/* ─────────────────────── Hairline ─────────────────────── */

function Hairline() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="mx-6 md:mx-16 lg:mx-24">
      <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ duration: 1, ease }} style={{ height: '1px', background: 'rgba(37,36,34,0.25)', transformOrigin: 'left' }} />
    </div>
  )
}

/* ─────────────────────── Dark Interstitial ─────────────────────── */

function DarkInterstitial({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  return (
    <motion.section
      ref={ref}
      className="dark-interstitial py-20 md:py-28 px-6 md:px-16 lg:px-24"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8, ease }}
    >
      {children}
    </motion.section>
  )
}

/* ─────────────────────── Section Heading ─────────────────────── */

function SectionHeading({ children, id, dark = false }: { children: React.ReactNode; id: string; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  return (
    <div ref={ref}>
      <motion.h2
        id={id}
        className="font-eg-metaphor"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease }}
        style={{
          fontSize: 'clamp(44px, 8vw, 80px)',
          lineHeight: 1.05,
          letterSpacing: '-0.045em',
          fontWeight: 400,
          scrollMarginTop: '100px',
          color: dark ? '#e2e0d9' : '#252422',
        }}
      >
        {children}
      </motion.h2>
    </div>
  )
}

/* ─────────────────────── About Section ─────────────────────── */

function AboutSection() {
  const { ref, isInView } = useSectionInView(0.2)
  return (
    <section id="about" ref={ref} className="px-6 md:px-16 lg:px-24 py-20 md:py-32">
      <SectionHeading id="about">About</SectionHeading>
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="mt-10 md:mt-14 max-w-2xl">
        <motion.p variants={fadeUp} className="font-times text-press-ink" style={{ fontSize: '18px', lineHeight: '1.5', fontWeight: 400 }}>
          17-year-old student builder and entrepreneur with great academic record. Shipped 4 full-stack AI applications to production using Claude API, Google Gemini, RAG architecture, and Voyage AI embeddings — all on free-tier infrastructure. Leverages AI-assisted (vibe coding) workflows to design, develop, and deploy at startup speed. Head Boy, Debate Club Founder, and multi-year school leader. Seeking an internship in AI product development, product management, or business strategy.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '4', label: 'AI Products Shipped' },
            { number: '5.00', label: 'GPA (SSC)' },
            { number: '8', label: 'Debate Members' },
            { number: '$500', label: 'Freelance Revenue' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-eg-metaphor text-press-ink" style={{ fontSize: 'clamp(32px, 5vw, 52px)', lineHeight: 1, letterSpacing: '-0.05em', fontWeight: 400 }}>
                {stat.number}
              </div>
              <div className="font-s85 text-press-ink uppercase mt-2" style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.4 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─────────────────────── Experience Section ─────────────────────── */

function ExperienceSection() {
  const { ref, isInView } = useSectionInView(0.1)
  return (
    <section id="experience" ref={ref} className="px-6 md:px-16 lg:px-24 py-20 md:py-32">
      <SectionHeading id="experience">Experience</SectionHeading>
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="mt-10 md:mt-14 relative">
        {/* Timeline vertical line */}
        <div className="timeline-line hidden md:block" />

        {EXPERIENCE.map((exp, i) => (
          <motion.div key={i} variants={fadeUp} className="relative py-8 md:py-9 group">
            {/* Ghost number */}
            <span className="exp-number">{String(i + 1).padStart(2, '0')}</span>

            <div className="flex flex-col md:flex-row md:items-start gap-1 md:gap-0">
              {/* Timeline dot + period */}
              <div className="md:w-56 shrink-0 relative">
                {/* Dot on timeline */}
                <div className="hidden md:block absolute left-[104px] top-2" style={{ width: '7px', height: '7px', borderRadius: '50%', border: '1.5px solid #252422', background: '#e2e0d9', zIndex: 1 }} />
                <span className="font-s85 text-press-ink uppercase md:pl-[128px]" style={{ fontSize: '11px', letterSpacing: '0.12em', lineHeight: '1.5', fontWeight: 400, opacity: 0.4 }}>
                  {exp.period}
                </span>
              </div>
              {/* Content */}
              <div className="flex-1 max-w-2xl md:pl-0">
                <h3 className="font-eg-metaphor text-press-ink magnetic-hover" style={{ fontSize: '17px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.15px' }}>
                  {exp.title}
                </h3>
                <p className="font-s85 text-press-ink uppercase mt-1.5" style={{ fontSize: '11px', letterSpacing: '0.12em', lineHeight: '1.5', fontWeight: 400, opacity: 0.45 }}>
                  {exp.org}{exp.location ? ` · ${exp.location}` : ''}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  {exp.bullets.map((bullet, j) => (
                    <p key={j} className="font-times text-press-ink" style={{ fontSize: '16px', lineHeight: '1.4', fontWeight: 400 }}>{bullet}</p>
                  ))}
                </div>
              </div>
            </div>

            {i < EXPERIENCE.length - 1 && (
              <div className="mt-2" style={{ height: '1px', background: 'rgba(37,36,34,0.1)' }} />
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* ─────────────────────── Projects Section ─────────────────────── */

function ProjectsSection() {
  const { ref, isInView } = useSectionInView(0.1)
  return (
    <section id="projects" ref={ref} className="px-6 md:px-16 lg:px-24 py-20 md:py-32">
      <SectionHeading id="projects">Projects</SectionHeading>
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="mt-10 md:mt-14 flex flex-col">
        {PROJECTS.map((project, i) => (
          <motion.div key={i} variants={fadeUp} className="project-card group py-8 md:py-10">
            <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-10 max-w-3xl">
              {/* Number */}
              <div className="md:w-12 shrink-0 flex flex-col items-start">
                <span className="font-eg-metaphor text-press-ink" style={{ fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1, letterSpacing: '-0.04em', fontWeight: 400, opacity: 0.12 }}>
                  {project.num}
                </span>
              </div>
              {/* Content */}
              <div className="flex-1">
                <div className="flex items-baseline gap-4">
                  <h3 className="font-eg-metaphor text-press-ink group-hover:translate-x-2 transition-transform duration-500" style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 400 }}>
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>{project.name}</a>
                    ) : project.name}
                  </h3>
                  {project.url && (
                    <motion.span className="font-s85" style={{ fontSize: '14px', fontWeight: 400, opacity: 0.25 }} animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
                      →
                    </motion.span>
                  )}
                </div>
                <div className="mt-2 project-card-line" style={{ height: '1px', background: '#252422' }} />
                <p className="font-times text-press-ink mt-4" style={{ fontSize: '16px', lineHeight: '1.4', fontWeight: 400 }}>{project.description}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-s85 text-press-ink uppercase" style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.35 }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
            {i < PROJECTS.length - 1 && <div className="mt-2" style={{ height: '1px', background: 'rgba(37,36,34,0.1)' }} />}
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* ─────────────────────── Skills Section ─────────────────────── */

function SkillsSection() {
  const { ref, isInView } = useSectionInView(0.2)
  return (
    <section id="skills" ref={ref} className="py-20 md:py-32 overflow-hidden">
      <div className="px-6 md:px-16 lg:px-24">
        <SectionHeading id="skills">Skills</SectionHeading>
      </div>

      {/* Scrolling marquee */}
      <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="mt-12 md:mt-16 overflow-hidden">
        <div className="marquee-track">
          {[...ALL_SKILLS_FLAT, ...ALL_SKILLS_FLAT].map((skill, i) => (
            <span key={i} className="font-eg-metaphor whitespace-nowrap" style={{ fontSize: 'clamp(22px, 4vw, 42px)', lineHeight: 1.3, letterSpacing: '-0.03em', fontWeight: 400, opacity: 0.08, marginRight: '40px' }}>
              {skill}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Skill grid */}
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="mt-14 md:mt-20 px-6 md:px-16 lg:px-24 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
        {SKILLS.map((cat) => (
          <motion.div key={cat.label} variants={fadeUp}>
            <h3 className="font-eg-metaphor text-press-ink" style={{ fontSize: '17px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.15px' }}>{cat.label}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <span key={item} className="font-s85 text-press-ink uppercase px-3 py-1.5" style={{ fontSize: '10px', letterSpacing: '0.1em', fontWeight: 400, borderRadius: '1440px', border: '1px solid rgba(37,36,34,0.18)' }}>
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* ─────────────────────── Education Section ─────────────────────── */

function EducationSection() {
  const { ref, isInView } = useSectionInView(0.2)
  return (
    <section id="education" ref={ref} className="px-6 md:px-16 lg:px-24 py-20 md:py-32">
      <SectionHeading id="education">Education</SectionHeading>
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="mt-10 md:mt-14">
        <motion.div variants={fadeUp} className="max-w-2xl">
          <h3 className="font-eg-metaphor text-press-ink" style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 400 }}>Bangladesh School Bahrain</h3>
          <p className="font-times text-press-ink mt-3" style={{ fontSize: '16px', lineHeight: '1.4', fontWeight: 400 }}>Higher Secondary Certificate (HSC) — Science · Projected GPA: 5.00 · SSC GPA: 5.00</p>
          <span className="font-s85 text-press-ink uppercase mt-2 inline-block" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.4 }}>2025 — 2027</span>
        </motion.div>

        <motion.div variants={fadeUp} className="my-10" style={{ height: '1px', background: 'rgba(37,36,34,0.2)' }} />

        <motion.div variants={fadeUp}>
          <h3 className="font-eg-metaphor text-press-ink" style={{ fontSize: '17px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.15px' }}>Certifications</h3>
          <div className="mt-6 flex flex-col gap-6 max-w-2xl">
            {CERTIFICATIONS.map((cert, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center gap-1 md:gap-0">
                <div className="md:w-36 shrink-0">
                  <span className="font-s85 text-press-ink uppercase" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.4 }}>{cert.date}</span>
                </div>
                <div className="flex-1">
                  <p className="font-times text-press-ink" style={{ fontSize: '16px', lineHeight: '1.4', fontWeight: 400 }}>{cert.name}</p>
                  <span className="font-s85 text-press-ink uppercase" style={{ fontSize: '10px', letterSpacing: '0.1em', fontWeight: 400, opacity: 0.4 }}>{cert.issuer}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─────────────────────── Footer ─────────────────────── */

function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  return (
    <footer ref={ref} className="px-6 md:px-16 lg:px-24 pt-4 pb-10">
      <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ duration: 1, ease }} style={{ height: '1px', background: '#252422', transformOrigin: 'left' }} />
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="mt-12 md:mt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div className="flex flex-col gap-5">
          <motion.span variants={fadeUp} className="font-eg-metaphor text-press-ink" style={{ fontSize: 'clamp(32px, 6vw, 56px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 400 }}>
            Let&apos;s build<br />something great.
          </motion.span>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-x-8 gap-y-3 mt-2">
            {[
              { label: 'Email', href: 'mailto:sajjadbd.nasif@gmail.com' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/nasif-sajjad' },
              { label: 'GitHub', href: 'https://github.com/nasifsajjad' },
            ].map((link) => (
              <a key={link.label} href={link.href} target={link.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" className="font-s85 text-press-ink uppercase link-underline" style={{ fontSize: '12px', letterSpacing: '0.1em', fontWeight: 400, textDecoration: 'none' }}>
                {link.label}
              </a>
            ))}
          </motion.div>
        </div>
        <motion.span variants={fadeUp} className="font-s85 text-press-ink uppercase" style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.25 }}>© 2026 Nasif Sajjad</motion.span>
      </motion.div>
    </footer>
  )
}

/* ─────────────────────── Main Page ─────────────────────── */

export default function Home() {
  const [activeSection, setActiveSection] = useState('about')
  const [curtainVisible, setCurtainVisible] = useState(true)
  const [navVisible, setNavVisible] = useState(false)

  const handleScroll = useCallback(() => {
    const sections = NAV_ITEMS.map((item) => item.toLowerCase())
    const scrollY = window.scrollY + 200
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i])
      if (el && el.offsetTop <= scrollY) {
        setActiveSection(sections[i])
        break
      }
    }
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const handleCurtainComplete = useCallback(() => {
    setCurtainVisible(false)
    setTimeout(() => setNavVisible(true), 300)
  }, [])

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#e2e0d9' }}>
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Page curtain */}
      <AnimatePresence>
        {curtainVisible && <PageCurtain onComplete={handleCurtainComplete} />}
      </AnimatePresence>

      <PillNav activeSection={activeSection} visible={navVisible} />
      <main className="flex-1">
        <DisplayWordmark visible={navVisible} />
        <Hairline />
        <AboutSection />

        {/* Dark interstitial quote */}
        <DarkInterstitial>
          <div className="max-w-3xl">
            <motion.p className="font-eg-metaphor" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} style={{ fontSize: 'clamp(24px, 4vw, 40px)', lineHeight: 1.2, letterSpacing: '-0.03em', fontWeight: 400, color: '#e2e0d9' }}>
              I leverage AI-assisted workflows to design, develop, and deploy at startup speed.
            </motion.p>
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3, ease }} className="mt-6" style={{ height: '1px', background: 'rgba(226,224,217,0.15)', transformOrigin: 'left' }} />
            <motion.span className="font-s85 uppercase mt-4 inline-block" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.5 }} style={{ fontSize: '10px', letterSpacing: '0.14em', fontWeight: 400, color: 'rgba(226,224,217,0.35)' }}>
              Vibe coding · RAG architecture · Free-tier infrastructure
            </motion.span>
          </div>
        </DarkInterstitial>

        <ExperienceSection />
        <Hairline />

        <ProjectsSection />

        {/* Dark interstitial stats */}
        <DarkInterstitial>
          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            {[
              { number: '4', label: 'Products in production' },
              { number: '90+', label: 'Airports indexed' },
              { number: '<150ms', label: 'Search latency' },
              { number: '6hr', label: 'Cache duration' },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <div className="font-eg-metaphor" style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1, letterSpacing: '-0.04em', fontWeight: 400, color: '#e2e0d9' }}>
                  {stat.number}
                </div>
                <div className="font-s85 uppercase mt-2" style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: 400, color: 'rgba(226,224,217,0.35)' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </DarkInterstitial>

        <SkillsSection />
        <Hairline />
        <EducationSection />
      </main>
      <Footer />
    </div>
  )
}

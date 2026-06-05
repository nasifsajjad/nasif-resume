'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'

/* ─────────────────────── Animations ─────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: i * 0.1,
      ease: [0.77, 0, 0.175, 1],
    },
  }),
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.8, delay: i * 0.1, ease: [0.77, 0, 0.175, 1] },
  }),
}

const scaleIn = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1] },
  },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

/* ─────────────────────── Data ─────────────────────── */

const NAV_ITEMS = ['About', 'Experience', 'Projects', 'Skills', 'Education']

interface ExperienceItem {
  period: string
  title: string
  org: string
  location?: string
  bullets: string[]
}

const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Feb 2026 — Present',
    title: 'Creative & Technical Design Lead',
    org: 'Tetris Fabrication',
    location: 'Freelance',
    bullets: [
      'Design CAD drawings of metal doors, car shades and pergola',
      'Create social media posts and manage the company website',
    ],
  },
  {
    period: 'Feb 2026 — Present',
    title: 'Bug Bounty Participant',
    org: 'Google Bug Hunters & Meta',
    bullets: [
      'Identified and documented logic flaws in ad-delivery systems of major iOS applications; submitted technical vulnerability reports to Google and Meta on ad-bypass mechanisms in pre/mid-roll and Reels video advertisements.',
    ],
  },
  {
    period: 'Oct 2024 — Nov 2025',
    title: 'Web Developer & Social Media Manager',
    org: 'Freelance',
    location: 'Bahrain',
    bullets: [
      'Generated $500 in revenue building 2 custom websites and managing social media strategies for 5 local businesses, handling the full client lifecycle from requirements to deployment.',
    ],
  },
  {
    period: 'Sep 2025 — Present',
    title: 'Founder & President',
    org: 'Debate Club — Bangladesh School Bahrain',
    bullets: [
      "Established the school's first student-led debate program; recruited and started training 8 members in public speaking, critical thinking, and argumentation on current affairs and policy issues.",
    ],
  },
  {
    period: 'Feb 2023 — Present',
    title: 'Head Boy · Class Counsellor · Class Prefect',
    org: 'Student Leadership — Bangladesh School Bahrain',
    bullets: [
      'Elected Head Boy; represent the student body, liaise with administration, and coordinate school-wide events.',
      'Previously served as Class Counsellor (Grade 11) and Class Prefect (Grades 9–10), supporting peers and maintaining a positive learning environment.',
    ],
  },
  {
    period: 'Aug 2022 — Sep 2024',
    title: 'Co-Founder & Content Lead',
    org: 'Easy Learning with Sadman Sir — YouTube',
    location: 'Remote',
    bullets: [
      'Co-founded educational content platform serving SSC & HSC students in Bangladesh; managed video production, editing, and strategic content planning for science subjects.',
    ],
  },
]

interface ProjectItem {
  name: string
  url?: string
  description: string
  tags: string[]
  accent: string
}

const PROJECTS: ProjectItem[] = [
  {
    name: 'Daleel',
    url: 'https://daleelbh.com',
    description: 'AI RegTech assistant for Bahrain entrepreneurs — RAG system using Claude API and Voyage AI embeddings for semantic retrieval across government regulatory documents with cited answers.',
    tags: ['Claude API', 'RAG', 'Voyage AI', 'RegTech'],
    accent: '01',
  },
  {
    name: 'Forge AI',
    description: 'B2B SaaS tool that autonomously generates optimised business websites and social media post designs for SMEs — built with AI-assisted rapid prototyping. MVP in Progress.',
    tags: ['B2B SaaS', 'AI', 'Rapid Prototyping'],
    accent: '02',
  },
  {
    name: 'Thrift Trip',
    url: 'https://thrifttrip.vercel.app',
    description: 'AI budget travel platform using Google Gemini to compare flights/hotels across 30+ destinations; offline autocomplete across 90+ airports with sub-150ms search; stateless REST API with 6-hour server-side caching; CI/CD via GitHub Actions.',
    tags: ['Gemini AI', 'REST API', 'CI/CD', 'Caching'],
    accent: '03',
  },
  {
    name: 'Motamot',
    url: 'https://motamotbd.vercel.app',
    description: 'Civic engagement platform for Bangladesh with real-time voting, AI-powered Bengali ↔ English translation, profanity filtering, admin moderation dashboard, and SSR.',
    tags: ['AI Translation', 'Real-time', 'SSR', 'Moderation'],
    accent: '04',
  },
]

interface SkillCategory {
  label: string
  items: string[]
}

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

function useSectionInView(id: string, threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, amount: threshold })
  return { ref, isInView }
}

/* ─────────────────────── Components ─────────────────────── */

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])
  return <motion.div className="scroll-progress" style={{ scaleX }} />
}

function PillNav({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <ScrollProgress />

      {/* Desktop Pill Nav */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5, ease: [0.77, 0, 0.175, 1] }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:block"
      >
        <div
          className="flex items-center gap-0 transition-all duration-500"
          style={{
            background: scrolled ? 'rgba(37,36,34,0.95)' : '#252422',
            borderRadius: '1440px',
            padding: '4px 20px',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
          }}
        >
          <span
            className="font-s85 text-bone-paper uppercase"
            style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '3.0', fontWeight: 400, marginRight: '16px' }}
          >
            NS
          </span>
          <div style={{ width: '1px', height: '16px', background: 'rgba(226,224,217,0.25)', marginRight: '16px' }} />
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-s85 relative transition-all duration-300"
              style={{
                fontSize: '12px',
                letterSpacing: '0.1em',
                lineHeight: '3.0',
                fontWeight: 400,
                color: activeSection === item.toLowerCase() ? '#e2e0d9' : 'rgba(226,224,217,0.4)',
                marginLeft: '7px',
                marginRight: '7px',
                textDecoration: 'none',
              }}
            >
              {item}
              {activeSection === item.toLowerCase() && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-0.5 left-0 right-0 h-px"
                  style={{ background: '#e2e0d9' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>
      </motion.nav>

      {/* Mobile hamburger */}
      <motion.button
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-6 right-6 z-50 md:hidden flex items-center justify-center"
        style={{ width: '48px', height: '48px', background: '#252422', borderRadius: '1440px', border: 'none', cursor: 'pointer' }}
        aria-label="Toggle menu"
      >
        <div className="flex flex-col gap-1.5 items-center justify-center">
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 4.5 } : { rotate: 0, y: 0 }}
            style={{ width: '18px', height: '1.5px', background: '#e2e0d9', display: 'block' }}
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            style={{ width: '18px', height: '1.5px', background: '#e2e0d9', display: 'block' }}
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -4.5 } : { rotate: 0, y: 0 }}
            style={{ width: '18px', height: '1.5px', background: '#e2e0d9', display: 'block' }}
          />
        </div>
      </motion.button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden flex items-center justify-center"
            style={{ background: 'rgba(37,36,34,0.97)' }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={staggerContainer}
              className="flex flex-col items-center gap-1"
              onClick={(e) => e.stopPropagation()}
            >
              {NAV_ITEMS.map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  variants={fadeUp}
                  className="font-eg-metaphor text-bone-paper"
                  style={{
                    fontSize: 'clamp(32px, 8vw, 48px)',
                    lineHeight: 1.2,
                    letterSpacing: '-0.03em',
                    fontWeight: 400,
                    textDecoration: 'none',
                    opacity: activeSection === item.toLowerCase() ? 1 : 0.4,
                  }}
                >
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

/* Hero Section — Monumental wordmark with animated reveal */
function DisplayWordmark() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 600], [0, -80])
  const y2 = useTransform(scrollY, [0, 600], [0, -40])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section className="relative overflow-hidden flex flex-col justify-center" style={{ minHeight: '100vh' }}>
      <motion.div className="relative px-6 md:px-16 lg:px-24" style={{ opacity }}>
        {/* NASIF */}
        <motion.div style={{ y: y1 }}>
          <motion.h1
            className="font-eg-metaphor text-press-ink overflow-hidden"
            initial="hidden"
            animate="visible"
            style={{
              fontSize: 'clamp(80px, 24vw, 399px)',
              letterSpacing: '-0.055em',
              lineHeight: 0.97,
              fontWeight: 400,
            }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, delay: 0.2, ease: [0.77, 0, 0.175, 1] }}
            >
              NASIF
            </motion.span>
          </motion.h1>
        </motion.div>

        {/* SAJJAD */}
        <motion.div style={{ y: y2 }}>
          <motion.h1
            className="font-eg-metaphor text-press-ink overflow-hidden"
            initial="hidden"
            animate="visible"
            style={{
              fontSize: 'clamp(80px, 24vw, 399px)',
              letterSpacing: '-0.055em',
              lineHeight: 0.97,
              fontWeight: 400,
            }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, delay: 0.4, ease: [0.77, 0, 0.175, 1] }}
            >
              SAJJAD
            </motion.span>
          </motion.h1>
        </motion.div>

        {/* Animated hairline after name */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.0, ease: [0.77, 0, 0.175, 1] }}
          className="my-8 md:my-10"
          style={{ height: '1px', background: '#252422', transformOrigin: 'left' }}
        />

        {/* Subtitle */}
        <motion.p
          className="font-times text-press-ink max-w-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.77, 0, 0.175, 1] }}
          style={{ fontSize: '18px', lineHeight: '1.3', fontWeight: 400 }}
        >
          Full-Stack AI Developer · Shipped 4 AI Products to Production · Seeking AI/Business Internships 2026
        </motion.p>

        {/* Contact info */}
        <motion.div
          className="mt-6 flex flex-wrap gap-x-6 gap-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          {['Sitra, Bahrain', '+973 66388203', 'sajjadbd.nasif@gmail.com'].map((item) => (
            <span
              key={item}
              className="font-s85 text-press-ink uppercase"
              style={{ fontSize: '11px', letterSpacing: '0.12em', lineHeight: '1.5', fontWeight: 400, opacity: 0.55 }}
            >
              {item}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="mt-3 flex flex-wrap gap-x-6 gap-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          {[
            { label: 'LinkedIn', href: 'https://linkedin.com/in/nasif-sajjad' },
            { label: 'GitHub', href: 'https://github.com/nasifsajjad' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-s85 text-press-ink uppercase link-underline"
              style={{ fontSize: '11px', letterSpacing: '0.12em', lineHeight: '1.5', fontWeight: 400, textDecoration: 'none' }}
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <span className="font-s85 text-press-ink uppercase" style={{ fontSize: '9px', letterSpacing: '0.2em' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '1px', height: '28px', background: '#252422' }}
        />
      </motion.div>
    </section>
  )
}

/* Animated Hairline Divider */
function Hairline({ delay = 0 }: { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="mx-6 md:mx-16 lg:mx-24">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1, delay, ease: [0.77, 0, 0.175, 1] }}
        style={{ height: '1px', background: '#252422', transformOrigin: 'left' }}
      />
    </div>
  )
}

/* Section Heading */
function SectionHeading({ children, id }: { children: React.ReactNode; id: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <div ref={ref}>
      <motion.h2
        id={id}
        className="font-eg-metaphor text-press-ink"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
        style={{
          fontSize: 'clamp(40px, 7vw, 72px)',
          lineHeight: 1.1,
          letterSpacing: '-0.04em',
          fontWeight: 400,
          scrollMarginTop: '100px',
        }}
      >
        {children}
      </motion.h2>
    </div>
  )
}

/* About Section */
function AboutSection() {
  const { ref, isInView } = useSectionInView('about', 0.3)

  return (
    <section id="about" ref={ref} className="px-6 md:px-16 lg:px-24 py-20 md:py-32">
      <SectionHeading id="about">About</SectionHeading>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="mt-10 md:mt-14 max-w-2xl"
      >
        <motion.p
          variants={fadeUp}
          className="font-times text-press-ink"
          style={{ fontSize: '18px', lineHeight: '1.45', fontWeight: 400 }}
        >
          17-year-old student builder and entrepreneur with great academic record. Shipped 4 full-stack AI applications to production using Claude API, Google Gemini, RAG architecture, and Voyage AI embeddings — all on free-tier infrastructure. Leverages AI-assisted (vibe coding) workflows to design, develop, and deploy at startup speed. Head Boy, Debate Club Founder, and multi-year school leader. Seeking an internship in AI product development, product management, or business strategy.
        </motion.p>

        {/* Key stats */}
        <motion.div
          variants={fadeUp}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: '4', label: 'AI Products Shipped' },
            { number: '5.00', label: 'GPA (SSC)' },
            { number: '8', label: 'Debate Members Trained' },
            { number: '$500', label: 'Freelance Revenue' },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                className="font-eg-metaphor text-press-ink"
                style={{ fontSize: 'clamp(28px, 4vw, 42px)', lineHeight: 1.1, letterSpacing: '-0.04em', fontWeight: 400 }}
              >
                {stat.number}
              </div>
              <div
                className="font-s85 text-press-ink uppercase mt-2"
                style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.5 }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

/* Experience Section */
function ExperienceSection() {
  const { ref, isInView } = useSectionInView('experience', 0.1)

  return (
    <section id="experience" ref={ref} className="px-6 md:px-16 lg:px-24 py-20 md:py-32">
      <SectionHeading id="experience">Experience</SectionHeading>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="mt-10 md:mt-14 flex flex-col"
      >
        {EXPERIENCE.map((exp, i) => (
          <motion.div key={i} variants={fadeUp}>
            <div className="py-8 md:py-10 relative group">
              {/* Background number */}
              <span className="exp-number">
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="relative flex flex-col md:flex-row md:items-start gap-2 md:gap-0">
                {/* Period */}
                <div className="md:w-56 shrink-0">
                  <span
                    className="font-s85 text-press-ink uppercase"
                    style={{ fontSize: '11px', letterSpacing: '0.12em', lineHeight: '1.5', fontWeight: 400, opacity: 0.45 }}
                  >
                    {exp.period}
                  </span>
                </div>
                {/* Content */}
                <div className="flex-1 max-w-2xl">
                  <h3
                    className="font-eg-metaphor text-press-ink group-hover:translate-x-1 transition-transform duration-300"
                    style={{ fontSize: '17px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.15px' }}
                  >
                    {exp.title}
                  </h3>
                  <p
                    className="font-s85 text-press-ink uppercase mt-1.5"
                    style={{ fontSize: '11px', letterSpacing: '0.12em', lineHeight: '1.5', fontWeight: 400, opacity: 0.5 }}
                  >
                    {exp.org}
                    {exp.location ? ` · ${exp.location}` : ''}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    {exp.bullets.map((bullet, j) => (
                      <p
                        key={j}
                        className="font-times text-press-ink"
                        style={{ fontSize: '16px', lineHeight: '1.35', fontWeight: 400 }}
                      >
                        {bullet}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {i < EXPERIENCE.length - 1 && (
              <motion.div
                variants={scaleIn}
                style={{ height: '1px', background: 'rgba(37,36,34,0.2)', transformOrigin: 'left' }}
              />
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* Projects Section */
function ProjectsSection() {
  const { ref, isInView } = useSectionInView('projects', 0.1)

  return (
    <section id="projects" ref={ref} className="px-6 md:px-16 lg:px-24 py-20 md:py-32">
      <SectionHeading id="projects">Projects</SectionHeading>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="mt-10 md:mt-14 flex flex-col"
      >
        {PROJECTS.map((project, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="project-card group cursor-pointer py-8 md:py-10"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8 max-w-3xl">
              {/* Project number */}
              <div className="md:w-16 shrink-0">
                <span
                  className="font-s85 text-press-ink"
                  style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.3 }}
                >
                  {project.accent}
                </span>
              </div>
              {/* Project content */}
              <div className="flex-1">
                <div className="flex items-baseline gap-4">
                  <h3
                    className="font-eg-metaphor text-press-ink group-hover:translate-x-2 transition-transform duration-500"
                    style={{ fontSize: 'clamp(20px, 3vw, 28px)', lineHeight: 1.2, letterSpacing: '-0.03em', fontWeight: 400 }}
                  >
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                        {project.name}
                      </a>
                    ) : (
                      project.name
                    )}
                  </h3>
                  {project.url && (
                    <motion.span
                      className="font-s85"
                      style={{ fontSize: '14px', fontWeight: 400, opacity: 0.3 }}
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      →
                    </motion.span>
                  )}
                </div>

                {/* Animated underline */}
                <div className="mt-2">
                  <div className="project-card-line" style={{ height: '1px', background: '#252422' }} />
                </div>

                <p
                  className="font-times text-press-ink mt-4"
                  style={{ fontSize: '16px', lineHeight: '1.35', fontWeight: 400 }}
                >
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-s85 text-press-ink uppercase"
                      style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.4 }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {i < PROJECTS.length - 1 && (
              <div className="mt-2" style={{ height: '1px', background: 'rgba(37,36,34,0.15)' }} />
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* Skills Marquee + Grid Section */
function SkillsSection() {
  const { ref, isInView } = useSectionInView('skills', 0.2)

  return (
    <section id="skills" ref={ref} className="py-20 md:py-32 overflow-hidden">
      <div className="px-6 md:px-16 lg:px-24">
        <SectionHeading id="skills">Skills</SectionHeading>
      </div>

      {/* Skills marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-12 md:mt-16 overflow-hidden"
      >
        <div className="marquee-track">
          {[...ALL_SKILLS_FLAT, ...ALL_SKILLS_FLAT].map((skill, i) => (
            <span
              key={i}
              className="font-eg-metaphor text-press-ink whitespace-nowrap"
              style={{
                fontSize: 'clamp(24px, 4vw, 40px)',
                lineHeight: 1.3,
                letterSpacing: '-0.03em',
                fontWeight: 400,
                opacity: 0.12,
                marginRight: '40px',
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Skills detail grid */}
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="mt-14 md:mt-20 px-6 md:px-16 lg:px-24 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
      >
        {SKILLS.map((cat) => (
          <motion.div key={cat.label} variants={fadeUp}>
            <h3
              className="font-eg-metaphor text-press-ink"
              style={{ fontSize: '17px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.15px' }}
            >
              {cat.label}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="font-s85 text-press-ink uppercase px-3 py-1.5 border"
                  style={{
                    fontSize: '10px',
                    letterSpacing: '0.1em',
                    fontWeight: 400,
                    borderRadius: '1440px',
                    borderColor: 'rgba(37,36,34,0.2)',
                  }}
                >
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

/* Education Section */
function EducationSection() {
  const { ref, isInView } = useSectionInView('education', 0.2)

  return (
    <section id="education" ref={ref} className="px-6 md:px-16 lg:px-24 py-20 md:py-32">
      <SectionHeading id="education">Education</SectionHeading>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="mt-10 md:mt-14"
      >
        {/* School */}
        <motion.div variants={fadeUp} className="max-w-2xl">
          <h3
            className="font-eg-metaphor text-press-ink"
            style={{ fontSize: 'clamp(20px, 3vw, 28px)', lineHeight: 1.2, letterSpacing: '-0.03em', fontWeight: 400 }}
          >
            Bangladesh School Bahrain
          </h3>
          <p className="font-times text-press-ink mt-3" style={{ fontSize: '16px', lineHeight: '1.35', fontWeight: 400 }}>
            Higher Secondary Certificate (HSC) — Science · Projected GPA: 5.00 · SSC GPA: 5.00
          </p>
          <span
            className="font-s85 text-press-ink uppercase mt-2 inline-block"
            style={{ fontSize: '11px', letterSpacing: '0.12em', lineHeight: '1.5', fontWeight: 400, opacity: 0.45 }}
          >
            2025 — 2027
          </span>
        </motion.div>

        <motion.div variants={scaleIn} className="my-10" style={{ height: '1px', background: '#252422', transformOrigin: 'left' }} />

        {/* Certifications */}
        <motion.div variants={fadeUp}>
          <h3
            className="font-eg-metaphor text-press-ink"
            style={{ fontSize: '17px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.15px' }}
          >
            Certifications
          </h3>
          <div className="mt-6 flex flex-col gap-5 max-w-2xl">
            {CERTIFICATIONS.map((cert, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center gap-1 md:gap-0">
                <div className="md:w-36 shrink-0">
                  <span
                    className="font-s85 text-press-ink uppercase"
                    style={{ fontSize: '11px', letterSpacing: '0.12em', lineHeight: '1.5', fontWeight: 400, opacity: 0.45 }}
                  >
                    {cert.date}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-times text-press-ink" style={{ fontSize: '16px', lineHeight: '1.35', fontWeight: 400 }}>
                    {cert.name}
                  </p>
                  <span
                    className="font-s85 text-press-ink uppercase"
                    style={{ fontSize: '10px', letterSpacing: '0.1em', fontWeight: 400, opacity: 0.45 }}
                  >
                    {cert.issuer}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* Footer */
function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <footer ref={ref} className="px-6 md:px-16 lg:px-24 pt-4 pb-8">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
        style={{ height: '1px', background: '#252422', transformOrigin: 'left' }}
      />

      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
      >
        <div className="flex flex-col gap-4">
          <motion.span
            variants={fadeUp}
            className="font-eg-metaphor text-press-ink"
            style={{ fontSize: 'clamp(28px, 5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.04em', fontWeight: 400 }}
          >
            Let&apos;s connect.
          </motion.span>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-x-8 gap-y-3">
            {[
              { label: 'Email', href: 'mailto:sajjadbd.nasif@gmail.com' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/nasif-sajjad' },
              { label: 'GitHub', href: 'https://github.com/nasifsajjad' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="font-s85 text-press-ink uppercase link-underline"
                style={{ fontSize: '12px', letterSpacing: '0.1em', fontWeight: 400, textDecoration: 'none' }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        </div>
        <motion.span
          variants={fadeUp}
          className="font-s85 text-press-ink uppercase"
          style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.3 }}
        >
          © 2026 Nasif Sajjad
        </motion.span>
      </motion.div>
    </footer>
  )
}

/* ─────────────────────── Main Page ─────────────────────── */

export default function Home() {
  const [activeSection, setActiveSection] = useState('about')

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

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#e2e0d9' }}>
      <PillNav activeSection={activeSection} />
      <main className="flex-1">
        <DisplayWordmark />
        <Hairline delay={0} />
        <AboutSection />
        <Hairline delay={0} />
        <ExperienceSection />
        <Hairline delay={0} />
        <ProjectsSection />
        <Hairline delay={0} />
        <SkillsSection />
        <Hairline delay={0} />
        <EducationSection />
      </main>
      <Footer />
    </div>
  )
}

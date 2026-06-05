'use client'

import { useState, useEffect, useCallback } from 'react'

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
      'Create social media posts',
      'Update and manage website',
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
    org: 'Freelance Work',
    location: 'Bahrain',
    bullets: [
      'Generated $500 in revenue building 2 custom websites and managing social media strategies for 5 local businesses, handling the full client lifecycle from requirements to deployment.',
    ],
  },
  {
    period: 'Sep 2025 — Present',
    title: 'Founder & President',
    org: 'Bangladesh School Bahrain — Debate Club',
    bullets: [
      "Established the school's first student-led debate program; recruited and started training 8 members in public speaking, critical thinking, and argumentation on current affairs and policy issues.",
    ],
  },
  {
    period: 'Feb 2023 — Present',
    title: 'Head Boy · Class Counsellor · Class Prefect',
    org: 'Bangladesh School Bahrain — Student Leadership',
    bullets: [
      'Elected Head Boy; represent the student body, liaise with administration, and coordinate school-wide events.',
      'Previously served as Class Counsellor (Grade 11) and Class Prefect (Grades 9–10), supporting peers and maintaining a positive learning environment.',
    ],
  },
  {
    period: 'Aug 2022 — Sep 2024',
    title: 'Co-Founder & Content Lead',
    org: 'Easy Learning with Sadman Sir — Educational YouTube Channel',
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
}

const PROJECTS: ProjectItem[] = [
  {
    name: 'Daleel',
    url: 'https://daleelbh.com',
    description: 'AI RegTech assistant for Bahrain entrepreneurs; RAG system using Claude API and Voyage AI embeddings for semantic retrieval across government regulatory documents with cited answers.',
    tags: ['Claude API', 'RAG', 'Voyage AI', 'RegTech'],
  },
  {
    name: 'Forge AI',
    description: 'B2B SaaS tool that autonomously generates optimised business websites and social media post designs for SMEs; built with AI-assisted rapid prototyping. MVP in Progress.',
    tags: ['B2B SaaS', 'AI', 'MVP'],
  },
  {
    name: 'Thrift Trip',
    url: 'https://thrifttrip.vercel.app',
    description: 'AI budget travel platform using Google Gemini to compare flights/hotels across 30+ destinations; offline autocomplete across 90+ airports with sub-150ms search; stateless REST API with 6-hour server-side caching; CI/CD via GitHub Actions.',
    tags: ['Gemini AI', 'REST API', 'CI/CD', 'Caching'],
  },
  {
    name: 'Motamot',
    url: 'https://motamotbd.vercel.app',
    description: 'Civic engagement platform for Bangladesh with real-time voting, AI-powered Bengali ↔ English translation, profanity filtering, admin moderation dashboard, and SSR.',
    tags: ['AI Translation', 'Real-time', 'SSR', 'Moderation'],
  },
]

interface SkillCategory {
  label: string
  items: string[]
}

const SKILLS: SkillCategory[] = [
  {
    label: 'AI & LLM',
    items: ['Claude / Anthropic API', 'Google Gemini AI', 'RAG Architecture', 'Voyage AI Embeddings', 'Prompt Engineering', 'Vibe Coding'],
  },
  {
    label: 'Full-Stack',
    items: ['React 18', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'Python', 'PostgreSQL', 'Supabase', 'Tailwind CSS', 'Vercel', 'Framer Motion'],
  },
  {
    label: 'Security & DevOps',
    items: ['Row Level Security (RLS)', 'AES-256 Encryption', 'Google OAuth', 'CI/CD (GitHub Actions)', 'REST API Design', 'Server-Side Caching'],
  },
  {
    label: 'Business',
    items: ['Product Management', 'B2B SaaS', 'Client Communication', 'Social Media Strategy', 'Public Speaking'],
  },
  {
    label: 'Languages',
    items: ['English (Fluent)', 'Bangla (Native)', 'Hindi (Conversational)', 'Arabic (Basic)'],
  },
]

const CERTIFICATIONS = [
  { name: '5-Day AI Agents Intensive', issuer: 'Google / Kaggle', date: 'Dec 2025' },
  { name: 'CS50: Introduction to Computer Science', issuer: 'Harvard University', date: 'Jul 2024' },
  { name: 'Digital Marketing', issuer: 'HubSpot Academy', date: 'Jun 2024' },
]

/* ─────────────────────── Components ─────────────────────── */

function PillNav({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop Pill Nav */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:block">
        <div
          className="flex items-center gap-0"
          style={{
            background: '#252422',
            borderRadius: '1440px',
            padding: '4px 20px',
          }}
        >
          <span
            className="font-s85 text-bone-paper uppercase"
            style={{
              fontSize: '12px',
              letterSpacing: '0.1em',
              lineHeight: '3.0',
              fontWeight: 400,
              marginRight: '16px',
            }}
          >
            Nasif
          </span>
          <div
            style={{
              width: '1px',
              height: '16px',
              background: 'rgba(226,224,217,0.3)',
              marginRight: '16px',
            }}
          />
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-s85 transition-opacity duration-200"
              style={{
                fontSize: '12px',
                letterSpacing: '0.1em',
                lineHeight: '3.0',
                fontWeight: 400,
                color: activeSection === item.toLowerCase() ? '#e2e0d9' : 'rgba(226,224,217,0.5)',
                marginLeft: '7px',
                marginRight: '7px',
                textDecoration: 'none',
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-6 right-6 z-50 md:hidden flex items-center justify-center"
        style={{
          width: '44px',
          height: '44px',
          background: '#252422',
          borderRadius: '1440px',
          border: 'none',
          cursor: 'pointer',
        }}
        aria-label="Toggle menu"
      >
        <div className="flex flex-col gap-1">
          <span style={{ width: '16px', height: '1.5px', background: '#e2e0d9', display: 'block', transition: 'transform 0.2s', transform: mobileOpen ? 'rotate(45deg) translate(2px, 2px)' : 'none' }} />
          <span style={{ width: '16px', height: '1.5px', background: '#e2e0d9', display: 'block', opacity: mobileOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
          <span style={{ width: '16px', height: '1.5px', background: '#e2e0d9', display: 'block', transition: 'transform 0.2s', transform: mobileOpen ? 'rotate(-45deg) translate(2px, -2px)' : 'none' }} />
        </div>
      </button>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden flex items-start justify-center pt-24"
          style={{ background: 'rgba(37,36,34,0.95)' }}
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex flex-col items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="font-s85 text-bone-paper uppercase"
                style={{
                  fontSize: '14px',
                  letterSpacing: '0.15em',
                  lineHeight: '2.5',
                  fontWeight: 400,
                  textDecoration: 'none',
                  opacity: activeSection === item.toLowerCase() ? 1 : 0.5,
                }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

function DisplayWordmark() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="relative px-6 md:px-16 lg:px-24">
        {/* NASIF at display scale */}
        <h1
          className="font-eg-metaphor text-press-ink leading-none"
          style={{
            fontSize: 'clamp(80px, 22vw, 399px)',
            letterSpacing: '-0.055em',
            lineHeight: 0.97,
            fontWeight: 400,
          }}
        >
          NASIF
        </h1>
        {/* SAJJAD at display scale */}
        <h1
          className="font-eg-metaphor text-press-ink leading-none"
          style={{
            fontSize: 'clamp(80px, 22vw, 399px)',
            letterSpacing: '-0.055em',
            lineHeight: 0.97,
            fontWeight: 400,
          }}
        >
          SAJJAD
        </h1>
        {/* Subtitle beneath */}
        <div className="mt-8 max-w-xl">
          <p
            className="font-times text-press-ink"
            style={{ fontSize: '16px', lineHeight: '1.2', fontWeight: 400 }}
          >
            Full-Stack AI Developer · Shipped 4 AI Products to Production · Seeking AI/Business Internships 2026
          </p>
        </div>
        {/* Contact line */}
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
          {[
            'Sitra, Bahrain',
            '+973 66388203',
            'sajjadbd.nasif@gmail.com',
          ].map((item) => (
            <span
              key={item}
              className="font-s85 text-press-ink uppercase"
              style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, opacity: 0.7 }}
            >
              {item}
            </span>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
          <a
            href="https://linkedin.com/in/nasif-sajjad"
            target="_blank"
            rel="noopener noreferrer"
            className="font-s85 text-press-ink uppercase hover:opacity-60 transition-opacity"
            style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, textDecoration: 'none' }}
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/nasifsajjad"
            target="_blank"
            rel="noopener noreferrer"
            className="font-s85 text-press-ink uppercase hover:opacity-60 transition-opacity"
            style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, textDecoration: 'none' }}
          >
            GitHub
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-s85 text-press-ink uppercase" style={{ fontSize: '10px', letterSpacing: '0.15em' }}>Scroll</span>
        <div style={{ width: '1px', height: '32px', background: '#252422' }} />
      </div>
    </section>
  )
}

function Hairline() {
  return (
    <div
      style={{
        width: '100%',
        height: '1px',
        background: '#252422',
        margin: '0',
      }}
    />
  )
}

function SectionHeading({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2
      id={id}
      className="font-eg-metaphor text-press-ink"
      style={{
        fontSize: 'clamp(36px, 6vw, 59px)',
        lineHeight: 1.33,
        letterSpacing: '-0.055em',
        fontWeight: 400,
        scrollMarginTop: '100px',
      }}
    >
      {children}
    </h2>
  )
}

function AboutSection() {
  return (
    <section id="about" className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <SectionHeading id="about">About</SectionHeading>
      <div className="mt-8 max-w-2xl">
        <p
          className="font-times text-press-ink"
          style={{ fontSize: '16px', lineHeight: '1.2', fontWeight: 400 }}
        >
          17-year-old student builder and entrepreneur with great academic record. Shipped 4 full-stack AI applications to production using Claude API, Google Gemini, RAG architecture, and Voyage AI embeddings — all on free-tier infrastructure. Leverages AI-assisted (vibe coding) workflows to design, develop, and deploy at startup speed. Head Boy, Debate Club Founder, and multi-year school leader. Seeking an internship in AI product development, product management, or business strategy.
        </p>
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section id="experience" className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <SectionHeading id="experience">Experience</SectionHeading>
      <div className="mt-10 flex flex-col">
        {EXPERIENCE.map((exp, i) => (
          <div key={i}>
            <div className="py-8 md:py-10">
              <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-0">
                {/* Period */}
                <div className="md:w-64 shrink-0">
                  <span
                    className="font-s85 text-press-ink uppercase"
                    style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, opacity: 0.6 }}
                  >
                    {exp.period}
                  </span>
                </div>
                {/* Content */}
                <div className="flex-1 max-w-2xl">
                  <h3
                    className="font-eg-metaphor text-press-ink"
                    style={{ fontSize: '15px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.3px' }}
                  >
                    {exp.title}
                  </h3>
                  <p
                    className="font-s85 text-press-ink uppercase mt-1"
                    style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, opacity: 0.7 }}
                  >
                    {exp.org}
                    {exp.location ? ` — ${exp.location}` : ''}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    {exp.bullets.map((bullet, j) => (
                      <p
                        key={j}
                        className="font-times text-press-ink"
                        style={{ fontSize: '16px', lineHeight: '1.2', fontWeight: 400 }}
                      >
                        {bullet}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {i < EXPERIENCE.length - 1 && <Hairline />}
          </div>
        ))}
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <SectionHeading id="projects">Projects</SectionHeading>
      <div className="mt-10 flex flex-col">
        {PROJECTS.map((project, i) => (
          <div key={i}>
            <div className="py-8 md:py-10">
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="flex items-baseline gap-4">
                  <h3
                    className="font-eg-metaphor text-press-ink"
                    style={{ fontSize: '15px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.3px' }}
                  >
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:opacity-60 transition-opacity"
                        style={{ textDecoration: 'none', color: 'inherit' }}
                      >
                        {project.name}
                      </a>
                    ) : (
                      project.name
                    )}
                  </h3>
                  {project.url && (
                    <span
                      className="font-s85 text-press-ink"
                      style={{ fontSize: '10px', letterSpacing: '0.1em', fontWeight: 400, opacity: 0.4 }}
                    >
                      ↗
                    </span>
                  )}
                </div>
                <p
                  className="font-times text-press-ink"
                  style={{ fontSize: '16px', lineHeight: '1.2', fontWeight: 400 }}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3 mt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-s85 text-press-ink uppercase"
                      style={{
                        fontSize: '10px',
                        letterSpacing: '0.12em',
                        fontWeight: 400,
                        opacity: 0.5,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {i < PROJECTS.length - 1 && <Hairline />}
          </div>
        ))}
      </div>
    </section>
  )
}

function SkillsSection() {
  return (
    <section id="skills" className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <SectionHeading id="skills">Skills</SectionHeading>
      <div className="mt-10 flex flex-col">
        {SKILLS.map((cat, i) => (
          <div key={cat.label}>
            <div className="py-6 md:py-8">
              <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-0">
                <div className="md:w-64 shrink-0">
                  <h3
                    className="font-eg-metaphor text-press-ink"
                    style={{ fontSize: '15px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.3px' }}
                  >
                    {cat.label}
                  </h3>
                </div>
                <div className="flex-1">
                  <p
                    className="font-times text-press-ink"
                    style={{ fontSize: '16px', lineHeight: '1.6', fontWeight: 400 }}
                  >
                    {cat.items.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
            {i < SKILLS.length - 1 && <Hairline />}
          </div>
        ))}
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section id="education" className="px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <SectionHeading id="education">Education</SectionHeading>
      <div className="mt-10 flex flex-col gap-8">
        {/* School */}
        <div className="max-w-2xl">
          <h3
            className="font-eg-metaphor text-press-ink"
            style={{ fontSize: '15px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.3px' }}
          >
            Bangladesh School Bahrain
          </h3>
          <p
            className="font-times text-press-ink mt-2"
            style={{ fontSize: '16px', lineHeight: '1.2', fontWeight: 400 }}
          >
            Higher Secondary Certificate (HSC) — Science · Projected GPA: 5.00 · SSC GPA: 5.00
          </p>
          <span
            className="font-s85 text-press-ink uppercase mt-2 inline-block"
            style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, opacity: 0.6 }}
          >
            2025 — 2027
          </span>
        </div>

        <Hairline />

        {/* Certifications */}
        <div>
          <h3
            className="font-eg-metaphor text-press-ink"
            style={{ fontSize: '15px', lineHeight: '1.34', fontWeight: 400, letterSpacing: '0.3px' }}
          >
            Certifications
          </h3>
          <div className="mt-6 flex flex-col gap-6 max-w-2xl">
            {CERTIFICATIONS.map((cert, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-start gap-1 md:gap-0">
                <div className="md:w-48 shrink-0">
                  <span
                    className="font-s85 text-press-ink uppercase"
                    style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, opacity: 0.6 }}
                  >
                    {cert.date}
                  </span>
                </div>
                <div className="flex-1">
                  <p
                    className="font-times text-press-ink"
                    style={{ fontSize: '16px', lineHeight: '1.2', fontWeight: 400 }}
                  >
                    {cert.name} — {cert.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="px-6 md:px-16 lg:px-24 py-8">
      <Hairline />
      <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          <a
            href="mailto:sajjadbd.nasif@gmail.com"
            className="font-s85 text-press-ink uppercase hover:opacity-60 transition-opacity"
            style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, textDecoration: 'none' }}
          >
            Email
          </a>
          <a
            href="https://linkedin.com/in/nasif-sajjad"
            target="_blank"
            rel="noopener noreferrer"
            className="font-s85 text-press-ink uppercase hover:opacity-60 transition-opacity"
            style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, textDecoration: 'none' }}
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/nasifsajjad"
            target="_blank"
            rel="noopener noreferrer"
            className="font-s85 text-press-ink uppercase hover:opacity-60 transition-opacity"
            style={{ fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.33', fontWeight: 400, textDecoration: 'none' }}
          >
            GitHub
          </a>
        </div>
        <span
          className="font-s85 text-press-ink uppercase"
          style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: 400, opacity: 0.4 }}
        >
          © 2026 Nasif Sajjad
        </span>
      </div>
    </footer>
  )
}

/* ─────────────────────── Main Page ─────────────────────── */

export default function Home() {
  const [activeSection, setActiveSection] = useState('about')

  const handleScroll = useCallback(() => {
    const sections = NAV_ITEMS.map((item) => item.toLowerCase())
    const scrollY = window.scrollY + 150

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
        <div className="px-6 md:px-16 lg:px-24">
          <Hairline />
        </div>
        <AboutSection />
        <div className="px-6 md:px-16 lg:px-24">
          <Hairline />
        </div>
        <ExperienceSection />
        <div className="px-6 md:px-16 lg:px-24">
          <Hairline />
        </div>
        <ProjectsSection />
        <div className="px-6 md:px-16 lg:px-24">
          <Hairline />
        </div>
        <SkillsSection />
        <div className="px-6 md:px-16 lg:px-24">
          <Hairline />
        </div>
        <EducationSection />
      </main>
      <Footer />
    </div>
  )
}

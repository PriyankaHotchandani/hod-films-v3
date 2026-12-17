'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { projects } from '../data/projects'
import { SquareRow, MobileCard } from './ProjectCards'

// Home page shows a curated, diverse set rather than the newest four.
// The One8 × FISU jersey reveal leads, followed by original flagship work
// (Sahir library walkthrough, the hospital film, the Take Two docu-series).
// The full catalogue — newest first — lives on /films.
const FEATURED_IDS = [11, 1, 2, 3]

function SectionHeader() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: '48px' }}
      className="flex flex-col gap-0"
    >

      {/* Headline line 1 */}
      <div style={{ overflow: 'hidden' }}>
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(3rem, 7.5vw, 6.5rem)',
            letterSpacing: '0.025em',
            lineHeight: 0.95,
            color: 'var(--hod-white)',
            margin: 0,
          }}
        >
          Stories,
        </motion.h2>
      </div>

      {/* Headline line 2 + tagline block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mt-1 md:mt-0">
        <div style={{ overflow: 'hidden', paddingRight: '12px' }}>
          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 1.0, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3rem, 7.5vw, 6.5rem)',
              letterSpacing: '0.025em',
              lineHeight: 0.95,
              color: '#6a6a6a',
              margin: 0,
              whiteSpace: 'nowrap',
            }}
          >
            we’ve told…
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start md:items-end shrink-0 md:max-w-[260px] pt-2 md:pt-0"
        >
          <p
            className="text-left md:text-right"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13px',
              fontWeight: '300',
              lineHeight: 1.65,
              color: '#6a6a6a',
              margin: 0,
            }}
          >
            Walkthroughs, Music Videos, Documentaries and Brand Films. <br className="hidden md:block" />
            Let’s start storytelling…
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

function ViewAllButton() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: 'clamp(40px, 5vw, 64px)',
      }}
    >
      <Link
        href="/films"
        className="view-all-films"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          height: '56px',
          padding: '0 36px',
          borderRadius: '100px',
          border: '1px solid rgba(10,10,10,0.2)',
          background: 'transparent',
          color: 'var(--hod-white)',
          fontFamily: "'DM Mono', monospace",
          fontSize: '13px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        View All Films
        <span className="view-all-films__arrow" aria-hidden="true" style={{ display: 'inline-block', transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}>→</span>
      </Link>
    </motion.div>
  )
}

export default function FeaturedWork() {
  const featured = FEATURED_IDS
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean)

  const rows = []
  for (let i = 0; i < featured.length; i += 2) {
    rows.push(featured.slice(i, i + 2))
  }

  return (
    <section
      id="work"
      style={{
        background: 'var(--hod-black)',
        paddingTop: 'clamp(60px, 8vw, 120px)',
        paddingBottom: 'clamp(60px, 8vw, 120px)',
        paddingLeft: 'clamp(20px, 5vw, 80px)',
        paddingRight: 'clamp(20px, 5vw, 80px)',
      }}
    >
      <div style={{ maxWidth: '1380px', margin: '0 auto' }}>

        <SectionHeader />

        {/* ── Desktop: rows × 2 columns accordion ── */}
        <div className="work-grid-desktop" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {rows.map((rowProjects, i) => (
            <SquareRow key={i} rowProjects={rowProjects} />
          ))}
        </div>

        {/* ── Mobile: single-column stack ── */}
        <div className="work-grid-mobile" style={{ display: 'none', flexDirection: 'column', gap: '12px' }}>
          {featured.map((project) => (
            <MobileCard key={project.id} project={project} />
          ))}
        </div>

        <ViewAllButton />

      </div>

      <style jsx>{`
        .work-grid-desktop { display: flex !important; }
        .work-grid-mobile  { display: none  !important; }

        @media (max-width: 767px) {
          .work-grid-desktop { display: none  !important; }
          .work-grid-mobile  { display: flex !important; }
        }

        :global(.view-all-films:hover) {
          border-color: var(--hod-white) !important;
          background: var(--hod-white) !important;
          color: var(--hod-black) !important;
        }
        :global(.view-all-films:hover .view-all-films__arrow) {
          transform: translateX(5px);
        }
      `}</style>
    </section>
  )
}

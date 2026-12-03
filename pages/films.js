'use client'
import Head from 'next/head'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import ContactCTA from '../components/ContactCTA'
import { projects } from '../data/projects'
import { SquareRow, MobileCard } from '../components/ProjectCards'

function PageHeader() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: '56px' }}
    >
      {/* Back link */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        style={{ marginBottom: '24px' }}
      >
        <Link
          href="/#work"
          className="films-back"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: "'DM Mono', monospace",
            fontSize: '12px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#6a6a6a',
            textDecoration: 'none',
            transition: 'color 0.3s ease',
          }}
        >
          <span aria-hidden="true">←</span> Back Home
        </Link>
      </motion.div>

      {/* Headline */}
      <div style={{ overflow: 'hidden' }}>
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            letterSpacing: '0.025em',
            lineHeight: 0.95,
            color: 'var(--hod-white)',
            margin: 0,
          }}
        >
          All Films
        </motion.h1>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '14px',
          fontWeight: '300',
          lineHeight: 1.65,
          color: '#6a6a6a',
          margin: '18px 0 0',
          maxWidth: '520px',
        }}
      >
        The complete body of work from House of Doshi Films — walkthroughs, music
        videos, documentaries, brand films and more. Hover any film to watch the cut.
      </motion.p>
    </motion.div>
  )
}

export default function Films() {
  const rows = []
  for (let i = 0; i < projects.length; i += 2) {
    rows.push(projects.slice(i, i + 2))
  }

  return (
    <>
      <Head>
        <title>All Films — House of Doshi Films</title>
        <meta name="description" content="Browse the complete portfolio of House of Doshi Films: feature films, brand films, documentaries, music videos and walkthroughs crafted with cinematic precision." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
        <meta property="og:title" content="All Films — House of Doshi Films" />
        <meta property="og:description" content="The complete body of work from House of Doshi Films." />
        <meta property="og:type" content="website" />
      </Head>

      <Navigation />

      <main>
        <section
          style={{
            background: 'var(--hod-black)',
            paddingTop: 'clamp(110px, 14vw, 180px)',
            paddingBottom: 'clamp(60px, 8vw, 120px)',
            paddingLeft: 'clamp(20px, 5vw, 80px)',
            paddingRight: 'clamp(20px, 5vw, 80px)',
            minHeight: '100vh',
          }}
        >
          <div style={{ maxWidth: '1380px', margin: '0 auto' }}>

            <PageHeader />

            {/* ── Desktop: rows × 2 columns accordion ── */}
            <div className="work-grid-desktop" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {rows.map((rowProjects, i) => (
                <SquareRow key={i} rowProjects={rowProjects} />
              ))}
            </div>

            {/* ── Mobile: single-column stack ── */}
            <div className="work-grid-mobile" style={{ display: 'none', flexDirection: 'column', gap: '12px' }}>
              {projects.map((project) => (
                <MobileCard key={project.id} project={project} />
              ))}
            </div>

          </div>

          <style jsx>{`
            .work-grid-desktop { display: flex !important; }
            .work-grid-mobile  { display: none  !important; }

            @media (max-width: 767px) {
              .work-grid-desktop { display: none  !important; }
              .work-grid-mobile  { display: flex !important; }
            }

            :global(.films-back:hover) {
              color: var(--hod-white) !important;
            }
          `}</style>
        </section>

        <ContactCTA />
      </main>

      <Footer />
    </>
  )
}

'use client'
import Head from 'next/head'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import ContactCTA from '../../components/ContactCTA'
import CaseStudyCard from '../../components/CaseStudyCard'
import CaseStudyFeature from '../../components/CaseStudyFeature'
import { caseStudies } from '../../data/caseStudies'

function PageHeader() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: 'clamp(48px, 6vw, 72px)', maxWidth: '760px' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        style={{ marginBottom: '24px' }}
      >
        <Link
          href="/"
          className="btw-back"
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
          }}
        >
          <span aria-hidden="true">←</span> Back Home
        </Link>
      </motion.div>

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
          Behind the Work
        </motion.h1>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
          fontWeight: 300,
          lineHeight: 1.7,
          color: '#6a6a6a',
          margin: '22px 0 0',
          maxWidth: '640px',
        }}
      >
        A look into the thinking, creative decisions and production journeys behind
        some of the films we&rsquo;ve made. From understanding a brief to finding the
        right approach and bringing it all together, here&rsquo;s a closer look at how
        the work takes shape.
      </motion.p>
    </motion.div>
  )
}

export default function BehindTheWorkIndex() {
  return (
    <>
      <Head>
        <title>Behind the Work — House of Doshi Films</title>
        <meta name="description" content="Case studies and production journeys behind the films of House of Doshi Films — the thinking, creative decisions and craft behind the work." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
        <meta property="og:title" content="Behind the Work — House of Doshi Films" />
        <meta property="og:description" content="A closer look at how the work takes shape." />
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

            {caseStudies.length === 1 ? (
              <CaseStudyFeature study={caseStudies[0]} priority />
            ) : (
              <div className="btw-index-grid">
                {caseStudies.map((study, i) => (
                  <CaseStudyCard key={study.slug} study={study} index={i} />
                ))}
              </div>
            )}
          </div>

          <style jsx>{`
            .btw-index-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 24px;
            }
            @media (min-width: 768px) {
              .btw-index-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }
            @media (min-width: 1100px) {
              .btw-index-grid {
                grid-template-columns: repeat(3, 1fr);
              }
            }
            :global(.btw-back:hover) {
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

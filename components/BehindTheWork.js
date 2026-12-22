'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { featuredCaseStudies } from '../data/caseStudies'
import CaseStudyCard from './CaseStudyCard'
import CaseStudyFeature from './CaseStudyFeature'

function SectionHeader() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: 'clamp(40px, 5vw, 64px)', maxWidth: '760px' }}
    >
      <div
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '0.68rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--hod-silver)',
          marginBottom: '24px',
        }}
      >
        Behind the Work
      </div>

      <div style={{ overflow: 'hidden' }}>
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(2.6rem, 6vw, 5rem)',
            letterSpacing: '0.02em',
            lineHeight: 0.98,
            color: 'var(--hod-white)',
            margin: 0,
          }}
        >
          Every film starts<br />with an idea.
        </motion.h2>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
          fontWeight: 300,
          lineHeight: 1.7,
          color: '#6a6a6a',
          margin: '22px 0 0',
          maxWidth: '620px',
        }}
      >
        What happens between that first conversation and the final frame is a story
        of its own. A look into the thinking, creative decisions and production
        journeys behind some of the films we&rsquo;ve made.
      </motion.p>
    </motion.div>
  )
}

export default function BehindTheWork() {
  if (!featuredCaseStudies.length) return null

  return (
    <section
      id="behind"
      style={{
        background: 'var(--hod-dark)',
        paddingTop: 'clamp(70px, 9vw, 130px)',
        paddingBottom: 'clamp(70px, 9vw, 130px)',
        paddingLeft: 'clamp(20px, 5vw, 80px)',
        paddingRight: 'clamp(20px, 5vw, 80px)',
      }}
    >
      <div style={{ maxWidth: '1380px', margin: '0 auto' }}>
        <SectionHeader />

        {featuredCaseStudies.length === 1 ? (
          <CaseStudyFeature study={featuredCaseStudies[0]} />
        ) : (
          <div className="btw-grid">
            {featuredCaseStudies.slice(0, 3).map((study, i) => (
              <CaseStudyCard key={study.slug} study={study} index={i} />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', justifyContent: 'center', marginTop: 'clamp(40px, 5vw, 64px)' }}
        >
          <Link href="/behind-the-work" className="btw-viewall">
            View All Case Studies
            <span className="btw-viewall__arrow" aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </div>

      <style jsx>{`
        .btw-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 768px) {
          .btw-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1100px) {
          .btw-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        :global(.btw-viewall) {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          height: 56px;
          padding: 0 36px;
          border-radius: 100px;
          border: 1px solid rgba(10, 10, 10, 0.2);
          background: transparent;
          color: var(--hod-white);
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        :global(.btw-viewall:hover) {
          border-color: var(--hod-white);
          background: var(--hod-white);
          color: var(--hod-black);
        }
        .btw-viewall__arrow {
          display: inline-block;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        :global(.btw-viewall:hover) .btw-viewall__arrow {
          transform: translateX(5px);
        }
      `}</style>
    </section>
  )
}

'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function CaseStudyFeature({ study, priority = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/behind-the-work/${study.slug}`}
        className="cs-feature"
        aria-label={`Read case study: ${study.title}`}
      >
        <div className="cs-feature__media">
          <Image
            src={study.heroImage}
            alt={study.title}
            fill
            priority={priority}
            sizes="(max-width: 899px) 100vw, 58vw"
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
        </div>

        <div className="cs-feature__panel">
          <div className="cs-feature__eyebrow">
            Behind the Work{study.category ? ` \u00b7 ${study.category}` : ''}
          </div>

          <h3 className="cs-feature__title">{study.title}</h3>

          {study.subtitle && <div className="cs-feature__subtitle">{study.subtitle}</div>}

          {study.excerpt && <p className="cs-feature__excerpt">{study.excerpt}</p>}

          <span className="cs-feature__cta">
            Read the Case Study
            <span className="cs-feature__arrow" aria-hidden="true">
              &rarr;
            </span>
          </span>
        </div>
      </Link>

      <style jsx>{`
        :global(.cs-feature) {
          display: grid;
          grid-template-columns: 1fr;
          text-decoration: none;
          color: inherit;
          border-radius: 14px;
          overflow: hidden;
          background: var(--hod-gray);
          border: 1px solid rgba(10, 10, 10, 0.08);
          box-shadow: 0 18px 50px rgba(0, 0, 0, 0.08);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.6s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.6s ease;
        }
        :global(.cs-feature:hover) {
          transform: translateY(-4px);
          box-shadow: 0 28px 64px rgba(0, 0, 0, 0.13);
          border-color: rgba(10, 10, 10, 0.14);
        }
        .cs-feature__media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: var(--hod-mid);
        }
        .cs-feature__media :global(img) {
          transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }
        :global(.cs-feature:hover) .cs-feature__media :global(img) {
          transform: scale(1.03);
        }
        .cs-feature__panel {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px clamp(28px, 4vw, 56px) 44px;
        }
        .cs-feature__eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: var(--hod-silver);
          margin-bottom: 20px;
        }
        .cs-feature__title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(2.4rem, 4vw, 3.6rem);
          letter-spacing: 0.02em;
          line-height: 0.98;
          color: var(--hod-white);
          margin: 0 0 12px;
        }
        .cs-feature__subtitle {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.05rem, 1.6vw, 1.3rem);
          font-weight: 500;
          color: var(--hod-white);
          opacity: 0.82;
          margin-bottom: 18px;
        }
        .cs-feature__excerpt {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(0.98rem, 1.3vw, 1.08rem);
          font-weight: 300;
          line-height: 1.7;
          color: #5a5a5a;
          margin: 0 0 30px;
          max-width: 46ch;
        }
        .cs-feature__cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: 'DM Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--hod-white);
        }
        .cs-feature__arrow {
          display: inline-block;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        :global(.cs-feature:hover) .cs-feature__arrow {
          transform: translateX(6px);
        }
        @media (min-width: 900px) {
          :global(.cs-feature) {
            grid-template-columns: 1.3fr 1fr;
            min-height: 62vh;
          }
          .cs-feature__media {
            aspect-ratio: auto;
            height: 100%;
          }
        }
      `}</style>
    </motion.div>
  )
}

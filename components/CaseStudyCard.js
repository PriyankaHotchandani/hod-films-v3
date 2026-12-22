'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function CaseStudyCard({ study, index = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
    >
      <Link href={`/behind-the-work/${study.slug}`} className="cs-card" aria-label={`Read case study: ${study.title}`}>
        {/* Image */}
        <div className="cs-card__media">
          {study.heroImage ? (
            <Image
              src={study.heroImage}
              alt={study.title}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          ) : (
            <div className="cs-card__placeholder" />
          )}
        </div>

        {/* Body */}
        <div className="cs-card__body">
          <div className="cs-card__eyebrow">
            Behind the Work{study.category ? ` · ${study.category}` : ''}
          </div>

          <h3 className="cs-card__title">{study.title}</h3>

          {study.subtitle && <div className="cs-card__subtitle">{study.subtitle}</div>}

          {study.excerpt && <p className="cs-card__excerpt">{study.excerpt}</p>}

          <span className="cs-card__cta">
            Read case study
            <span className="cs-card__arrow" aria-hidden="true">→</span>
          </span>
        </div>
      </Link>

      <style jsx>{`
        :global(.cs-card) {
          display: flex;
          flex-direction: column;
          height: 100%;
          text-decoration: none;
          color: inherit;
          border-radius: 12px;
          overflow: hidden;
          background: var(--hod-gray);
          border: 1px solid rgba(10, 10, 10, 0.07);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.5s ease;
        }
        :global(.cs-card:hover) {
          transform: translateY(-4px);
          box-shadow: 0 20px 44px rgba(0, 0, 0, 0.1);
          border-color: rgba(10, 10, 10, 0.12);
        }
        .cs-card__media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: var(--hod-mid);
        }
        :global(.cs-card:hover) .cs-card__media :global(img) {
          transform: scale(1.04);
        }
        .cs-card__media :global(img) {
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cs-card__placeholder {
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, #1a2a4a 0%, #0d1520 100%);
        }
        .cs-card__body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 26px 26px 28px;
        }
        .cs-card__eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 0.64rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--hod-silver);
          margin-bottom: 14px;
        }
        .cs-card__title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(1.5rem, 2.4vw, 2rem);
          letter-spacing: 0.03em;
          line-height: 1.02;
          color: var(--hod-white);
          margin: 0 0 6px;
        }
        .cs-card__subtitle {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--hod-white);
          opacity: 0.8;
          margin-bottom: 12px;
        }
        .cs-card__excerpt {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.92rem;
          line-height: 1.6;
          color: var(--hod-silver);
          margin: 0 0 22px;
        }
        .cs-card__cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: auto;
          font-family: 'DM Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--hod-white);
        }
        .cs-card__arrow {
          display: inline-block;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        :global(.cs-card:hover) .cs-card__arrow {
          transform: translateX(5px);
        }
      `}</style>
    </motion.div>
  )
}

'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const testimonials = [
  {
    id: 1,
    quote:
      "Having known Mehul personally since 2024 and collaborated with House of Doshi Films since early 2026, I can confidently summarize his approach in two words: Character and Competence. Mehul is exceptionally skilled at his craft and backed by a highly efficient, reliable team. What truly sets them apart is their flawless execution — our interview films were delivered exactly on schedule. Just as importantly, Mehul has an incredible ability to put you at complete ease in front of the lens, transforming a standard recording into a natural, effortless conversation.",
    author: 'Parth Thakkar',
    title: 'Partner',
    company: 'PIFS Insurance Marketing LLP',
  },
  {
    id: 2,
    quote:
      'Working with you was such a smooth and enjoyable experience. You made us feel completely comfortable in front of the camera, which helped us be ourselves and made the entire podcast recording process effortless. Your professionalism and calming presence truly made all the difference!',
    author: 'Preksha Jain & Vaidehi Shethia',
    title: 'Hosts',
    company: 'Birds of a Feather Podcast',
  },
]

const AUTO_ADVANCE_MS = 9000

function ArrowButton({ direction, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="tst-arrow"
      style={{
        width: 52,
        height: 52,
        borderRadius: '50%',
        border: '1px solid rgba(10,10,10,0.18)',
        background: 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: 'var(--hod-white)',
        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        flexShrink: 0,
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        style={{ transform: direction === 'prev' ? 'scaleX(-1)' : 'none' }}
        aria-hidden="true"
      >
        <path
          d="M2 8h12M9 3l5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { margin: '-20%' })

  const count = testimonials.length
  const t = testimonials[active]

  const goTo = useCallback(
    (index) => setActive(((index % count) + count) % count),
    [count]
  )
  const next = useCallback(() => goTo(active + 1), [active, goTo])
  const prev = useCallback(() => goTo(active - 1), [active, goTo])

  // Gentle auto-advance — only while the section is on-screen and not paused.
  useEffect(() => {
    if (paused || !inView) return undefined
    const timer = setTimeout(next, AUTO_ADVANCE_MS)
    return () => clearTimeout(timer)
  }, [active, paused, inView, next])

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative scroll-mt-16 md:scroll-mt-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        background: 'var(--hod-black)',
        paddingTop: 'clamp(70px, 9vw, 130px)',
        paddingBottom: 'clamp(70px, 9vw, 130px)',
        paddingLeft: 'clamp(20px, 5vw, 80px)',
        paddingRight: 'clamp(20px, 5vw, 80px)',
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>

        {/* Eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            marginBottom: 'clamp(40px, 5vw, 64px)',
          }}
        >
          <span style={{ width: 28, height: 1, background: 'rgba(10,10,10,0.2)' }} />
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '0.68rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--hod-silver)',
            }}
          >
            Client Perspectives
          </span>
          <span style={{ width: 28, height: 1, background: 'rgba(10,10,10,0.2)' }} />
        </div>

        {/* Quote card */}
        <div style={{ position: 'relative', textAlign: 'center' }}>
          {/* Decorative quote mark */}
          <div
            aria-hidden="true"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(6rem, 12vw, 10rem)',
              lineHeight: 0.6,
              color: 'var(--hod-accent)',
              opacity: 0.22,
              marginBottom: 'clamp(4px, 1vw, 12px)',
              userSelect: 'none',
            }}
          >
            “
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 'clamp(1.3rem, 2.6vw, 2rem)',
                  fontWeight: 400,
                  lineHeight: 1.5,
                  letterSpacing: '-0.01em',
                  color: 'var(--hod-white)',
                  margin: 0,
                  maxWidth: '860px',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                }}
              >
                {t.quote}
              </blockquote>

              {/* Attribution */}
              <div style={{ marginTop: 'clamp(28px, 3.5vw, 44px)' }}>
                <div
                  style={{
                    width: 40,
                    height: 2,
                    background: 'var(--hod-accent)',
                    margin: '0 auto 20px',
                  }}
                />
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
                    letterSpacing: '0.06em',
                    color: 'var(--hod-white)',
                    lineHeight: 1.1,
                  }}
                >
                  {t.author}
                </div>
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--hod-silver)',
                    marginTop: '8px',
                  }}
                >
                  {t.title} · {t.company}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(20px, 4vw, 36px)',
            marginTop: 'clamp(44px, 5vw, 64px)',
          }}
        >
          <ArrowButton direction="prev" onClick={prev} label="Previous testimonial" />

          {/* Dot indicators */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {testimonials.map((item, i) => {
              const isActive = i === active
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  style={{
                    width: isActive ? 28 : 8,
                    height: 8,
                    borderRadius: '100px',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    background: isActive ? 'var(--hod-accent)' : 'rgba(10,10,10,0.18)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              )
            })}
          </div>

          <ArrowButton direction="next" onClick={next} label="Next testimonial" />
        </div>
      </div>

      <style jsx>{`
        .tst-arrow:hover {
          border-color: var(--hod-white) !important;
          background: var(--hod-white) !important;
          color: var(--hod-black) !important;
        }
      `}</style>
    </section>
  )
}

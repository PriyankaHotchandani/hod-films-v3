'use client'
import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import ContactCTA from '../../components/ContactCTA'
import FadeUp from '../../components/FadeUp'
import {
  caseStudies,
  getCaseStudy,
  youtubeId,
  cldVideo,
  cldPoster,
} from '../../data/caseStudies'

export async function getStaticPaths() {
  return {
    paths: caseStudies.map((c) => ({ params: { slug: c.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const study = getCaseStudy(params.slug)
  if (!study) return { notFound: true }
  return { props: { study } }
}

/* ---------- small building blocks ---------- */

function Paragraphs({ items, lead = false }) {
  if (!items || !items.length) return null
  return items.map((p, i) => (
    <p
      key={i}
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: lead ? 'clamp(1.1rem, 1.8vw, 1.3rem)' : 'clamp(1rem, 1.5vw, 1.12rem)',
        fontWeight: lead ? 400 : 300,
        lineHeight: lead ? 1.6 : 1.78,
        color: lead ? 'var(--hod-white)' : '#454545',
        margin: '0 0 1.1em',
        maxWidth: '68ch',
      }}
    >
      {p}
    </p>
  ))
}

function MediaBlock({ media }) {
  const items = Array.isArray(media) ? media : [media]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', margin: 'clamp(28px, 4vw, 44px) 0' }}>
      {items.map((m, i) =>
        m.type === 'video' ? (
          <figure key={i} style={{ margin: 0 }}>
            <video
              src={cldVideo(m.publicId)}
              poster={cldPoster(m.publicId)}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              aria-label={m.alt || ''}
              style={{
                width: '100%',
                display: 'block',
                borderRadius: '10px',
                background: '#000',
                boxShadow: '0 16px 40px rgba(0,0,0,0.14)',
              }}
            />
          </figure>
        ) : (
          <figure key={i} style={{ margin: 0 }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16 / 9',
                borderRadius: '10px',
                overflow: 'hidden',
                background: 'var(--hod-mid)',
                boxShadow: '0 16px 40px rgba(0,0,0,0.1)',
              }}
            >
              <Image
                src={m.src}
                alt={m.alt || ''}
                fill
                sizes="(max-width: 820px) 100vw, 760px"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </figure>
        )
      )}
    </div>
  )
}

function SectionBlock({ section }) {
  return (
    <FadeUp>
      <section style={{ marginBottom: 'clamp(48px, 6vw, 72px)' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '20px' }}>
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              color: 'var(--hod-accent)',
            }}
          >
            {section.n}
          </span>
          <h2
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)',
              letterSpacing: '0.03em',
              lineHeight: 1,
              color: 'var(--hod-white)',
              margin: 0,
            }}
          >
            {section.title}
          </h2>
        </div>

        <Paragraphs items={section.body} />

        {section.subsections &&
          section.subsections.map((sub, i) => (
            <div key={i} style={{ margin: '28px 0' }}>
              <h3
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 'clamp(1.05rem, 1.6vw, 1.22rem)',
                  fontWeight: 600,
                  color: 'var(--hod-white)',
                  margin: '0 0 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: '22px', height: '2px', background: 'var(--hod-accent)', display: 'inline-block' }}
                />
                {sub.title}
              </h3>
              <Paragraphs items={sub.body} />
            </div>
          ))}

        <Paragraphs items={section.outro} />

        {section.quote && (
          <blockquote
            style={{
              margin: 'clamp(28px, 4vw, 40px) 0',
              padding: '4px 0 4px 28px',
              borderLeft: '3px solid var(--hod-accent)',
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)',
              letterSpacing: '0.02em',
              lineHeight: 1.08,
              color: 'var(--hod-white)',
            }}
          >
            &ldquo;{section.quote}&rdquo;
          </blockquote>
        )}

        <Paragraphs items={section.bodyAfter} />

        {section.media && <MediaBlock media={section.media} />}
      </section>
    </FadeUp>
  )
}

function FilmBlock({ film }) {
  const id = youtubeId(film.youtubeUrl)
  return (
    <FadeUp>
      <section style={{ marginBottom: 'clamp(48px, 6vw, 72px)' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '20px' }}>
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              color: 'var(--hod-accent)',
            }}
          >
            &#9654;
          </span>
          <h2
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)',
              letterSpacing: '0.03em',
              lineHeight: 1,
              color: 'var(--hod-white)',
              margin: 0,
            }}
          >
            {film.label || 'The Final Film'}
          </h2>
        </div>
        {id ? (
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              borderRadius: '10px',
              overflow: 'hidden',
              background: '#000',
              boxShadow: '0 16px 40px rgba(0,0,0,0.14)',
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${id}`}
              title={film.label || 'The final film'}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          </div>
        ) : (
          <a href={film.youtubeUrl} target="_blank" rel="noopener noreferrer">
            Watch the final film &rarr;
          </a>
        )}
      </section>
    </FadeUp>
  )
}

function Credits({ credits }) {
  return (
    <FadeUp>
      <section style={{ marginBottom: 'clamp(40px, 5vw, 60px)' }}>
        <h2
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)',
            letterSpacing: '0.03em',
            lineHeight: 1,
            color: 'var(--hod-white)',
            margin: '0 0 28px',
          }}
        >
          The Team Behind the Film
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {credits.map((c, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr)',
                gap: '4px',
                padding: '16px 0',
                borderTop: '1px solid rgba(10,10,10,0.1)',
              }}
            >
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '0.68rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--hod-silver)',
                  marginBottom: '6px',
                }}
              >
                {c.role}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px' }}>
                {c.names.map((n, j) => (
                  <span
                    key={j}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 'clamp(1rem, 1.5vw, 1.12rem)',
                      fontWeight: 500,
                      color: 'var(--hod-white)',
                    }}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </FadeUp>
  )
}

/* ---------- page ---------- */

export default function CaseStudyDetail({ study }) {
  return (
    <>
      <Head>
        <title>{study.title} — Behind the Work — House of Doshi Films</title>
        <meta
          name="description"
          content={study.excerpt || `${study.title} — a House of Doshi Films case study.`}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
        <meta property="og:title" content={`${study.title} — Behind the Work`} />
        <meta property="og:description" content={study.excerpt || ''} />
        <meta property="og:type" content="article" />
        {study.heroImage && <meta property="og:image" content={study.heroImage} />}
      </Head>

      <Navigation />

      <main style={{ background: 'var(--hod-black)' }}>
        {/* Hero image */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(300px, 54vh, 620px)',
            background: 'var(--hod-mid)',
          }}
        >
          {study.heroImage && (
            <Image
              src={study.heroImage}
              alt={study.title}
              fill
              priority
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          )}
        </div>

        {/* Article */}
        <article
          style={{
            paddingTop: 'clamp(40px, 6vw, 72px)',
            paddingBottom: 'clamp(60px, 8vw, 110px)',
            paddingLeft: 'clamp(20px, 5vw, 40px)',
            paddingRight: 'clamp(20px, 5vw, 40px)',
          }}
        >
          <div style={{ maxWidth: '780px', margin: '0 auto' }}>
            <FadeUp>
              <Link
                href="/behind-the-work"
                className="btw-detail-back"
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
                  marginBottom: '28px',
                }}
              >
                <span aria-hidden="true">&larr;</span> All Case Studies
              </Link>
            </FadeUp>

            <FadeUp delay={0.05}>
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--hod-silver)',
                  marginBottom: '18px',
                }}
              >
                {study.category}
                {study.client ? ` \u00b7 ${study.client}` : ''}
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 'clamp(2.6rem, 6vw, 4.5rem)',
                  letterSpacing: '0.02em',
                  lineHeight: 0.98,
                  color: 'var(--hod-white)',
                  margin: 0,
                }}
              >
                {study.title}
              </h1>
            </FadeUp>

            {study.subtitle && (
              <FadeUp delay={0.14}>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                    fontWeight: 500,
                    color: 'var(--hod-white)',
                    opacity: 0.85,
                    margin: '16px 0 0',
                  }}
                >
                  {study.subtitle}
                </p>
              </FadeUp>
            )}

            {/* Divider */}
            <FadeUp delay={0.18}>
              <div
                style={{
                  height: '1px',
                  background: 'linear-gradient(to right, rgba(10,10,10,0.14), rgba(10,10,10,0.04))',
                  margin: 'clamp(32px, 4vw, 48px) 0',
                }}
              />
            </FadeUp>

            {/* Lead-in */}
            <FadeUp delay={0.1}>
              <div style={{ marginBottom: 'clamp(36px, 5vw, 60px)' }}>
                <Paragraphs items={study.intro} lead />
              </div>
            </FadeUp>

            {/* Narrative sections (with the final film after section 04) */}
            {study.sections.map((section) => (
              <div key={section.n}>
                <SectionBlock section={section} />
                {section.n === '04' && study.film && <FilmBlock film={study.film} />}
              </div>
            ))}

            {/* Credits */}
            {study.credits && <Credits credits={study.credits} />}

            {/* Closing */}
            <FadeUp>
              <div
                style={{
                  marginTop: 'clamp(24px, 4vw, 40px)',
                  paddingTop: 'clamp(28px, 4vw, 44px)',
                  borderTop: '1px solid rgba(10,10,10,0.1)',
                  textAlign: 'center',
                }}
              >
                {study.closingNote && (
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontStyle: 'italic',
                      fontSize: 'clamp(1rem, 1.6vw, 1.16rem)',
                      fontWeight: 300,
                      lineHeight: 1.7,
                      color: '#5a5a5a',
                      maxWidth: '54ch',
                      margin: '0 auto 24px',
                    }}
                  >
                    {study.closingNote}
                  </p>
                )}
                {study.closing && (
                  <div
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
                      letterSpacing: '0.04em',
                      color: 'var(--hod-accent)',
                    }}
                  >
                    {study.closing}
                  </div>
                )}
              </div>
            </FadeUp>

            {/* Footer nav */}
            <FadeUp>
              <div style={{ marginTop: 'clamp(40px, 6vw, 64px)', textAlign: 'center' }}>
                <Link
                  href="/behind-the-work"
                  className="btw-detail-back"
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
                  <span aria-hidden="true">&larr;</span> Back to all case studies
                </Link>
              </div>
            </FadeUp>
          </div>
        </article>

        <ContactCTA />
      </main>

      <Footer />

      <style jsx>{`
        :global(.btw-detail-back:hover) {
          color: var(--hod-white) !important;
        }
      `}</style>
    </>
  )
}

'use client'
import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const CLOUDINARY_VIDEO_BASE = 'https://res.cloudinary.com/drmwtarrs/video/upload'

// Returns a Cloudinary delivery URL sized for the current viewport.
export function buildVideoSrc(publicId, width) {
  return `${CLOUDINARY_VIDEO_BASE}/w_${width},q_auto,f_auto/${publicId}`
}

// Tracks viewport width and returns the right video resolution.
export function useResponsiveVideoWidth() {
  const [width, setWidth] = useState(1600) // default desktop-first for SSR

  useEffect(() => {
    function pickWidth() {
      const w = window.innerWidth
      if (w <= 767) return 720
      if (w <= 1279) return 1080
      return 1600
    }
    setWidth(pickWidth())

    function handleResize() {
      setWidth(pickWidth())
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return width
}

export function ProjectCard({ project, isHovered, onMouseEnter, onMouseLeave }) {
  const videoRef = useRef(null)
  const videoWidth = useResponsiveVideoWidth()
  const videoSrc = project.videoId ? buildVideoSrc(project.videoId, videoWidth) : null

  const handleMouseEnter = useCallback(() => {
    onMouseEnter()
    if (videoRef.current && videoSrc) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => { })
    }
  }, [onMouseEnter, videoSrc])

  const handleMouseLeave = useCallback(() => {
    onMouseLeave()
    if (videoRef.current && videoSrc) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [onMouseLeave, videoSrc])

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{ flexGrow: isHovered ? 2.2 : 1 }}
      transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        flexBasis: 0,
        flexShrink: 1,
        minWidth: 0,
        position: 'relative',
        borderRadius: '10px',
        overflow: 'hidden',
      }}
    >
      <a
        href={project.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${project.title} on YouTube`}
        style={{ display: 'block', position: 'relative', width: '100%', height: '100%' }}
      >

        {/* ── Layer 1: Static image (always visible by default) ── */}
        <motion.div
          animate={{ opacity: (isHovered && videoSrc) ? 0 : 1 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          style={{ position: 'absolute', inset: 0, background: project.bgGradient }}
        >
          {project.imageSrc ? (
            <Image
              src={project.imageSrc}
              alt={project.title}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              priority={project.id <= 2}
            />
          ) : (
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.13)',
                textAlign: 'center',
                padding: '0 20px',
                lineHeight: 1.8,
              }}>
                {project.assetLabel}
              </span>
            </div>
          )}
        </motion.div>

        {/* ── Layer 2: Video — crossfades in on hover, fades out on leave ── */}
        {videoSrc && (
          <motion.video
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            loop
            muted
            playsInline
            poster={project.imageSrc || undefined}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        )}

        {/* ── Layer 3: Permanent bottom gradient scrim for text legibility ── */}
        <div style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: '60%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }} />

        {/* ── Layer 4: Title — top-centre, always visible ── */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '28px',
          paddingBottom: '40px',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 100%)',
          pointerEvents: 'none',
        }}>
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(1.3rem, 2.2vw, 2rem)',
            letterSpacing: '0.08em',
            color: 'rgba(255,255,255,1)',
            lineHeight: 1,
            textAlign: 'center',
            textShadow: '0 2px 16px rgba(0,0,0,0.8)',
          }}>
            {project.title}
          </span>
        </div>

        {/* ── Layer 5: Info — tag, description ── */}
        <motion.div
          animate={{ y: isHovered ? 0 : 4 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0,
            zIndex: 4,
            padding: '0 24px 26px',
            pointerEvents: 'none',
          }}
        >
          {/* Tag / status pill */}
          <div style={{ marginBottom: '14px' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: '32px',
              padding: '0 14px',
              borderRadius: '100px',
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              fontFamily: "'DM Mono', monospace",
              fontSize: '13px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,1)',
              whiteSpace: 'nowrap',
            }}>
              {!project.available ? 'In Production' : project.tags[0]}
            </span>
          </div>

          {/* Description */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '20px',
          }}>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '16px',
              fontWeight: '400',
              lineHeight: 1.5,
              color: 'rgba(255,255,255,0.95)',
              margin: 0,
              flex: 1,
              minWidth: 0,
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              WebkitLineClamp: isHovered ? 6 : 1,
              transition: 'all 0.3s ease',
            }}>
              {project.description}
            </p>
          </div>
        </motion.div>

      </a>
    </motion.div>
  )
}

export function SquareRow({ rowProjects }) {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: 0,
      paddingBottom: 'calc(50% - 6px)',
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        gap: '12px',
        overflow: 'hidden',
      }}>
        {rowProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isHovered={hoveredId === project.id}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
          />
        ))}
      </div>
    </div>
  )
}

export function MobileCard({ project }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)

  const videoSrc = project.videoId ? buildVideoSrc(project.videoId, 720) : null

  const isCardInView = useInView(cardRef, { once: true, margin: '-40px' })
  const isVideoInView = useInView(cardRef, { amount: 0.5 })

  useEffect(() => {
    if (videoRef.current && videoSrc) {
      if (isVideoInView) {
        videoRef.current.play().catch(() => { })
      } else {
        videoRef.current.pause()
      }
    }
  }, [isVideoInView, videoSrc])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      animate={isCardInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <a
        href={project.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${project.title} on YouTube`}
        style={{
          display: 'block',
          borderRadius: '10px',
          overflow: 'hidden',
          background: project.bgGradient,
          position: 'relative',
          aspectRatio: '1 / 1',
        }}
      >

        {/* ── Layer 1: Image (Fades out when video plays) ── */}
        <motion.div
          animate={{ opacity: isVideoInView && videoSrc ? 0 : 1 }}
          transition={{ duration: 0.5 }}
          style={{ position: 'absolute', inset: 0 }}
        >
          {project.imageSrc ? (
            <Image src={project.imageSrc} alt={project.title} fill style={{ objectFit: 'cover' }} />
          ) : (
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{
                fontFamily: "'DM Mono', monospace", fontSize: '9px', letterSpacing: '0.22em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.12)', padding: '0 20px', textAlign: 'center'
              }}>
                {project.assetLabel}
              </span>
            </div>
          )}
        </motion.div>

        {/* ── Layer 2: Video Player (Autoplays on scroll) ── */}
        {videoSrc && (
          <motion.video
            ref={videoRef}
            src={videoSrc}
            loop
            muted
            playsInline
            preload="none"
            poster={project.imageSrc || undefined}
            animate={{ opacity: isVideoInView ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center',
            }}
          />
        )}

        {/* ── Layer 3: Protective Bottom Gradient ── */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 45%, transparent 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }} />

        {/* ── Layer 4: Text Content ── */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          zIndex: 3, padding: '24px 20px',
          display: 'flex', flexDirection: 'column', gap: '14px',
          pointerEvents: 'none',
        }}>
          {/* Title */}
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(1.8rem, 6vw, 2.2rem)',
            letterSpacing: '0.05em',
            color: 'rgba(255,255,255,0.95)',
            lineHeight: 1.05,
            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
          }}>
            {project.title}
          </span>

          {/* Tags */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', height: '26px', padding: '0 12px',
              borderRadius: '100px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)',
              fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.12em',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)',
            }}>
              {!project.available ? 'In Production' : project.tags[0]}
            </span>
          </div>
        </div>

      </a>
    </motion.div>
  )
}

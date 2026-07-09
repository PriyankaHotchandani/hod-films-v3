'use client'
import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const CLOUDINARY_VIDEO_BASE = 'https://res.cloudinary.com/drmwtarrs/video/upload'

// Returns a Cloudinary delivery URL sized for the current viewport.
// Mobile gets a much lighter file; desktop gets the full 1600px version.
function buildVideoSrc(publicId, width) {
  return `${CLOUDINARY_VIDEO_BASE}/w_${width},q_auto,f_auto/${publicId}`
}

// Tracks viewport width and returns the right video resolution.
// 720px on phones, 1080px on tablets, 1600px on desktop.
function useResponsiveVideoWidth() {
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

const projects = [
  {
    id: 1,
    title: 'Sahir Library Tour',
    tags: ['Real Estate, Walkthrough, Corporate'],
    description: 'From a blank canvas to cinematic execution in 20 days. When tasked with showcasing an upcoming library, we built the vision from the ground up—developing the concepts, shaping the narrative, and delivering the final visuals to communicate the true physical and philosophical impact of the space.',
    year: '2024',
    available: true,
    videoId: 'hod/hypercuts/Sahir.mp4',
    imageSrc: 'https://res.cloudinary.com/drmwtarrs/image/upload/w_1600,f_auto,q_auto/hod/thumbnails/SAHIR.png',
    assetLabel: '[ Sahir Library Tour — Key Art ]',
    youtubeUrl: 'https://youtu.be/0KrjAAkmcTY?si=1sqauh_z1sKK80r',
    bgGradient: 'linear-gradient(160deg, #12192e 0%, #1a2a4a 45%, #0d1520 100%)',
    accentRgb: '100, 140, 220',
  },
  {
    id: 2,
    title: 'K J Somaiya Hospital & Medical Research Centre',
    tags: ['Social Media & Website Coverage'],
    description: 'In the healthcare sector, presentation and trust go hand in hand. A hospital needs to project absolute confidence to its patients. We spent three days on site at K J Somaiya Hospital and Medical Research Centre. We carefully staged and filmed their unique healthcare services in action. The final assets gave them exactly what they needed to build a stronger brand presence across their website and social media.',
    year: '2024',
    available: true,
    videoId: 'hod/hypercuts/Ayurvihar.mp4',
    imageSrc: 'https://res.cloudinary.com/drmwtarrs/image/upload/w_1600,f_auto,q_auto/hod/thumbnails/AYURVIHAR.png',
    assetLabel: '[ K J Somaiya Hospital & Medical Research Centre — Key Art ]',
    youtubeUrl: 'https://www.youtube.com/watch?v=yoJhDhiGlTI',
    bgGradient: 'linear-gradient(160deg, #1a0808 0%, #2d1010 45%, #120606 100%)',
    accentRgb: '200, 80, 60',
  },
  {
    id: 3,
    title: 'Take Two - KJSIM',
    tags: ['Documentary, Interview Films'],
    description: 'Two years ago, KJSIM launched their Transforming Together initiative. As those same students prepared to graduate, the goal was to document their actual growth. We spent three days conducting deep, detailed interviews with over ten students. Their honest experiences shaped ten distinct twenty minute episodes. The result is a series built entirely on real voices and authentic stories of personal transformation.',
    year: '2023',
    available: true,
    videoId: 'hod/hypercuts/TAKE_TWO.mp4',
    imageSrc: 'https://res.cloudinary.com/drmwtarrs/image/upload/w_1600,f_auto,q_auto/hod/thumbnails/TAKE_TWO.png',
    assetLabel: '[ Take Two - KJSIM — Key Art ]',
    youtubeUrl: 'https://youtube.com/playlist?list=PL1_FNO_sdTfjZE4CwZLD5hlT_cwIO0jer&si=lKXcdeHm9CG8QA_4',
    bgGradient: 'linear-gradient(160deg, #1e1506 0%, #2e200a 45%, #160f04 100%)',
    accentRgb: '212, 175, 55',
  },
  {
    id: 4,
    title: 'Maniyaara',
    tags: ['Music Video, Brand Film'],
    description: 'If you are a school of music and performing arts, the best way to advertise is to show exactly what you do. We decided a full music video was the perfect format. We wrapped production in two days and delivered the final cut in ten. That is how Maniyaara was born.',
    year: '2023',
    available: true,
    videoId: 'hod/hypercuts/MAYA.mp4',
    imageSrc: 'https://res.cloudinary.com/drmwtarrs/image/upload/w_1600,f_auto,q_auto/v1781606725/hod/thumbnails/MAYA.jpg',
    assetLabel: '[ Maniyaara - Maya Somaiya School of Music & Performing Arts — Key Art ]',
    youtubeUrl: 'https://youtu.be/410Gm4kKYO4?si=_GisYeLcerdVXSFP',
    bgGradient: 'linear-gradient(160deg, #060612 0%, #0d0d28 45%, #08080f 100%)',
    accentRgb: '120, 100, 240',
  },
  {
    id: 5,
    title: 'Unleash Potential',
    tags: ['Brand Film, Action Trailer'],
    description: 'We got the call on January 12th with a strict deadline. The opening event was on the 26th, and the client trusted us to deliver. Eight days later, the final cut was approved and ready to screen. We created a purely visual story without dialogue. It combined energetic action shots with clear infrastructure establishment. It was a high stakes sprint that resulted in a lasting brand film and a very happy client.',
    year: '2022',
    available: true,
    videoId: 'hod/hypercuts/SSA.mp4',
    imageSrc: 'https://res.cloudinary.com/drmwtarrs/image/upload/w_1600,f_auto,q_auto/hod/thumbnails/SSA.png',
    assetLabel: '[ Unleash Potential - Somaiya Sports Academy — Key Art ]',
    youtubeUrl: 'https://youtu.be/qOXPHShs0LM?si=LMXPVpcG2xpP_aT2',
    bgGradient: 'linear-gradient(160deg, #0f1510 0%, #1a2418 45%, #0a0f0b 100%)',
    accentRgb: '90, 170, 100',
  },
  {
    id: 6,
    title: 'Podcasts',
    tags: ['Conversational Films'],
    description: 'Sometimes you just need the right partner to help get your voice out there. Our podcast production service is built to handle exactly that. A dedicated content producer helps structure your episodes. Then, our technical crew steps in to record everything cleanly. Finally, our editors shape the raw audio and video into a polished package ready for the world.',
    year: '2025',
    available: true,
    videoId: 'hod/hypercuts/PODCASTS.mp4',
    imageSrc: 'https://res.cloudinary.com/drmwtarrs/image/upload/w_1600,f_auto,q_auto/hod/thumbnails/PODCASTS.png',
    assetLabel: '[ Podcasts — Key Art ]',
    youtubeUrl: 'https://youtu.be/tXIwwiZ4I7k?si=7sd36272V33jAmLa',
    bgGradient: 'linear-gradient(160deg, #10100f 0%, #1a1a18 45%, #0c0c0b 100%)',
    accentRgb: '180, 180, 170',
  },
  {
    id: 7,
    title: 'Logo Reveal — International University Sports Federation',
    tags: ['Advertisement'],
    description: 'The brief was simple: build intrigue and reveal the logo. We knew nothing captures attention quite like raw human awe. Using genuine expressions as our foundation, we designed a sequence where the core elements of the logo tear across the cityscape, assembling only at the very climax. From the first conceptual sketch to the final frame of animation, we delivered a launch that made people look up.',
    year: '2026',
    available: true,
    videoId: 'hod/hypercuts/FISU_LOGO_REVEAL.mp4',
    imageSrc: 'https://res.cloudinary.com/drmwtarrs/image/upload/w_1600,f_auto,q_auto/hod/thumbnails/FISU_LOGO_REVEAL.png',
    assetLabel: '[ Logo Reveal — International University Sports Federation — Key Art ]',
    youtubeUrl: 'https://www.instagram.com/reel/DZzuNytkYdO/?utm_source=ig_web_button_share_sheet',
    bgGradient: 'linear-gradient(160deg, #10100f 0%, #1a1a18 45%, #0c0c0b 100%)',
    accentRgb: '180, 180, 170',
  },
  {
    id: 8,
    title: 'Doing Business with India',
    tags: ['Documentary, Experience Film'],
    description: 'When 25+ students from the University of Ludwigshafen, Germany, arrived for a 15-day deep dive into Indian business, we did not want to shoot a standard corporate recap. We wanted to tell their story from the inside. Our approach was total immersion: we embedded a two-person crew directly with the delegation. We spent time bonding with them, understanding their journey, and only once that trust was built did we point the cameras. The result is a genuine, human-centric documentary film designed to inspire future cross-cultural programs.',
    year: '2025',
    available: true,
    videoId: 'hod/hypercuts/DOING_BUSINESS_WITH_INDIA.mp4',
    imageSrc: 'https://res.cloudinary.com/drmwtarrs/image/upload/w_1600,f_auto,q_auto/hod/thumbnails/DOING_BUSINESS_WITH_INDIA.png',
    assetLabel: '[ Doing Business with India — Key Art ]',
    youtubeUrl: 'https://www.youtube.com/watch?v=OjnIk71b2yc',
    bgGradient: 'linear-gradient(160deg, #10100f 0%, #1a1a18 45%, #0c0c0b 100%)',
    accentRgb: '180, 180, 170',
  },
]

function ProjectCard({ project, isHovered, onMouseEnter, onMouseLeave }) {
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
            /* Placeholder — remove once imageSrc is populated */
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

        {/* ── Layer 5: Info — tag, description (Explore Button Removed) ── */}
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

function GridRow({ rowProjects }) {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      overflow: 'hidden',
      width: '100%',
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
  )
}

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

function MobileCard({ project }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)

  const videoSrc = project.videoId ? buildVideoSrc(project.videoId, 720) : null

  // Fade-in animation for the card itself
  const isCardInView = useInView(cardRef, { once: true, margin: '-40px' })

  // Video playback trigger: Checks if at least 50% of the card is visible on screen
  const isVideoInView = useInView(cardRef, { amount: 0.5 })

  // Automatically play or pause the video based on scroll position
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

        {/* ── Layer 4: Text Content (Stacked safely at the bottom) ── */}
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

export default function FeaturedWork() {
  const rows = []
  for (let i = 0; i < projects.length; i += 2) {
    rows.push(projects.slice(i, i + 2))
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

        {/* ── Desktop: 3 rows × 2 columns accordion ── */}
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

        .view-all-link { display: inline-block; }
        @media (max-width: 640px) {
          .view-all-link { display: none !important; }
        }
      `}</style>
    </section>
  )
}

function SquareRow({ rowProjects }) {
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
'use client'

export default function Footer() {
  return (
    <footer
      className="py-10 px-8 md:px-16 lg:px-20 overflow-hidden"
      style={{
        background: 'var(--hod-mid)',
        borderTop: '1px solid rgba(10,10,10,0.12)',
        boxShadow: 'inset 0 14px 22px -16px rgba(10,10,10,0.22)',
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">

        {/* Logo / Brand */}
        <div className="mb-4 mt-4">
          <div
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.2em', fontSize: '1.8rem' }}
            className="text-hod-white"
          >
            HOUSE OF DOSHI
          </div>
          <div className="section-label mt-1" style={{ letterSpacing: '0.4em', fontSize: '0.65rem' }}>
            FILMS
          </div>
        </div>

        <p className="text-hod-silver text-sm leading-relaxed font-light max-w-sm mb-10" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Premium film production. Mumbai-based, globally minded.
        </p>

        {/* Divider */}
        <div className="hod-divider w-full max-w-3xl mb-6" />

        {/* Bottom row */}
        <div className="section-label" style={{ fontSize: '0.58rem' }}>
          © {new Date().getFullYear()} House of Doshi Films. All rights reserved.
        </div>

        {/* Giant watermark text */}
        <div className="mt-8 w-full flex justify-center">
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(4rem, 12vw, 10rem)',
              letterSpacing: '0.03em',
              lineHeight: 0.8,
              color: 'rgba(10,10,10,0.04)',
              userSelect: 'none',
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            HOD FILMS
          </div>
        </div>

      </div>
    </footer>
  )
}
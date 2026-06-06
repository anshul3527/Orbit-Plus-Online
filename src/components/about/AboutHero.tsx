'use client'

export default function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 bg-white overflow-hidden">
      {/* Subtle background mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-full"
          style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.06) 0%, transparent 70%)',
          }}
        />
        <div className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(#1d4ed8 1px, transparent 1px), linear-gradient(to right, #1d4ed8 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 mb-6 text-sm text-slate-500">
          <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-blue-600 font-medium">About Us</span>
        </div>

        <h1
          className="text-5xl lg:text-7xl font-bold text-slate-900 mb-4"
          style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}
        >
          About <span className="gradient-text">Us</span>
        </h1>

        <p className="text-slate-500 text-lg max-w-xl mx-auto">
          Discover who we are, what we stand for, and why thousands of students trust Orbit Plus.
        </p>
      </div>

      {/* Bottom divider line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
    </section>
  )
}

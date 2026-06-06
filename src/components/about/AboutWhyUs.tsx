'use client'

import { useEffect, useRef } from 'react'
import { LiveGroupClassIllustration } from '@/components/illustrations/CoachingIllustrations'

export default function AboutWhyUs() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-why').forEach((el, i) => {
              setTimeout(() => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 120)
            })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 relative overflow-hidden"
      id="why-us"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(to right, white 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 items-stretch min-h-[600px]">

          {/* Left – image */}
          <div
            className="reveal-why relative flex items-stretch"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
          >
            <div className="w-full border-r border-white/10 relative overflow-hidden">
              <div className="absolute inset-0">
                <LiveGroupClassIllustration />
              </div>
            </div>
          </div>

          {/* Right – content */}
          <div className="py-20 px-8 lg:px-14 flex flex-col justify-center gap-6">
            <div
              className="reveal-why"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
            >
              <span className="text-xs font-bold tracking-widest uppercase text-sky-400">Why Choose Us</span>
            </div>

            <h2
              className="reveal-why text-4xl lg:text-5xl font-bold text-white"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease', fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}
            >
              Learn More Skills,{' '}
              <span className="text-sky-300">Be More Competitive</span>
            </h2>

            {/* Key points */}
            <div
              className="reveal-why grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
            >
              {[
                '1:1 Mentorship by our educators',
                'Weekly Progress Tracking',
                '75% Board Marks Guarantee',
                'Ex-Allen, Aakash & Resonance Faculty',
                'Real NCERT Foundation Focus',
                '600+ Hours of Classes',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-xl bg-sky-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-sky-400/30 transition-colors">
                    <svg className="w-4 h-4 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-white/85 text-sm font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

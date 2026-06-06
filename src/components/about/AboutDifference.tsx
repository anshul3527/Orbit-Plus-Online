'use client'

import { useEffect, useRef } from 'react'

const rows = [
  { others: 'Random teacher rotation',    us: 'Permanent faculty team' },
  { others: 'Large batches',              us: '1:1 and 1:5 personalized formats' },
  { others: 'Focus on toppers only',      us: 'We mentor every student' },
  { others: 'Generic mock tests',         us: 'Weekly structured testing system' },
  { others: 'Dummy school tie-ups',       us: 'Full support for all major boards' },
]

export default function AboutDifference() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-diff').forEach((el, i) => {
              setTimeout(() => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 80)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-white" id="difference">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="reveal-diff mb-3"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
          >
            <span className="section-label">Our Advantage</span>
          </div>
          <h2
            className="reveal-diff text-4xl lg:text-5xl font-bold text-slate-900"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease', fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}
          >
            What Makes{' '}
            <span className="gradient-text">Us Different</span>
          </h2>
        </div>

        {/* Comparison table */}
        <div
          className="reveal-diff rounded-3xl overflow-hidden border border-blue-100 shadow-lg"
          style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
        >
          {/* Header row */}
          <div className="grid grid-cols-2 bg-blue-600">
            <div className="px-8 py-5 text-center">
              <div className="flex items-center justify-center gap-2 text-white/70 font-semibold text-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Others
              </div>
            </div>
            <div className="px-8 py-5 text-center border-l border-white/20">
              <div className="flex items-center justify-center gap-2 text-white font-bold text-sm">
                <svg className="w-5 h-5 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Orbit Plus
              </div>
            </div>
          </div>

          {/* Data rows */}
          {rows.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-2 ${i % 2 === 0 ? 'bg-white' : 'bg-blue-50/50'} hover:bg-blue-50 transition-colors duration-200`}
            >
              {/* Others col */}
              <div className="px-8 py-5 border-b border-blue-100 flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <span className="text-slate-500 text-sm">{row.others}</span>
              </div>

              {/* Us col */}
              <div className="px-8 py-5 border-b border-blue-100 border-l border-blue-100 flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-slate-900 font-semibold text-sm">{row.us}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="reveal-diff mt-12 text-center"
          style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
        >
          <p className="text-slate-500 mb-6">Ready to experience the Orbit Plus difference?</p>
          <a href="/contact" className="btn-primary inline-flex">
            Book a Free Demo Class
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

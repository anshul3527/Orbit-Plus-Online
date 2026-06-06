'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

const testimonials = [
  {
    name: 'Rohan P',
    year: '2025',
    type: 'JEE Aspirant',
    quote: 'Physics clicked completely — scored 100 percentile in JEE Physics at Orbit Plus!',
    rating: 4.5,
    color: 'from-blue-500 to-blue-700',
    initials: 'RP',
  },
  {
    name: 'Rahul S',
    year: '2023',
    type: 'NEET Aspirant',
    quote: 'My mentor made Mechanics crystal clear. Scored 150/180 in NEET Physics! Orbit Plus changed everything.',
    rating: 4.5,
    color: 'from-sky-500 to-blue-600',
    initials: 'RS',
  },
  {
    name: 'Sameer N',
    year: '2022',
    type: 'JEE Aspirant',
    quote: 'Got 94% in boards despite weak base — all credit to the 1:1 mentoring.',
    rating: 4.5,
    color: 'from-blue-700 to-indigo-700',
    initials: 'SN',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= Math.floor(rating) ? 'text-amber-400' : star - 0.5 <= rating ? 'text-amber-300' : 'text-slate-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-test').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fadeInUp')
                ;(el as HTMLElement).style.opacity = '1'
              }, i * 120)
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
    <section ref={sectionRef} className="py-24 bg-blue-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="reveal-test opacity-0 mb-3">
              <span className="section-label">Testimonial</span>
            </div>
            <h2 className="reveal-test opacity-0 text-4xl lg:text-5xl font-bold text-slate-900" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
              What Our Students Say
            </h2>
          </div>
          <Link href="/testimonials" className="reveal-test opacity-0 hidden md:inline-flex text-blue-600 font-semibold hover:text-blue-800 transition-colors items-center gap-2">
            View More
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="reveal-test opacity-0 bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col border border-blue-100"
            >
              {/* Quote mark */}
              <div className="text-6xl leading-none text-blue-100 font-serif mb-2">"</div>

              {/* Avatar + Name */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.year}</div>
                </div>
              </div>

              {/* Quote */}
              <p className="text-slate-700 leading-relaxed text-sm flex-1 mb-4">
                "{t.quote}"
              </p>

              {/* Divider */}
              <div className="h-px bg-blue-100 mb-4"></div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-500 text-xs">
                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  {t.type}
                </div>
                <StarRating rating={t.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

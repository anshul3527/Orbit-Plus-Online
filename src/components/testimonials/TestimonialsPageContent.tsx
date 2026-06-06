'use client'

import { useEffect, useRef } from 'react'

const testimonials = [
  {
    name: 'Rohan P',
    year: '2025',
    type: 'JEE Aspirant',
    quote: 'Physics finally clicked for me — scored 100 percentile in JEE Physics at Orbit Plus!',
    rating: 4.5,
    initials: 'RP',
    color: 'from-teal-500 to-teal-700',
  },
  {
    name: 'Rahul S',
    year: '2023',
    type: 'NEET Aspirant',
    quote: 'My mentor made Mechanics and Optics easy — got 170 in NEET Physics!',
    rating: 4.5,
    initials: 'AM',
    color: 'from-orange-500 to-orange-700',
  },
  {
    name: 'Arjun K',
    year: '2023',
    type: 'JEE Aspirant',
    quote: 'The personalised mentorship helped me clear JEE with flying colors and get into my dream college.',
    rating: 4.5,
    initials: 'AK',
    color: 'from-teal-600 to-blue-700',
  },
  {
    name: 'Mansi V',
    year: '2022',
    type: 'JEE Aspirant',
    quote: 'Got 94% in boards despite weak base — all credit to the 1:1 mentoring.',
    rating: 4.5,
    initials: 'MV',
    color: 'from-orange-400 to-red-600',
  },
  {
    name: 'Rahul D',
    year: '2025',
    type: 'JEE Aspirant',
    quote: 'Scored 99.8 percentile in NEET Chemistry, all credits to Shubham Sir\'s guidance.',
    rating: 4.5,
    initials: 'RD',
    color: 'from-teal-500 to-cyan-700',
  },
  {
    name: 'Neha S',
    year: '2025',
    type: 'NEET Aspirant',
    quote: 'Shubham Sir\'s mentorship helped me improve my Chemistry from average to top rank!',
    rating: 4.5,
    initials: 'NS',
    color: 'from-orange-500 to-amber-600',
  },
  {
    name: 'Sameer N',
    year: '2023',
    type: 'NEET Aspirant',
    quote: 'The way Physics derivations are explained here — I finally stopped mugging and started understanding.',
    rating: 4.5,
    initials: 'SN',
    color: 'from-teal-600 to-teal-800',
  },
  {
    name: 'Karan V',
    year: '2025',
    type: 'JEE Aspirant',
    quote: 'Weekly tests and feedback helped me track progress and stay on course.',
    rating: 4.5,
    initials: 'KV',
    color: 'from-blue-500 to-teal-600',
  },
  {
    name: 'Meera P',
    year: '2025',
    type: 'JEE Aspirant',
    quote: 'Shubham Sir\'s strategy sessions helped me balance board exams and entrance prep.',
    rating: 4.5,
    initials: 'MP',
    color: 'from-orange-500 to-orange-700',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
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

function TestimonialCard({ t, index }: { t: typeof testimonials[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            if (ref.current) {
              ref.current.style.opacity = '1'
              ref.current.style.transform = 'translateY(0)'
            }
          }, (index % 3) * 100)
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [index])

  return (
    <div
      ref={ref}
      className="bg-blue-50 rounded-3xl p-6 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-blue-100"
      style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease' }}
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-md`}>
          {t.initials}
        </div>
        <div>
          <div className="font-bold text-slate-900 text-base">{t.name}</div>
        </div>
      </div>

      {/* Quote */}
      <p className="text-slate-700 text-sm leading-relaxed flex-1">
        "{t.quote}" – {t.name.split(' ')[0]} {t.name.split(' ')[1]?.[0]}., {t.year}
      </p>

      {/* Divider */}
      <div className="h-px bg-blue-200" />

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
  )
}

export default function TestimonialsPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.06) 0%, transparent 70%)' }} />
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(#1d4ed8 1px, transparent 1px), linear-gradient(to right, #1d4ed8 1px, transparent 1px)', backgroundSize: '60px 60px' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6 text-sm text-slate-500">
            <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-400">Resources</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-blue-600 font-medium">Testimonials</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-4" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
            <span className="gradient-text">Testimonial</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Real stories from students who transformed their results with Orbit Plus.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      </section>

      {/* Cards grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} t={t} index={i} />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <p className="text-slate-500 mb-5">Ready to write your own success story?</p>
            <a href="/contact" className="btn-primary inline-flex">
              Book a Free Demo Class
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

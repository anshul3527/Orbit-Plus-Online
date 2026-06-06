'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 100)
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
    <section ref={sectionRef} className="relative min-h-screen pt-28 overflow-hidden bg-white">
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(59,130,246,0.07) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(14,165,233,0.05) 0%, transparent 50%)' }} className="absolute inset-0" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — Content */}
          <div className="flex flex-col gap-6">
            <div className="reveal" style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}>
              <span className="section-label">Welcome to Orbit Plus</span>
            </div>

            <h1
              className="reveal text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease', fontFamily: 'var(--font-sans)', lineHeight: '1.15', paddingBottom: '0.1em' }}
            >
              Unlock Your{' '}
              <span className="gradient-text">Potential</span>{' '}
              with India's Most Trusted Physics Educators
            </h1>

            <p
              className="reveal text-lg text-slate-600 leading-relaxed max-w-lg"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
            >
              Join 3,000+ students who've cracked JEE &amp; NEET with personalised 1:1 guidance from our expert faculty — ex-Allen, Aakash &amp; Resonance — with 12+ years of trusted teaching.
            </p>

            <div
              className="reveal flex flex-wrap gap-4"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
            >
              <Link href="/courses" className="btn-primary">
                Start Learning
              </Link>
              <Link href="/contact" className="btn-outline-blue">
                Free Demo Class
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Social proof */}
            <div
              className="reveal flex items-center gap-4"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
            >
              <div className="flex -space-x-3">
                {['👨‍🎓', '👩‍🎓', '👨‍🏫', '👩‍🔬'].map((emoji, i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 border-2 border-white flex items-center justify-center text-base shadow-md">
                    {emoji}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">12+ years · 3,000+ students mentored</p>
              </div>
            </div>
          </div>

          {/* Right — Big classroom photo fills entire right column */}
          <div className="reveal flex flex-col gap-4" style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}>

            {/* Large photo — takes full height of right column */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl w-full" style={{ height: '480px' }}>
              <Image
                src="/images/online-coaching-boy.jpg"
                alt="Physics class at Orbit Plus — students with teacher at whiteboard"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 650px"
                priority
              />
            </div>

            {/* Blue guidance banner — full width below photo, like screenshot 3 */}
            <div className="w-full rounded-2xl bg-blue-700 px-6 py-5 flex items-center gap-5 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-base leading-snug">Get guidance from our team of educators</p>
                <p className="text-blue-200 text-sm mt-0.5">Focused, high-impact courses for JEE, NEET, and Board excellence.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

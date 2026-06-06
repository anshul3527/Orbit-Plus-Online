'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-about').forEach((el, i) => {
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

  const badges = [
    { icon: '🏆', label: 'Best Online Course' },
    { icon: '🎖️', label: 'Most Qualified Teachers of Kota' },
    { icon: '🎯', label: 'Mentored 3,000+ Students & Achievers' },
  ]

  const features = [
    { bold: 'Top Educators', rest: ' from Kota' },
    { bold: 'Designed with results', rest: ' in mind' },
    { bold: 'Trusted by 3000+', rest: ' Students' },
    { bold: "Kota's proven", rest: ' teaching methodology' },
  ]

  return (
    <section ref={sectionRef} className="py-24 bg-[#f8faff]" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Online class photo */}
          <div
            className="reveal-about flex flex-col gap-4"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
          >
            {/* Main image — full, no crop */}
            <div className="relative rounded-3xl overflow-hidden max-w-lg mx-auto lg:mx-0 shadow-2xl w-full">
              <Image
                src="/images/online-coaching-girl.jpg"
                alt="Student attending online Physics session at Orbit Plus"
                width={600}
                height={450}
                className="object-cover w-full h-auto"
                sizes="(max-width: 768px) 100vw, 560px"
              />
            </div>

            {/* Stats strip below image */}
            <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0 w-full">
              {badges.map((badge, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl px-3 py-3 shadow-md border border-blue-50 flex flex-col items-center gap-1.5 text-center"
                >
                  <span className="text-2xl">{badge.icon}</span>
                  <span className="text-xs font-semibold text-slate-700 leading-tight">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Content */}
          <div className="flex flex-col gap-5">
            <div className="reveal-about" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}>
              <span className="section-label">About Us</span>
            </div>

            <h2
              className="reveal-about text-4xl lg:text-5xl font-bold text-slate-900"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease', fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}
            >
              Personalized Coaching,{' '}
              <span className="gradient-text">Proven Results</span>
            </h2>

            <p
              className="reveal-about text-slate-600 text-lg leading-relaxed"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
            >
              Expert Physics coaching by ex-Allen, Aakash & Resonance faculty with 12+ years of experience. Designed to help you master concepts, ace board exams, and crack JEE & NEET.
            </p>

            <div
              className="reveal-about relative"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
            >
              {features.map((f, i) => (
                <div key={i} className={`flex items-start gap-4 group py-3 ${i < features.length - 1 ? 'border-b border-slate-100' : ''}`}>
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-300 mt-0.5">
                    <svg className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-slate-700 text-base">
                    <span className="font-bold text-slate-900">{f.bold}</span>{f.rest}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="reveal-about pt-2"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
            >
              <Link href="/about" className="btn-primary inline-flex items-center gap-2">
                View Details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

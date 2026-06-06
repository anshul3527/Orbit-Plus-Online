'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { OneToOneMentorshipIllustration } from '@/components/illustrations/CoachingIllustrations'

export default function AboutIntro() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-ai').forEach((el, i) => {
              setTimeout(() => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'translateY(0)'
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

  const badges = [
    { icon: '🏆', label: 'Best Online Course' },
    { icon: '🎖️', label: 'Most Qualified Teachers' },
    { icon: '🎯', label: 'Mentored 3,000+ Students & Achievers' },
  ]

  const features = [
    {
      text: '',
      bold: 'Expert Faculty',
      rest: ' — Ex-Allen, Aakash & Resonance educators with 12+ years of experience',
    },
    {
      text: '',
      bold: '',
      rest: 'Courses designed for Board + Competitive Exam Excellence (JEE/NEET)',
    },
    {
      text: '',
      bold: 'Thousands of Students',
      rest: ' mentored across India with proven results',
    },
  ]

  return (
    <section ref={sectionRef} className="py-24 bg-white" id="about-intro">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left – Image + floating badges */}
          <div
            className="reveal-ai relative"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
          >
            {/* Main image card */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0 shadow-2xl">
              <OneToOneMentorshipIllustration />
            </div>

            {/* Floating badge pills */}
            <div className="absolute top-8 -right-4 lg:-right-10 flex flex-col gap-3">
              {badges.map((badge, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl px-4 py-3 shadow-xl border border-blue-50 flex items-center gap-3 animate-float"
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  <span className="text-xl">{badge.icon}</span>
                  <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right – Content */}
          <div className="flex flex-col gap-6">
            <div
              className="reveal-ai"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
            >
              <span className="section-label">About Us</span>
            </div>

            <h2
              className="reveal-ai text-4xl lg:text-5xl font-bold text-slate-900"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease', fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}
            >
              Unlock Your Potential with India's{' '}
              <span className="gradient-text">Most Trusted Educators</span>
            </h2>

            <p
              className="reveal-ai text-slate-600 text-lg leading-relaxed"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
            >
              Join Thousands of Students Who've Cracked JEE &amp; NEET Under Our Expert Mentorship
            </p>

            <div
              className="reveal-ai flex flex-col gap-4"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
            >
              {features.map((f, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-blue-600 transition-colors duration-300">
                    <svg className="w-3.5 h-3.5 text-blue-600 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {f.text}
                    {f.bold && <span className="font-bold text-slate-900">{f.bold}</span>}
                    {f.rest}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="reveal-ai pt-2"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s ease' }}
            >
              <Link href="/courses" className="btn-primary inline-flex">
                Start Your Journey
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

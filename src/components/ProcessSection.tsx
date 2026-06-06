'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const steps = [
  {
    num: '01',
    title: 'Explore Courses Tailored for Your Goals',
    desc: 'Browse our curated catalog of JEE, NEET, and Board courses designed for every stage and learning style.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Book a Free Demo + Personalized Plan',
    desc: 'Attend a free demo class and get a personalized study roadmap from our expert educators.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Start Learning & 1:1 Mentorship',
    desc: 'Begin your journey with live classes, weekly tests, and dedicated 1:1 mentorship from our expert faculty.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
]

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-process').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fadeInUp')
                ;(el as HTMLElement).style.opacity = '1'
              }, i * 150)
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
    <section ref={sectionRef} className="py-24 bg-white" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Steps */}
          <div className="flex flex-col gap-8">
            <div>
              <div className="reveal-process opacity-0 mb-3">
                <span className="section-label">Our Process</span>
              </div>
              <h2 className="reveal-process opacity-0 text-4xl lg:text-5xl font-bold text-slate-900" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
                Experience{' '}
                <span className="gradient-text">Interactive Learning</span>
              </h2>
            </div>

            <div className="flex flex-col gap-0">
              {steps.map((step, i) => (
                <div key={i} className="reveal-process opacity-0 flex gap-6 group">
                  {/* Left - number + line */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold flex-shrink-0 group-hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                      {step.icon}
                    </div>
                    {i < steps.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-blue-300 to-blue-100 my-2 min-h-[48px]"></div>
                    )}
                  </div>

                  {/* Right - content */}
                  <div className={`pb-8 ${i === steps.length - 1 ? 'pb-0' : ''}`}>
                    <div className="text-xs font-bold text-blue-400 mb-1">Step {step.num}</div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Real photo */}
          <div className="reveal-process opacity-0 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] relative">
              <Image
                src="/images/our-process.jpg"
                alt="1:1 mentorship session at Orbit Plus"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 600px"
              />
            </div>

            {/* Floating stats */}
            <div className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-blue-50 animate-float">
              <div className="text-3xl font-bold text-blue-700" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>600+</div>
              <div className="text-slate-500 text-xs">Hours of Classes</div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-blue-700 rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '1s' }}>
              <div className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>95%</div>
              <div className="text-blue-200 text-xs">Student Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

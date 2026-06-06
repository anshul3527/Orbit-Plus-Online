'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  OfflineCoachingIllustration,
  OneToOneMentorshipIllustration,
  DemoCallIllustration,
  AITestTrackingIllustration,
  ResultsAchievementIllustration,
} from '@/components/illustrations/CoachingIllustrations'

const steps = [
  {
    num: '01',
    title: 'Explore Courses Tailored to Your Goals',
    cta: { label: 'Our Courses', href: '/courses' },
    side: 'left',
    Illustration: OfflineCoachingIllustration,
  },
  {
    num: '02',
    title: 'Start With 1:1 or Small Group Sessions',
    cta: { label: 'View Courses', href: '/courses' },
    side: 'right',
    Illustration: OneToOneMentorshipIllustration,
  },
  {
    num: '03',
    title: 'Book a Free Demo or Counselling Call',
    cta: { label: 'View Demo', href: '/contact' },
    side: 'left',
    Illustration: DemoCallIllustration,
  },
  {
    num: '04',
    title: 'Receive Weekly Tracking + Performance Tests',
    cta: { label: 'View Courses', href: '/courses' },
    side: 'right',
    Illustration: AITestTrackingIllustration,
  },
  {
    num: '05',
    title: 'Achieve Board Excellence + JEE/NEET Ranks',
    cta: { label: 'Contact Us', href: '/contact' },
    side: 'left',
    Illustration: ResultsAchievementIllustration,
  },
]

export default function AboutProcess() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-proc').forEach((el, i) => {
              setTimeout(() => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'translateY(0)'
              }, i * 80)
            })
          }
        })
      },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-white" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <div
            className="reveal-proc mb-3"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
          >
            <span className="section-label">Our Process</span>
          </div>
          <h2
            className="reveal-proc text-4xl lg:text-5xl font-bold text-slate-900"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease', fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}
          >
            Experience{' '}
            <span className="gradient-text">Interactive Learning</span>
          </h2>
        </div>

        {/* Steps — alternating layout */}
        <div className="flex flex-col gap-24">
          {steps.map((step, i) => {
            const isLeft = step.side === 'left'
            const { Illustration } = step
            return (
              <div
                key={i}
                className={`reveal-proc grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isLeft ? 'lg:[&>*:first-child]:order-2' : ''}`}
                style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.7s ease' }}
              >
                {/* Illustration side */}
                <div className={`relative ${!isLeft ? 'lg:order-2' : ''}`}>
                  <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
                    <Illustration />
                  </div>
                </div>

                {/* Text side */}
                <div className={`flex flex-col gap-5 ${!isLeft ? 'lg:order-1' : ''}`}>
                  {/* Big step number */}
                  <div
                    className="text-8xl font-bold select-none overflow-visible"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      color: 'rgba(191,219,254,0.8)',
                      lineHeight: '1.1',
                      paddingBottom: '0.05em',
                      overflow: 'visible',
                    }}
                  >
                    {step.num}
                  </div>

                  <h3
                    className="text-2xl lg:text-3xl font-bold text-slate-900 -mt-4"
                    style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}
                  >
                    {step.title}
                  </h3>

                  <Link href={step.cta.href} className="btn-primary inline-flex self-start">
                    {step.cta.label}
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

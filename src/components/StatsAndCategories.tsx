'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

function useCountUp(target: number, duration: number = 2000, isVisible: boolean) {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    if (!isVisible) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isVisible, target, duration])
  
  return count
}

function StatItem({ value, suffix, label, isVisible }: { value: number, suffix: string, label: string, isVisible: boolean }) {
  const count = useCountUp(value, 2000, isVisible)
  return (
    <div className="text-center">
      <div className="text-4xl lg:text-5xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-slate-500 text-sm font-medium">{label}</div>
    </div>
  )
}

export default function StatsAndCategories() {
  const statsRef = useRef<HTMLDivElement>(null)
  const categoriesRef = useRef<HTMLElement>(null)
  const [statsVisible, setStatsVisible] = useState(false)

  useEffect(() => {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setStatsVisible(true)
        })
      },
      { threshold: 0.5 }
    )
    if (statsRef.current) statsObserver.observe(statsRef.current)

    const catObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-cat').forEach((el, i) => {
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
    if (categoriesRef.current) catObserver.observe(categoriesRef.current)

    return () => { statsObserver.disconnect(); catObserver.disconnect() }
  }, [])

  const stats = [
    { value: 12, suffix: '+', label: 'Years of Teaching Experience' },
    { value: 3000, suffix: '+', label: 'Students Mentored' },
    { value: 700, suffix: '+', label: 'High-Yield Concepts in JEE/NEET Syllabus' },
  ]

  const categories = [
    {
      title: 'Online Courses',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      desc: 'Live classes and weekly tests',
      href: '/courses?type=group',
      color: 'from-blue-500 to-blue-700',
    },
    {
      title: 'Mentorship',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      desc: '1:1 sessions with expert mentors, tailored to you',
      href: '/courses?type=mentorship',
      color: 'from-blue-700 to-blue-900',
    },
  ]

  return (
    <>
      {/* Stats */}
      <div ref={statsRef} className="py-16 bg-white border-b border-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8 divide-x divide-blue-100">
            {stats.map((stat, i) => (
              <StatItem key={i} value={stat.value} suffix={stat.suffix} label={stat.label} isVisible={statsVisible} />
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <section ref={categoriesRef} className="py-24 bg-gradient-to-b from-blue-900 to-blue-950" id="categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="reveal-cat opacity-0 mb-3">
              <span className="text-xs font-bold tracking-widest uppercase text-sky-400">Category</span>
            </div>
            <h2 className="reveal-cat opacity-0 text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
              Explore Course Categories
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {categories.map((cat, i) => (
              <Link
                key={i}
                href={cat.href}
                className="reveal-cat opacity-0 group block bg-white/10 backdrop-blur-sm rounded-3xl p-8 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 hover:-translate-y-2 cursor-pointer"
              >
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-white text-center mb-2" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
                  {cat.title}
                </h3>
                <p className="text-blue-200 text-sm text-center leading-relaxed">{cat.desc}</p>
                <div className="mt-6 flex justify-center">
                  <span className="inline-flex items-center gap-2 text-sky-300 text-sm font-semibold group-hover:gap-3 transition-all">
                    Explore
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

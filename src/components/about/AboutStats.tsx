'use client'

import { useEffect, useRef, useState } from 'react'

function useCountUp(target: number, duration: number = 2000, active: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [active, target, duration])
  return count
}

const stats = [
  { value: 12, suffix: '+', label: 'Years of Teaching Experience' },
  { value: 3000, suffix: '+', label: 'Students Mentored' },
  { value: 700, suffix: '+', label: 'Covers Every High-Yield Concept in JEE/NEET Syllabus' },
  { value: 50, suffix: '+', label: 'Students with Top JEE & NEET Ranks' },
]

function StatCard({ stat, active }: { stat: typeof stats[0], active: boolean }) {
  const count = useCountUp(stat.value, 2000, active)
  return (
    <div className="text-center py-10 px-6 border-r border-blue-100 last:border-r-0">
      <div
        className="text-5xl lg:text-6xl font-bold text-slate-900 mb-3"
        style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}
      >
        {count.toLocaleString()}{stat.suffix}
      </div>
      <div className="text-slate-500 text-sm leading-snug max-w-[160px] mx-auto">{stat.label}</div>
    </div>
  )
}

export default function AboutStats() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setActive(true) },
      { threshold: 0.4 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="bg-white border-y border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-blue-100">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} active={active} />
          ))}
        </div>
      </div>
    </div>
  )
}

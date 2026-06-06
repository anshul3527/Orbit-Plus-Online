'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

const courses = [
  {
    title: 'Class 11 / 12 – Crash Course – Group Coaching (JEE / NEET / MHT CET)',
    badge: 'Class 11 / 12',
    subtitle: 'Crash Course\nJEE / NEET / MHT CET',
    subjects: 'Physics',
    duration: '2 Month Program',
    batch: 'Eklavya',
    format: 'Physics',
    description: 'This online crash course is designed for Class 11 or 12 students who need a short-term, high-yield revision of important topics before their board exams or entrance tests.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹5,000 / Subject',
    isLive: true,
    gradient: 'from-sky-600 to-blue-800',
  },
  {
    title: 'Class 11 / 12 / Dropper (NEET / JEE) – One-to-One Coaching',
    badge: 'Class 11 / 12 / Dropper',
    subtitle: 'NEET / JEE\nOne-to-One Coaching',
    subjects: 'Physics',
    duration: 'Hourly',
    batch: 'Prahaar',
    format: 'Physics',
    description: 'This is a premium one-to-one online program designed for Class 11, 12, or Dropper students preparing for NEET / JEE who prefer individualized teaching tailored to their learning style, pace, and academic goals.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹1,000 / Hour',
    isLive: true,
    gradient: 'from-blue-700 to-blue-900',
  },
  {
    title: 'Class 11 – Board + Entrance (JEE / NEET) – Group Coaching',
    badge: 'Class 11',
    subtitle: 'Board + Entrance (JEE / NEET)\nGroup Coaching',
    subjects: 'Physics',
    duration: '1 Year Program',
    batch: 'Neev',
    format: 'Physics',
    description: 'This live, small-batch online program is designed for Class 11 students aiming to build a strong academic base for both board exams and entrance preparation (JEE or NEET).' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹8,000 / month',
    isLive: true,
    gradient: 'from-blue-700 to-blue-900',
  },
  {
    title: 'Class 12 – Board + Entrance (JEE / NEET) – Group Coaching',
    badge: 'Class 12',
    subtitle: 'Board + Entrance (JEE / NEET)\nGroup Coaching',
    subjects: 'Physics',
    duration: '1 Year Program',
    batch: 'Shikhar',
    format: 'Physics',
    description: 'This structured online program is designed for Class 12 students who want to complete their board syllabus effectively while also preparing for competitive exams like JEE or NEET.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹8,000 / month',
    isLive: true,
    gradient: 'from-blue-700 to-blue-900',
  },
  {
    title: 'Dropper – Group Coaching',
    badge: 'Dropper',
    subtitle: 'Dropper\nGroup Coaching',
    subjects: 'Physics',
    duration: '1 Year Program',
    batch: 'Sankalp',
    format: 'Physics',
    description: 'This intensive live group program is exclusively designed for Dropper students who want to completely revise and master the full Physics syllabus. Built to maximise improvement and crack NEET or JEE in one year.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹8,000 / month',
    isLive: true,
    gradient: 'from-blue-700 to-blue-900',
  },
]

export default function CoursesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-course').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fadeInUp')
                ;(el as HTMLElement).style.opacity = '1'
              }, i * 100)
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
    <section ref={sectionRef} className="py-24 bg-white" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="reveal-course opacity-0 mb-3">
              <span className="section-label">Our Courses</span>
            </div>
            <h2 className="reveal-course opacity-0 text-4xl lg:text-5xl font-bold text-slate-900 max-w-xl" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
              Providing the Best{' '}
              <span className="gradient-text">Learning Experience</span>
            </h2>
          </div>
          <Link href="/courses" className="reveal-course opacity-0 hidden md:block btn-outline-blue text-sm">
            All Courses
          </Link>        </div>

        {/* Course Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {courses.slice(0, 2).map((course, i) => (
            <div
              key={i}
              className="reveal-course opacity-0 rounded-3xl overflow-hidden border border-blue-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Card Header */}
              <div className={`relative bg-gradient-to-br ${course.gradient} p-6 pb-8`}>
                {/* Logo area */}
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-black flex items-center justify-center overflow-hidden flex-shrink-0">
                      <img src="/orbit-plus-logo.png" alt="Orbit Plus" className="w-11 h-11 object-cover" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-white text-sm font-bold tracking-wide leading-none">Orbit Plus</span>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-[1.5px] bg-blue-300 rounded-full" />
                        <span className="text-blue-200 text-[10px] tracking-[0.3px] whitespace-nowrap">From Basics to Brilliance</span>
                        <div className="w-3 h-[1.5px] bg-blue-300 rounded-full" />
                      </div>
                    </div>
                  </div>
                  {course.isLive && (
                    <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
                      <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
                      <span className="text-white text-xs font-bold">LIVE</span>
                    </div>
                  )}
                </div>

                {/* Course info */}
                <div>
                  <div className="text-white/80 text-sm font-semibold mb-1">{course.badge}</div>
                  <div className="text-white text-lg font-bold leading-snug whitespace-pre-line mb-3">{course.subtitle}</div>
                  <div className="text-blue-200 text-sm font-bold tracking-wide italic">{course.subjects}</div>
                </div>

                {/* Decorative circle */}
                <div className="absolute -bottom-8 right-6 w-24 h-24 rounded-full bg-white/10 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-xs font-bold leading-tight">12+ YRS</div>
                      <div className="text-xs leading-tight">EXCELLENCE</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-slate-900 text-lg mb-3" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
                  {course.title}
                </h3>

                <div className="flex items-center justify-between gap-x-4 mb-4 flex-nowrap">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm whitespace-nowrap">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm whitespace-nowrap">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      {course.format}
                    </div>
                  </div>
                  {course.batch && (
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 rounded-full px-3 py-1 whitespace-nowrap flex-shrink-0">
                      Batch: {course.batch}
                    </span>
                  )}
                </div>

                <p className="text-slate-600 text-sm leading-relaxed flex-1">
                  {course.description}
                </p>

                <div className="flex justify-end mt-6 pt-4 border-t border-blue-50">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-blue-500 text-sm font-medium">Starting from</span>
                    <span className="text-blue-900 font-bold text-lg leading-none">{course.price}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile All Courses btn */}
        <div className="mt-8 flex justify-center md:hidden">
          <Link href="/courses" className="btn-outline-blue">All Courses</Link>
        </div>      </div>
    </section>
  )
}

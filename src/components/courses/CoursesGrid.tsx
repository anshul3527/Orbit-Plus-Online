'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'

const courses = [
  {
    id: 'crash-course',
    badge: 'Class 11 / 12',
    subtitle: 'Crash Course\nJEE / NEET / MHT CET',
    subjects: 'PHYSICS',
    title: 'Class 11 / 12 – Crash Course – Group Coaching (JEE / NEET / MHT CET)',
    duration: '2 Month Program',
    batch: 'Eklavya',
    format: 'Physics',
    formatIcon: 'flask',
    description: 'This online crash course is designed for Class 11 or Class 12 students who need a short-term, high-yield revision of important topics before their board exams or entrance tests. Delivered in a focused group format, the course is ideal for rapid revision, performance polishing, and clearing last-minute doubts.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹5,000 / Subject',
    priceLabel: 'Starting from',
    isLive: true,
    type: 'group',
    gradient: 'from-sky-600 to-blue-800',
  },
  {
    id: 'one-to-one',
    badge: 'Class 11 / 12 / Dropper',
    subtitle: 'NEET / JEE\nOne-to-One Coaching',
    subjects: 'PHYSICS',
    title: 'Class 11 / 12 / Dropper (NEET / JEE) – One-to-One Coaching',
    duration: 'Hourly',
    batch: 'Prahaar',
    format: 'Physics',
    formatIcon: 'flask',
    description: 'This is a premium one-to-one online program designed for Class 11, Class 12, or Dropper students preparing for NEET / JEE who prefer individualized teaching tailored to their learning style, pace, and academic goals. Whether the student needs ongoing support or focused help in a few areas, this program ensures undivided attention and flexible scheduling.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹1,000 / Hour',
    priceLabel: 'Starting from',
    isLive: true,
    type: 'mentorship',
    gradient: 'from-blue-700 to-blue-900',
  },
  {
    id: 'class-11-group',
    badge: 'Class 11',
    subtitle: 'Board + Entrance (JEE / NEET)\nGroup Coaching',
    subjects: 'PHYSICS',
    title: 'Class 11 – Board + Entrance (JEE / NEET) – Group Coaching',
    duration: '1 Year Program',
    batch: 'Neev',
    format: 'Physics',
    formatIcon: 'book',
    description: 'This live, small-batch online program is designed for Class 11 students aiming to build a strong academic base for both board exams and entrance preparation (JEE or NEET). The classes are conducted in an interactive, digital-first format, ideal for students who want structured learning from the comfort of home.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹8,000 / month',
    priceLabel: 'Starting from',
    isLive: true,
    type: 'group',
    gradient: 'from-blue-700 to-blue-900',
  },
  {
    id: 'class-12-group',
    badge: 'Class 12',
    subtitle: 'Board + Entrance (JEE / NEET)\nGroup Coaching',
    subjects: 'PHYSICS',
    title: 'Class 12 – Board + Entrance (JEE / NEET) – Group Coaching',
    duration: '1 Year Program',
    batch: 'Shikhar',
    format: 'Physics',
    formatIcon: 'book',
    description: 'This structured online program is designed for Class 12 students who want to complete their board syllabus effectively while also preparing for competitive exams like JEE or NEET. The course also includes targeted revision of crucial Class 11 concepts to support competitive performance.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹8,000 / month',
    priceLabel: 'Starting from',
    isLive: true,
    type: 'group',
    gradient: 'from-blue-700 to-blue-900',
  },
  {
    id: 'dropper-group',
    badge: 'Dropper',
    subtitle: 'JEE / NEET\nGroup Coaching',
    subjects: 'PHYSICS',
    title: 'Dropper – Group Coaching',
    duration: '1 Year Program',
    batch: 'Sankalp',
    format: 'Physics',
    formatIcon: 'book',
    description: 'This intensive live group program is exclusively designed for Dropper students who want to completely revise and master the full Physics syllabus. With focused group sessions, weekly tests, and personalised doubt-clearing, this course is built to maximise improvement and crack NEET or JEE in one year.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹8,000 / month',
    priceLabel: 'Starting from',
    isLive: true,
    type: 'group',
    gradient: 'from-blue-700 to-blue-900',
  },
  {
    id: 'state-entrances',
    badge: 'MHT CET / WBJEE / COMEDK',
    subtitle: 'State Entrances\nGroup Coaching',
    subjects: 'PHYSICS',
    title: 'MHT CET / WBJEE / COMEDK – Group Coaching',
    duration: '1 Year Program',
    batch: 'Vijay',
    format: 'Physics',
    formatIcon: 'book',
    description: 'This focused live group program is designed for students targeting state-level engineering entrance exams including MHT CET, WBJEE, and COMEDK. The course covers the complete Physics syllabus with exam-specific question practice, weekly tests, and doubt-clearing sessions tailored to each exam’s pattern.' + ' This course provides comprehensive study material including DPPs (Daily Practice Sheet), exercises and Previous Year Questions (PYQs).',
    price: '₹4,000 / month',
    priceLabel: 'Starting from',
    isLive: true,
    type: 'group',
    gradient: 'from-blue-600 to-blue-800',
  },
]

const tabs = [
  { key: 'all', label: 'All Courses', icon: '📚' },
  { key: 'group', label: 'Group Coaching', icon: '👥' },
  { key: 'mentorship', label: '1:1 Coaching', icon: '🎯' },
]

function BookIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  )
}

function FlaskIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  )
}

function CourseCard({ course, index }: { course: typeof courses[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            if (cardRef.current) {
              cardRef.current.style.opacity = '1'
              cardRef.current.style.transform = 'translateY(0)'
            }
          }, index * 80)
        }
      },
      { threshold: 0.05 }
    )
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [index])

  return (
    <div
      ref={cardRef}
      className="rounded-3xl overflow-hidden border border-blue-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
      style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease' }}
    >
      {/* Card Header */}
      <div className={`relative bg-gradient-to-br ${course.gradient} p-6 pb-8`}>
        {/* Top bar */}
        <div className="flex items-start justify-between mb-5">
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
              <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              <span className="text-white text-xs font-bold">LIVE</span>
            </div>
          )}
        </div>

        {/* Course label */}
        <div>
          <div className="text-white/80 text-sm font-semibold mb-1">{course.badge}</div>
          <div className="text-white text-lg font-bold leading-snug whitespace-pre-line mb-3" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
            {course.subtitle}
          </div>
          <div className="text-blue-100 text-sm font-bold tracking-widest italic">{course.subjects}</div>
        </div>

        {/* Excellence badge */}
        <div className="absolute -bottom-5 right-6 w-20 h-20 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-center">
            <div className="text-white">
              <div className="text-[9px] font-bold leading-tight">12+ YRS</div>
              <div className="text-[8px] leading-tight opacity-80">EXCELLENCE</div>
            </div>
          </div>
        </div>

        {/* Decorative */}
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-white/5 pointer-events-none" />
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col mt-2">
        <h3 className="font-bold text-slate-900 text-xl mb-4" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
          {course.title}
        </h3>

        {/* Meta */}
        <div className="flex items-center justify-between gap-x-4 mb-4 flex-nowrap">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 text-slate-500 text-sm whitespace-nowrap">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {course.duration}
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-sm whitespace-nowrap">
              <span className="text-blue-500 flex-shrink-0">
                {course.formatIcon === 'flask' ? <FlaskIcon /> : <BookIcon />}
              </span>
              {course.format}
            </div>
          </div>
          {'batch' in course && course.batch && (
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 rounded-full px-3 py-1 whitespace-nowrap flex-shrink-0">
              Batch: {course.batch}
            </span>
          )}
        </div>

        <p className="text-slate-600 text-sm leading-relaxed flex-1">
          {course.description}
        </p>

        {/* Footer — price bottom right, one line */}
        <div className="flex justify-end mt-6 pt-5 border-t border-blue-50">
          <div className="flex items-baseline gap-1.5">
            <span className="text-blue-500 text-sm font-medium">Starting from</span>
            <span className="text-blue-800 font-bold text-lg leading-none">{course.price}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function CoursesGridInner() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const typeParam = searchParams.get('type') ?? 'all'
  const [activeTab, setActiveTab] = useState(typeParam)

  useEffect(() => {
    setActiveTab(searchParams.get('type') ?? 'all')
  }, [searchParams])

  const handleTab = (key: string) => {
    setActiveTab(key)
    if (key === 'all') {
      router.push('/courses', { scroll: false })
    } else {
      router.push(`/courses?type=${key}`, { scroll: false })
    }
  }

  const filtered = activeTab === 'all'
    ? courses
    : courses.filter((c) => c.type === activeTab)

  return (
    <section className="py-20 bg-[#f8faff]" id="courses-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro text */}
        <div className="text-center mb-14">
          <span className="section-label">Our Courses</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-slate-900 mb-5" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
            Choose the Right Course for{' '}
            <span className="gradient-text">Your Success</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-base leading-relaxed">
            At Orbit Plus, every student's journey is unique. Explore our specialized programs crafted by India's top mentors, ensuring strong foundations, board excellence, and competitive success in JEE, NEET, and beyond.
          </p>
        </div>

        {/* Tab filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl border font-semibold text-sm transition-all duration-200 ${
                activeTab === tab.key
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                  : 'bg-white border-blue-200 text-slate-600 hover:border-blue-400 hover:text-blue-700'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Course cards */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400 text-lg">
            No courses found for this filter.
          </div>
        ) : (
          <div className={`grid gap-6 ${filtered.length === 1 ? 'max-w-lg mx-auto' : 'md:grid-cols-2'}`}>
            {filtered.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 mb-5 text-lg">Not sure which course suits you best?</p>
          <Link href="/contact" className="btn-primary inline-flex text-base py-3.5 px-8">
            Book a Free Demo Class
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function CoursesGrid() {
  return (
    <Suspense fallback={
      <section className="py-20 bg-[#f8faff]">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400">Loading courses...</div>
      </section>
    }>
      <CoursesGridInner />
    </Suspense>
  )
}

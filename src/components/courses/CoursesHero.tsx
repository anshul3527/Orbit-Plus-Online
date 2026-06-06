'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function CoursesHeroInner() {
  const searchParams = useSearchParams()
  const type = searchParams.get('type') ?? 'all'

  const typeLabels: Record<string, string> = {
    online: 'Online Courses',
    
    mentorship: 'Mentorship',
  }

  return (
    <section className="relative pt-32 pb-16 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.06) 0%, transparent 70%)' }} className="absolute inset-0" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(#1d4ed8 1px, transparent 1px), linear-gradient(to right, #1d4ed8 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 mb-6 text-sm text-slate-500">
          <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-blue-600 font-medium">Our Courses</span>
        </div>

        <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-4" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
          Our <span className="gradient-text">Courses</span>
        </h1>

        {type !== 'all' && typeLabels[type] && (
          <div className="mt-3 inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-1.5 text-blue-700 text-sm font-semibold">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            Filtered: {typeLabels[type]}
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
    </section>
  )
}

export default function CoursesHero() {
  return (
    <Suspense fallback={
      <section className="relative pt-32 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
            Our <span className="gradient-text">Courses</span>
          </h1>
        </div>
      </section>
    }>
      <CoursesHeroInner />
    </Suspense>
  )
}

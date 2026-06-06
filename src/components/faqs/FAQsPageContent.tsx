'use client'

import { useState } from 'react'
import Link from 'next/link'

const faqs = [
  {
    q: 'What courses does Orbit Plus offer?',
    a: 'Orbit Plus offers Class 11 & 12 Group Coaching (Board + JEE/NEET), Crash Courses, One-to-One Coaching, and Small Batch programs (up to 5 students). Courses are currently focused on Physics, taught live by our expert faculty, with more subjects coming soon.',
  },
  {
    q: "I'm not a topper. Is this right for me?",
    a: "Absolutely. Our programs are designed for every student — not just toppers. We identify each student's weak areas and build from the ground up. Our 1:1 mentorship ensures no student is left behind regardless of their starting point.",
  },
  {
    q: 'Are classes conducted online or in-person?',
    a: 'Orbit Plus is a fully online coaching institute. All classes are conducted live over video — accessible from anywhere in India. Our online format gives students the flexibility to learn from home while still receiving interactive, personalized teaching.',
  },
  {
    q: 'How is this different from other big coaching brands?',
    a: 'Unlike large coaching institutes with random teacher rotation and hundreds of students per batch, Orbit Plus offers a permanent faculty team, personalized 1:1 mentorship, small batch sizes (up to 5 students), structured testing, and genuine support for all major boards.',
  },
  {
    q: 'Can I attend a trial class or counseling before enrolling?',
    a: "Yes! We offer a free demo class and a free counselling call. You can experience our teaching methodology, ask questions, and get a personalized study plan before making any commitment. Just click 'Free Demo Class' to get started.",
  },
  {
    q: 'What if I have doubts after class? Will anyone help me?',
    a: 'Yes. Doubt resolution is built into every program. You can reach out after class via WhatsApp or scheduled sessions. For 1:1 students, doubts are addressed in real-time during sessions. Group students have dedicated doubt-clearing sessions each week.',
  },
  {
    q: 'What is the fee structure? Are there EMI options?',
    a: 'Fees vary by program: Group Coaching starts at ₹20,000/subject/year, Crash Courses at ₹5,000/subject, One-to-One at ₹2,500/hour, and Small Batch at ₹1,000/hour. EMI options are available — contact us to discuss a plan that fits your budget.',
  },
  {
    q: 'What languages are classes conducted in?',
    a: 'Classes are primarily conducted in English and Hindi. For GSEB board students, Gujarati medium support is also available on request. The teaching style adapts to what helps the student understand best.',
  },
]

function AccordionItem({ faq, index, isOpen, onToggle }: {
  faq: typeof faqs[0]
  index: number
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-blue-100 shadow-sm">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 group hover:bg-blue-50/50 transition-colors duration-200"
      >
        <span className="font-semibold text-slate-900 text-base leading-snug group-hover:text-blue-700 transition-colors">
          {faq.q}
        </span>
        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
          isOpen ? 'bg-blue-600 text-white rotate-45' : 'bg-blue-100 text-blue-600'
        }`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </button>

      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-blue-50 pt-4">
          {faq.a}
        </div>
      </div>
    </div>
  )
}

export default function FAQsPageContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.06) 0%, transparent 70%)' }} />
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(#1d4ed8 1px, transparent 1px), linear-gradient(to right, #1d4ed8 1px, transparent 1px)', backgroundSize: '60px 60px' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6 text-sm text-slate-500">
            <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-400">Resources</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-blue-600 font-medium">FAQs</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-4" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
            FAQs <span className="gradient-text">Page</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Everything you need to know before joining Orbit Plus.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      </section>

      {/* FAQs section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-12">
            <span className="section-label">FAQs</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-900" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
              About <span className="gradient-text">Courses</span>
            </h2>
          </div>

          {/* Accordion */}
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>

          {/* Still have questions */}
          <div className="mt-14 bg-gradient-to-br from-blue-700 to-blue-900 rounded-3xl p-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(to right, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
                Still have questions?
              </h3>
              <p className="text-blue-200 mb-6 text-sm">
                Our team is happy to help. Reach out and we'll get back to you promptly.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link href="/contact" className="btn-primary bg-white text-blue-800 hover:bg-blue-50 text-sm">
                  Contact Us
                </Link>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

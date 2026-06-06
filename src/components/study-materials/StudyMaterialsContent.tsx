'use client'

import { useEffect, useRef, useState } from 'react'

const WHATSAPP_NUMBER = '918005700642'

const class11Chapters = [
  { id: 'c11_1',  no: 1,  name: 'Units & Dimensions' },
  { id: 'c11_2',  no: 2,  name: 'Vectors' },
  { id: 'c11_3',  no: 3,  name: 'Kinematics 1D' },
  { id: 'c11_4',  no: 4,  name: 'Projectile Motion' },
  { id: 'c11_5',  no: 5,  name: 'NLM & Friction' },
  { id: 'c11_6',  no: 6,  name: 'WEP, Collision & COM' },
  { id: 'c11_7',  no: 7,  name: 'Circular Motion' },
  { id: 'c11_8',  no: 8,  name: 'Rotational Motion' },
  { id: 'c11_9',  no: 9,  name: 'Gravitation' },
  { id: 'c11_10', no: 10, name: 'Elasticity' },
  { id: 'c11_11', no: 11, name: 'Fluid Mechanics' },
  { id: 'c11_12', no: 12, name: 'Thermal Expansion & Calorimetry' },
  { id: 'c11_13', no: 13, name: 'Mode of Heat Transfer' },
  { id: 'c11_14', no: 14, name: 'KTG & Thermodynamics' },
  { id: 'c11_15', no: 15, name: 'SHM' },
  { id: 'c11_16', no: 16, name: 'Sound Waves' },
]

const class12Chapters = [
  { id: 'c12_1',  no: 1,  name: 'Electrostatics' },
  { id: 'c12_2',  no: 2,  name: 'Capacitor' },
  { id: 'c12_3',  no: 3,  name: 'Current Electricity' },
  { id: 'c12_4',  no: 4,  name: 'MEC & Magnetism' },
  { id: 'c12_5',  no: 5,  name: 'EMI' },
  { id: 'c12_6',  no: 6,  name: 'AC' },
  { id: 'c12_7',  no: 7,  name: 'EMW' },
  { id: 'c12_8',  no: 8,  name: 'Ray Optics' },
  { id: 'c12_9',  no: 9,  name: 'Wave Optics' },
  { id: 'c12_10', no: 10, name: 'Photoelectric Effect & Matter Wave' },
  { id: 'c12_11', no: 11, name: 'Atoms' },
  { id: 'c12_12', no: 12, name: 'Nuclei' },
  { id: 'c12_13', no: 13, name: 'Semiconductor & Logic Gates' },
]

type FormData = {
  firstName: string
  lastName: string
  contact: string
  email: string
  selectedClasses: ('11' | '12')[]
  selectedChapters11: string[]
  selectedChapters12: string[]
}
type FormErrors = Partial<Record<keyof FormData | 'chapters', string>>

export default function StudyMaterialsContent() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '', lastName: '', contact: '', email: '',
    selectedClasses: [],
    selectedChapters11: [],
    selectedChapters12: [],
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [open11, setOpen11] = useState(false)
  const [open12, setOpen12] = useState(false)
  const ref11 = useRef<HTMLDivElement>(null)
  const ref12 = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          ;(e.target as HTMLElement).style.opacity = '1'
          ;(e.target as HTMLElement).style.transform = 'translateY(0)'
        }
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.sm-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref11.current && !ref11.current.contains(e.target as Node)) setOpen11(false)
      if (ref12.current && !ref12.current.contains(e.target as Node)) setOpen12(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const toggleClass = (cls: '11' | '12') => {
    setFormData(prev => {
      const has = prev.selectedClasses.includes(cls)
      return {
        ...prev,
        selectedClasses: has ? prev.selectedClasses.filter(c => c !== cls) : [...prev.selectedClasses, cls],
        ...(has ? (cls === '11' ? { selectedChapters11: [] } : { selectedChapters12: [] }) : {}),
      }
    })
  }

  const toggleChapter = (id: string, cls: '11' | '12') => {
    const key = cls === '11' ? 'selectedChapters11' : 'selectedChapters12'
    setFormData(prev => ({
      ...prev,
      [key]: prev[key].includes(id) ? prev[key].filter((c: string) => c !== id) : [...prev[key], id],
    }))
  }

  const selectAll = (cls: '11' | '12') => {
    const key = cls === '11' ? 'selectedChapters11' : 'selectedChapters12'
    const chapters = cls === '11' ? class11Chapters : class12Chapters
    const allIds = chapters.map(c => c.id)
    setFormData(prev => ({
      ...prev,
      [key]: prev[key].length === allIds.length ? [] : allIds,
    }))
  }

  const allSelected11 = formData.selectedChapters11.length === class11Chapters.length
  const allSelected12 = formData.selectedChapters12.length === class12Chapters.length

  const totalChapters = formData.selectedChapters11.length + formData.selectedChapters12.length

  const validate = (): boolean => {
    const e: FormErrors = {}
    if (!formData.firstName.trim()) e.firstName = 'First name is required'
    if (!formData.lastName.trim()) e.lastName = 'Last name is required'
    if (!formData.contact.trim()) e.contact = 'Contact number is required'
    else if (!/^[6-9]\d{9}$/.test(formData.contact.replace(/\s/g, ''))) e.contact = 'Enter a valid 10-digit Indian mobile number'
    if (!formData.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Enter a valid email'
    if (formData.selectedClasses.length === 0) e.selectedClasses = 'Please select at least one class'
    if (totalChapters === 0) e.chapters = 'Please select at least one chapter'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    const lines: string[] = [
      '*New Study Material Order – Orbit Plus*', '',
      `*Name:* ${formData.firstName} ${formData.lastName}`,
      `*Contact:* ${formData.contact}`,
      `*Email:* ${formData.email}`, '',
    ]
    if (formData.selectedChapters11.length > 0) {
      lines.push(`*Class 11 Chapters (${formData.selectedChapters11.length}):*`)
      formData.selectedChapters11.forEach(id => {
        const ch = class11Chapters.find(c => c.id === id)
        if (ch) lines.push(`• Ch ${ch.no}: ${ch.name}`)
      })
      lines.push('')
    }
    if (formData.selectedChapters12.length > 0) {
      lines.push(`*Class 12 Chapters (${formData.selectedChapters12.length}):*`)
      formData.selectedChapters12.forEach(id => {
        const ch = class12Chapters.find(c => c.id === id)
        if (ch) lines.push(`• Ch ${ch.no}: ${ch.name}`)
      })
      lines.push('')
    }
    lines.push(`*Total Payable:* ₹${totalChapters * 10} (@ ₹10/chapter)`)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank')
    setSubmitted(true)
  }

  return (
    <main className="pt-28 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden" style={{ minHeight: '420px' }}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-1.5 text-sm font-medium text-blue-200 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              NEET / JEE Physics Modules
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              Chapter-wise Physics
              <span className="block text-blue-400">Study Materials</span>
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              Comprehensive Notes + Exercises for every chapter. Designed for NEET &amp; JEE aspirants in Class 11, 12 &amp; Droppers. Pick any chapter, pay per module.
            </p>
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur border border-white/20 rounded-2xl px-6 py-3">
              <span className="text-blue-300 line-through text-lg font-semibold">₹20</span>
              <span className="text-white text-2xl font-extrabold">₹10</span>
              <span className="text-blue-200 text-sm">/ chapter</span>
              <span className="bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">50% OFF</span>
            </div>
          </div>
          <div className="flex-shrink-0 w-full max-w-xs lg:max-w-sm">
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Each Module Includes</div>
                  <div className="text-blue-300 text-xs">Notes + Exercises</div>
                </div>
              </div>
              {[
                { icon: '📖', text: 'Concise theory notes' },
                { icon: '✏️', text: 'Chapter-wise exercises' },
                { icon: '🎯', text: 'NEET & JEE focused questions' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5 border-b border-white/10 last:border-0">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-blue-100 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-blue-50 border-y border-blue-100 py-5">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-8">
          {[
            { icon: '📚', label: '16 Chapters', sub: 'Class 11 Physics' },
            { icon: '⚡', label: '13 Chapters', sub: 'Class 12 Physics' },
            { icon: '💡', label: 'Notes + Exercises', sub: 'Every module' },
            { icon: '🏆', label: 'NEET / JEE Focused', sub: 'All content' },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-2xl">{s.icon}</span>
              <div className="text-left">
                <div className="font-bold text-blue-900 text-sm">{s.label}</div>
                <div className="text-blue-500 text-xs">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CHAPTER LIST ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14 sm-reveal" style={{ opacity: 0, transform: 'translateY(32px)', transition: 'all 0.7s ease' }}>
            <span className="text-xs font-bold tracking-widest text-blue-500 uppercase">Complete Syllabus</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mt-2 mb-3">Available Chapters</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Each chapter is a standalone module — buy only what you need.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Class 11 */}
            <div className="sm-reveal" style={{ opacity: 0, transform: 'translateY(32px)', transition: 'all 0.7s ease' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold">11</div>
                <h3 className="text-xl font-bold text-blue-900">Class 11 Physics</h3>
                <span className="ml-auto text-xs text-blue-400 font-medium">16 chapters</span>
              </div>
              <div className="space-y-2">
                {class11Chapters.map(ch => (
                  <div key={ch.id} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors group">
                    <span className="w-7 h-7 rounded-lg bg-white border border-blue-200 flex items-center justify-center text-xs font-bold text-blue-600 flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">{ch.no}</span>
                    <span className="text-slate-700 text-sm font-medium">{ch.name}</span>
                    <div className="ml-auto flex items-center gap-1.5 flex-shrink-0">
                      <span className="text-slate-400 line-through text-xs">₹20</span>
                      <span className="text-blue-700 font-bold text-sm">₹10</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Class 12 */}
            <div className="sm-reveal" style={{ opacity: 0, transform: 'translateY(32px)', transition: 'all 0.7s ease 150ms' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold">12</div>
                <h3 className="text-xl font-bold text-blue-900">Class 12 Physics</h3>
                <span className="ml-auto text-xs text-blue-400 font-medium">13 chapters</span>
              </div>
              <div className="space-y-2">
                {class12Chapters.map(ch => (
                  <div key={ch.id} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors group">
                    <span className="w-7 h-7 rounded-lg bg-white border border-blue-200 flex items-center justify-center text-xs font-bold text-blue-600 flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">{ch.no}</span>
                    <span className="text-slate-700 text-sm font-medium">{ch.name}</span>
                    <div className="ml-auto flex items-center gap-1.5 flex-shrink-0">
                      <span className="text-slate-400 line-through text-xs">₹20</span>
                      <span className="text-blue-700 font-bold text-sm">₹10</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ORDER FORM ── */}
      <section className="py-20 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-2xl mx-auto px-6">
          <div className="text-center mb-10 sm-reveal" style={{ opacity: 0, transform: 'translateY(32px)', transition: 'all 0.7s ease' }}>
            <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">Get Your Modules</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2 mb-3">Want to Purchase Notes?</h2>
            <p className="text-blue-200">Select your class and chapters — we'll complete your order on WhatsApp.</p>
          </div>

          {submitted ? (
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-3xl p-10 text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Order Sent on WhatsApp!</h3>
              <p className="text-blue-200 mb-6">We'll confirm your order and share payment details shortly.</p>
              <button onClick={() => { setSubmitted(false); setFormData({ firstName: '', lastName: '', contact: '', email: '', selectedClasses: [], selectedChapters11: [], selectedChapters12: [] }) }} className="btn-primary">Place Another Order</button>
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-3xl p-8 sm-reveal" style={{ opacity: 0, transform: 'translateY(32px)', transition: 'all 0.7s ease' }}>

              {/* Name row */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-blue-200 text-xs font-semibold mb-1.5 uppercase tracking-wide">First Name *</label>
                  <input type="text" placeholder="Arjun" value={formData.firstName} onChange={e => setFormData(p => ({ ...p, firstName: e.target.value }))}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-blue-300/50 text-sm outline-none focus:ring-2 focus:ring-blue-400/40 transition-all ${errors.firstName ? 'border-red-400' : 'border-white/20 focus:border-blue-400'}`} />
                  {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-blue-200 text-xs font-semibold mb-1.5 uppercase tracking-wide">Last Name *</label>
                  <input type="text" placeholder="Sharma" value={formData.lastName} onChange={e => setFormData(p => ({ ...p, lastName: e.target.value }))}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-blue-300/50 text-sm outline-none focus:ring-2 focus:ring-blue-400/40 transition-all ${errors.lastName ? 'border-red-400' : 'border-white/20 focus:border-blue-400'}`} />
                  {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>

              {/* Contact */}
              <div className="mb-4">
                <label className="block text-blue-200 text-xs font-semibold mb-1.5 uppercase tracking-wide">WhatsApp / Contact Number *</label>
                <input type="tel" placeholder="9876543210" value={formData.contact} onChange={e => setFormData(p => ({ ...p, contact: e.target.value }))}
                  className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-blue-300/50 text-sm outline-none focus:ring-2 focus:ring-blue-400/40 transition-all ${errors.contact ? 'border-red-400' : 'border-white/20 focus:border-blue-400'}`} />
                {errors.contact && <p className="text-red-400 text-xs mt-1">{errors.contact}</p>}
              </div>

              {/* Email */}
              <div className="mb-6">
                <label className="block text-blue-200 text-xs font-semibold mb-1.5 uppercase tracking-wide">Email Address *</label>
                <input type="email" placeholder="arjun@email.com" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                  className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-blue-300/50 text-sm outline-none focus:ring-2 focus:ring-blue-400/40 transition-all ${errors.email ? 'border-red-400' : 'border-white/20 focus:border-blue-400'}`} />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Step 1 — Select Class */}
              <div className="mb-6">
                <label className="block text-blue-200 text-xs font-semibold mb-3 uppercase tracking-wide">Step 1 — Select Class *</label>
                <div className="flex gap-3">
                  {(['11', '12'] as const).map(cls => (
                    <button key={cls} type="button" onClick={() => toggleClass(cls)}
                      className={`flex-1 py-3 rounded-xl border text-sm font-semibold transition-all ${formData.selectedClasses.includes(cls) ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white/10 border-white/20 text-blue-200 hover:border-blue-400'}`}>
                      Class {cls}
                    </button>
                  ))}
                </div>
                {errors.selectedClasses && <p className="text-red-400 text-xs mt-1">{errors.selectedClasses}</p>}
              </div>

              {/* Step 2 — Chapter dropdowns (shown per selected class) */}
              {formData.selectedClasses.length > 0 && (
                <div className="mb-6">
                  <label className="block text-blue-200 text-xs font-semibold mb-3 uppercase tracking-wide">Step 2 — Select Chapters *</label>
                  <div className="flex flex-col gap-4">

                    {/* Class 11 dropdown */}
                    {formData.selectedClasses.includes('11') && (
                      <div ref={ref11}>
                        <button type="button" onClick={() => setOpen11(!open11)}
                          className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-left text-sm flex items-center justify-between transition-all ${errors.chapters && formData.selectedChapters11.length === 0 ? 'border-red-400' : 'border-white/20 hover:border-blue-400'}`}>
                          <span className={formData.selectedChapters11.length === 0 ? 'text-blue-300/50' : 'text-white'}>
                            Class 11 — {formData.selectedChapters11.length === 0 ? 'Choose chapters…' : formData.selectedChapters11.length === class11Chapters.length ? 'All chapters selected' : `${formData.selectedChapters11.length} chapter${formData.selectedChapters11.length > 1 ? 's' : ''} selected`}
                          </span>
                          <svg className={`w-4 h-4 text-blue-300 transition-transform ${open11 ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {open11 && (
                          <div className="mt-2 bg-blue-950 border border-white/20 rounded-2xl overflow-hidden shadow-2xl max-h-72 overflow-y-auto">
                            {/* Select All row */}
                            <label className="flex items-center gap-3 px-4 py-3 bg-blue-900/60 hover:bg-white/5 cursor-pointer border-b border-white/10 transition-colors">
                              <input type="checkbox" checked={allSelected11} onChange={() => selectAll('11')} className="w-4 h-4 rounded accent-blue-500" />
                              <span className="text-blue-200 text-sm font-semibold">Select All Chapters</span>
                              <span className="ml-auto text-blue-400 text-xs">16 × ₹10</span>
                            </label>
                            {class11Chapters.map(ch => (
                              <label key={ch.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 cursor-pointer transition-colors">
                                <input type="checkbox" checked={formData.selectedChapters11.includes(ch.id)} onChange={() => toggleChapter(ch.id, '11')} className="w-4 h-4 rounded accent-blue-500" />
                                <span className="text-blue-100 text-sm">Ch {ch.no}: {ch.name}</span>
                                <span className="ml-auto text-blue-400 text-xs font-semibold">₹10</span>
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Class 12 dropdown */}
                    {formData.selectedClasses.includes('12') && (
                      <div ref={ref12}>
                        <button type="button" onClick={() => setOpen12(!open12)}
                          className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-left text-sm flex items-center justify-between transition-all ${errors.chapters && formData.selectedChapters12.length === 0 ? 'border-red-400' : 'border-white/20 hover:border-blue-400'}`}>
                          <span className={formData.selectedChapters12.length === 0 ? 'text-blue-300/50' : 'text-white'}>
                            Class 12 — {formData.selectedChapters12.length === 0 ? 'Choose chapters…' : formData.selectedChapters12.length === class12Chapters.length ? 'All chapters selected' : `${formData.selectedChapters12.length} chapter${formData.selectedChapters12.length > 1 ? 's' : ''} selected`}
                          </span>
                          <svg className={`w-4 h-4 text-blue-300 transition-transform ${open12 ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {open12 && (
                          <div className="mt-2 bg-blue-950 border border-white/20 rounded-2xl overflow-hidden shadow-2xl max-h-72 overflow-y-auto">
                            {/* Select All row */}
                            <label className="flex items-center gap-3 px-4 py-3 bg-blue-900/60 hover:bg-white/5 cursor-pointer border-b border-white/10 transition-colors">
                              <input type="checkbox" checked={allSelected12} onChange={() => selectAll('12')} className="w-4 h-4 rounded accent-blue-500" />
                              <span className="text-blue-200 text-sm font-semibold">Select All Chapters</span>
                              <span className="ml-auto text-blue-400 text-xs">13 × ₹10</span>
                            </label>
                            {class12Chapters.map(ch => (
                              <label key={ch.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 cursor-pointer transition-colors">
                                <input type="checkbox" checked={formData.selectedChapters12.includes(ch.id)} onChange={() => toggleChapter(ch.id, '12')} className="w-4 h-4 rounded accent-blue-500" />
                                <span className="text-blue-100 text-sm">Ch {ch.no}: {ch.name}</span>
                                <span className="ml-auto text-blue-400 text-xs font-semibold">₹10</span>
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  {errors.chapters && <p className="text-red-400 text-xs mt-2">{errors.chapters}</p>}
                </div>
              )}

              {/* Total */}
              {totalChapters > 0 && (
                <div className="flex items-center justify-between bg-white/10 rounded-2xl px-5 py-3 mb-6 border border-white/10">
                  <span className="text-blue-200 text-sm">Total ({totalChapters} chapter{totalChapters > 1 ? 's' : ''})</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 line-through text-sm">₹{totalChapters * 20}</span>
                    <span className="text-white font-extrabold text-xl">₹{totalChapters * 10}</span>
                    <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">50% OFF</span>
                  </div>
                </div>
              )}

              {/* Submit */}
              <button type="button" onClick={handleSubmit}
                className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold text-base py-4 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Order via WhatsApp
              </button>
              <p className="text-center text-blue-300/70 text-xs mt-3">We'll confirm your order and share payment details on WhatsApp</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

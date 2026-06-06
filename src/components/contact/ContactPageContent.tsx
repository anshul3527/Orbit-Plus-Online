'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DemoCallIllustration } from '@/components/illustrations/CoachingIllustrations'

const WHATSAPP_NUMBER = '918005700642'

const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Email Us',
    lines: ["We usually reply within 24 hours. Feel free to reach out anytime."],
    link: { label: 'info@orbitplus.online', href: 'mailto:info@orbitplus.online' },
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    title: 'WhatsApp Us',
    lines: ['Message us on WhatsApp — we respond fast!'],
    link: { label: '+91 8005700642', href: 'https://wa.me/918005700642' },
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: 'Call Us',
    lines: ['Talk to us and see how we can work this together'],
    link: { label: '+91 8005700642', href: 'tel:+918005700642' },
  },
]

const faqs = [
  {
    q: 'How quickly will you respond?',
    a: 'We respond on WhatsApp within a few hours. For calls, we\'re available Mon–Sat, 9 AM to 7 PM.',
  },
  {
    q: 'Can I book a free demo directly from here?',
    a: 'Yes! Send us a message via the form and mention you\'d like a demo — we\'ll schedule one for you immediately.',
  },
]

function FAQItem({ faq }: { faq: typeof faqs[0] }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-blue-100 rounded-2xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-blue-50/50 transition-colors"
      >
        <span className="font-semibold text-slate-800 text-sm">{faq.q}</span>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${open ? 'bg-blue-600 text-white rotate-45' : 'bg-blue-100 text-blue-600'}`}>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-40' : 'max-h-0'}`}>
        <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed border-t border-blue-50 pt-3">{faq.a}</p>
      </div>
    </div>
  )
}

export default function ContactPageContent() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!formData.firstName.trim()) e.firstName = 'First name is required'
    if (!formData.lastName.trim()) e.lastName = 'Last name is required'
    if (!formData.phone.trim()) e.phone = 'Phone number is required'
    else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit Indian mobile number'
    if (!formData.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Enter a valid email address'
    return e
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})

    // Build WhatsApp message
    const msg = [
      `Hi Orbit Plus! 👋`,
      ``,
      `*Name:* ${formData.firstName} ${formData.lastName}`,
      `*Email:* ${formData.email}`,
      `*Phone:* ${formData.phone}`,
      formData.message ? `*Message:* ${formData.message}` : '',
    ].filter(Boolean).join('\n')

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank')
    setSubmitted(true)
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.06) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#1d4ed8 1px, transparent 1px), linear-gradient(to right, #1d4ed8 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6 text-sm text-slate-500">
            <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-blue-600 font-medium">Contact</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-4" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-md mx-auto">
            Have a question or ready to enroll? We'd love to hear from you.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      </section>

      {/* Form + Contact Info */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left — Form */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-blue-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
                Send us a message
              </h2>
              <p className="text-slate-500 text-sm mb-8 flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Submitting will open WhatsApp with your message pre-filled
              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>WhatsApp opened!</h3>
                  <p className="text-slate-500 text-sm mb-6">Just hit Send in WhatsApp to complete your message. We'll respond shortly.</p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ firstName: '', lastName: '', phone: '', email: '', message: '' }) }}
                    className="btn-outline-blue text-sm"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                  {/* First + Last Name */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={e => handleChange('firstName', e.target.value)}
                        placeholder="Rahul"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-300 outline-none transition-all focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${errors.firstName ? 'border-red-400 bg-red-50' : 'border-blue-100 bg-blue-50/30 hover:border-blue-300'}`}
                      />
                      {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={e => handleChange('lastName', e.target.value)}
                        placeholder="Sharma"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-300 outline-none transition-all focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${errors.lastName ? 'border-red-400 bg-red-50' : 'border-blue-100 bg-blue-50/30 hover:border-blue-300'}`}
                      />
                      {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                    </div>
                  </div>

                  {/* Phone + Email */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => handleChange('phone', e.target.value)}
                        placeholder="9876543210"
                        maxLength={10}
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-300 outline-none transition-all focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${errors.phone ? 'border-red-400 bg-red-50' : 'border-blue-100 bg-blue-50/30 hover:border-blue-300'}`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => handleChange('email', e.target.value)}
                        placeholder="rahul@gmail.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-300 outline-none transition-all focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${errors.email ? 'border-red-400 bg-red-50' : 'border-blue-100 bg-blue-50/30 hover:border-blue-300'}`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Message <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={e => handleChange('message', e.target.value)}
                      placeholder="Tell us what you're looking for — which class, which subject, or any specific goals..."
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-blue-50/30 hover:border-blue-300 text-sm text-slate-900 placeholder:text-slate-300 outline-none transition-all focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-white text-base transition-all duration-300"
                    style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Send via WhatsApp
                  </button>

                  <p className="text-center text-slate-400 text-xs">
                    Clicking Submit will open WhatsApp with your message pre-filled. Just hit Send!
                  </p>
                </form>
              )}
            </div>

            {/* Right — Contact Info + FAQ */}
            <div className="flex flex-col gap-8">
              {/* Contact cards */}
              <div className="flex flex-col gap-6">
                {contactInfo.map((info, i) => (
                  <div key={i} className="flex gap-5 group">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-blue-200 group-hover:bg-blue-700 transition-colors">
                      {info.icon}
                    </div>
                    {/* Text */}
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>{info.title}</h3>
                      {info.lines.map((line, j) => (
                        <p key={j} className="text-slate-500 text-sm leading-relaxed">{line}</p>
                      ))}
                      <a
                        href={info.link.href}
                        target={info.link.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-blue-600 hover:text-blue-800 text-sm font-semibold mt-1 inline-block transition-colors"
                      >
                        {info.link.label}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px bg-blue-200" />

              {/* Mini FAQ */}
              <div>
                <div className="mb-4">
                  <span className="section-label">FAQs</span>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
                    Got Questions? We've Got Answers
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {faqs.map((faq, i) => (
                    <FAQItem key={i} faq={faq} />
                  ))}
                </div>
                <div className="mt-4">
                  <Link href="/faqs" className="text-blue-600 hover:text-blue-800 text-sm font-semibold inline-flex items-center gap-1 transition-colors">
                    View all FAQs
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA banner */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-blue-800 via-blue-700 to-blue-900 p-10 lg:p-14 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(to right, white 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-sky-400/10 pointer-events-none" />
            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-sky-300 text-xs font-bold tracking-widest uppercase mb-3">Get Started</p>
                <h2 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-sans)', lineHeight: '1.22', paddingBottom: '0.08em', overflow: 'visible' }}>
                  Start Your Course Today!
                </h2>
                <p className="text-blue-200 mb-8">Our Teachers are Trusted by over 3000+ students in last 12+ years</p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/courses" className="btn-primary bg-white text-blue-800 hover:bg-blue-50">
                    Explore Courses
                  </Link>
                  <Link href="/contact" className="btn-outline">
                    Try Demo
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
                {/* Avatars */}
                <div className="flex items-center gap-3 mt-6">
                  <div className="flex -space-x-3">
                    {['👨‍🎓', '👩‍🎓', '👨‍🏫', '👩‍🔬'].map((e, i) => (
                      <div key={i} className="w-9 h-9 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-sm">{e}</div>
                    ))}
                  </div>
                  <p className="text-blue-200 text-xs">Our Teachers are Trusted by over 3000+ students in last 12+ years</p>
                </div>
              </div>
              {/* Right - Demo call illustration */}
              <div className="hidden lg:block w-64 h-56 rounded-3xl overflow-hidden shadow-xl">
                <DemoCallIllustration />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

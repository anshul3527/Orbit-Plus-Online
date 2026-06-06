'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMobileResourcesOpen(false)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Courses', href: '/courses' },
    { label: 'Study Materials', href: '/study-materials' },
    {
      label: 'Resources',
      href: '#',
      hasDropdown: true,
      children: [
        {
          label: 'Testimonials',
          href: '/testimonials',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          ),
        },
        {
          label: 'FAQs',
          href: '/faqs',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        },
      ],
    },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled' : 'bg-white'}`}>
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-28">

          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0 gap-4">
            {/* Logo image — Treatment 1: rounded square, black bg */}
            <div className="w-20 h-20 rounded-2xl bg-black flex items-center justify-center flex-shrink-0 overflow-hidden shadow-md">
              <img
                src="/orbit-plus-logo.png"
                alt="Orbit Plus Logo"
                className="w-[78px] h-[78px] object-cover"
                onError={(e) => {
                  const t = e.target as HTMLImageElement
                  t.style.display = 'none'
                  const fb = t.nextElementSibling as HTMLElement
                  if (fb) fb.style.display = 'flex'
                }}
              />
              {/* Fallback */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-900 items-center justify-center hidden">
                <span className="text-white font-bold text-xl">OP</span>
              </div>
            </div>
            {/* Text — Option C style */}
            <div className="flex flex-col gap-1.5">
              <span className="font-semibold text-2xl text-slate-900 leading-none tracking-tight">Orbit Plus</span>
              <div className="flex items-center gap-2">
                <div className="w-5 h-[1.5px] bg-blue-600 rounded-full" />
                <span className="text-[12px] text-slate-500 tracking-[0.4px]">From Basics to Brilliance</span>
                <div className="w-5 h-[1.5px] bg-blue-600 rounded-full" />
              </div>
            </div>
          </Link>

          {/* Desktop Nav - pushed to right */}
          <div className="hidden lg:flex items-center gap-1 ml-auto">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">
                {link.hasDropdown ? (
                  <>
                    <button className={`flex items-center gap-1 px-4 py-2 rounded-xl font-medium transition-all text-sm ${
                      link.children?.some(c => isActive(c.href))
                        ? 'text-blue-700 bg-blue-50'
                        : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
                    }`}>
                      {link.label}
                      <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white rounded-2xl shadow-2xl border border-blue-100 overflow-hidden w-48 py-2">
                        {link.children?.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                              isActive(child.href)
                                ? 'text-blue-700 bg-blue-50 font-semibold'
                                : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
                            }`}
                          >
                            <span className="text-blue-400">{child.icon}</span>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className={`px-4 py-2 rounded-xl font-medium transition-all text-sm ${
                      isActive(link.href)
                        ? 'text-blue-700 bg-blue-50'
                        : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-blue-50 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
        <div className="bg-white border-t border-blue-100 px-4 sm:px-8 lg:px-12 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <div key={link.label}>
              {link.hasDropdown ? (
                <>
                  <button
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-slate-600 hover:text-blue-700 hover:bg-blue-50 font-medium text-sm transition-colors"
                    onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                  >
                    {link.label}
                    <svg className={`w-4 h-4 transition-transform ${mobileResourcesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className={`overflow-hidden transition-all duration-200 ${mobileResourcesOpen ? 'max-h-40' : 'max-h-0'}`}>
                    <div className="ml-4 flex flex-col gap-1 pb-1">
                      {link.children?.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-600 hover:text-blue-700 hover:bg-blue-50 text-sm transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          <span className="text-blue-400">{child.icon}</span>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  href={link.href}
                  className={`block px-4 py-3 rounded-xl font-medium text-sm transition-colors ${
                    isActive(link.href) ? 'text-blue-700 bg-blue-50' : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}

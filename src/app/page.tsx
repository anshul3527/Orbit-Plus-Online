import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import StatsAndCategories from '@/components/StatsAndCategories'
import CoursesSection from '@/components/CoursesSection'
import WhyUsSection from '@/components/WhyUsSection'
import ProcessSection from '@/components/ProcessSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import { CTASection, Footer, WhatsAppButton } from '@/components/FooterAndCTA'

export const metadata: Metadata = {
  title: 'Orbit Plus | From Basics to Brilliance | JEE | NEET | Board Coaching',
  description: 'Join 3,000+ IITians and Doctors mentored under expert guidance. 1:1 mentorship, AI-powered tests, and 25+ years of excellence in JEE, NEET & Board coaching.',
  alternates: {
    canonical: 'https://orbitplus.in',
  },
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatsAndCategories />
      <CoursesSection />
      <WhyUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

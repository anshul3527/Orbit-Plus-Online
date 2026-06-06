import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import { Footer, WhatsAppButton } from '@/components/FooterAndCTA'
import AboutHero from '@/components/about/AboutHero'
import AboutIntro from '@/components/about/AboutIntro'
import AboutStats from '@/components/about/AboutStats'
import AboutValues from '@/components/about/AboutValues'
import AboutProcess from '@/components/about/AboutProcess'
import AboutWhyUs from '@/components/about/AboutWhyUs'
import AboutDifference from '@/components/about/AboutDifference'

export const metadata: Metadata = {
  title: 'About Us | Orbit Plus – From Basics to Brilliance',
  description: 'Learn about Orbit Plus – led by nationally acclaimed IIT mentors with 25+ years of experience. We have mentored 3,000+ IITians and Doctors across India.',
  alternates: {
    canonical: 'https://orbitplus.in/about',
  },
}

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutHero />
      <AboutIntro />
      <AboutStats />
      <AboutValues />
      <AboutProcess />
      <AboutWhyUs />
      <AboutDifference />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

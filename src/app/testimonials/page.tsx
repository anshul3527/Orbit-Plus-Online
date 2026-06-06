import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import { Footer, WhatsAppButton } from '@/components/FooterAndCTA'
import TestimonialsPageContent from '@/components/testimonials/TestimonialsPageContent'

export const metadata: Metadata = {
  title: 'Student Testimonials | Orbit Plus',
  description: 'Read what students and parents say about Orbit Plus. 3,000+ IITians and Doctors mentored. Real results, real stories.',
  alternates: { canonical: 'https://orbitplus.in/testimonials' },
}

export default function TestimonialsPage() {
  return (
    <main>
      <Navbar />
      <TestimonialsPageContent />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

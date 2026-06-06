import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import { Footer, WhatsAppButton } from '@/components/FooterAndCTA'
import FAQsPageContent from '@/components/faqs/FAQsPageContent'

export const metadata: Metadata = {
  title: 'FAQs | Orbit Plus – Frequently Asked Questions',
  description: 'Got questions about Orbit Plus courses, fees, mentorship, or scheduling? Find all your answers here.',
  alternates: { canonical: 'https://orbitplus.in/faqs' },
}

export default function FAQsPage() {
  return (
    <main>
      <Navbar />
      <FAQsPageContent />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

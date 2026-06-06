import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import { Footer, WhatsAppButton } from '@/components/FooterAndCTA'
import ContactPageContent from '@/components/contact/ContactPageContent'

export const metadata: Metadata = {
  title: 'Contact Us | Orbit Plus',
  description: 'Get in touch with Orbit Plus. Send us a message and we\'ll respond on WhatsApp. Call us at +91 8005700642 or email info@orbitplus.online.',
  alternates: { canonical: 'https://orbitplus.in/contact' },
}

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <ContactPageContent />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

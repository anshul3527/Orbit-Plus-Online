import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import { Footer, WhatsAppButton } from '@/components/FooterAndCTA'
import PrivacyPolicyContent from '@/components/privacy/PrivacyPolicyContent'

export const metadata: Metadata = {
  title: 'Privacy Policy | Orbit Plus',
  description: 'Read the Orbit Plus Privacy Policy to understand how we collect, use, and protect your personal information when you use our online Physics coaching services.',
  alternates: { canonical: 'https://orbitplus.in/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Navbar />
      <PrivacyPolicyContent />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

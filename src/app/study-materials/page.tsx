import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import { Footer, WhatsAppButton } from '@/components/FooterAndCTA'
import StudyMaterialsContent from '@/components/study-materials/StudyMaterialsContent'

export const metadata: Metadata = {
  title: 'Physics Study Materials | Chapter-wise Notes & Exercises for JEE & NEET',
  description: 'Buy chapter-wise Physics study materials for Class 11, Class 12 & Droppers. Each module includes Notes + Exercises for JEE & NEET. Just ₹10/chapter — 50% off. Delivered on WhatsApp.',
  keywords: [
    'physics notes JEE NEET',
    'chapter wise physics notes class 11 12',
    'physics study material online India',
    'JEE physics notes pdf',
    'NEET physics notes chapter wise',
    'class 11 physics notes exercises',
    'class 12 physics notes exercises',
    'buy physics notes online',
    'Orbit Plus study materials',
  ],
  alternates: { canonical: 'https://orbitplus.in/study-materials' },
  openGraph: {
    title: 'Physics Study Materials | Chapter-wise Notes & Exercises for JEE & NEET',
    description: 'Chapter-wise Physics modules (Notes + Exercises) for Class 11, 12 & Droppers. ₹10/chapter. 50% off.',
    url: 'https://orbitplus.in/study-materials',
  },
}

export default function StudyMaterialsPage() {
  return (
    <main>
      <Navbar />
      <StudyMaterialsContent />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

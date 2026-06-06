import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import { Footer, WhatsAppButton } from '@/components/FooterAndCTA'
import CoursesHero from '@/components/courses/CoursesHero'
import CoursesGrid from '@/components/courses/CoursesGrid'

export const metadata: Metadata = {
  title: 'Our Courses | Orbit Plus – JEE, NEET & Board Coaching',
  description: 'Explore Orbit Plus courses: Class 11 & 12 Group Coaching, Crash Courses, 1:1 Mentorship, and Small Batch programs for JEE, NEET and Board excellence.',
  alternates: {
    canonical: 'https://orbitplus.in/courses',
  },
}

export default function CoursesPage() {
  return (
    <main>
      <Navbar />
      <CoursesHero />
      <CoursesGrid />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Orbit Plus | From Basics to Brilliance | JEE | NEET | Boards Coaching',
  description: 'Orbit Plus offers expert JEE, NEET, and Board coaching with 1:1 mentorship from IITians and top educators. 3000+ students mentored. 25+ years of excellence.',
  keywords: 'JEE coaching, NEET coaching, board exam preparation, IIT mentorship, online coaching India, Orbit Plus',
  openGraph: {
    title: 'Orbit Plus | From Basics to Brilliance',
    description: 'Expert JEE, NEET, and Board coaching with 1:1 mentorship. Join 3000+ successful students.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body>{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter, Poppins, Roboto } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Aspiring Aces | NEET & JEE Foundation Coaching',
  description: 'Premier coaching institute for NEET, JEE, and Foundation programs with expert faculty and proven results',
  keywords: ['NEET Coaching', 'JEE Coaching', 'Foundation Program', 'Medical Entrance', 'Engineering Entrance'],
  authors: [{ name: 'Aspiring Aces' }],
  metadataBase: new URL('https://aspiringaces.com'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://aspiringaces.com',
    title: 'Aspiring Aces | NEET & JEE Foundation Coaching',
    description: 'Premier coaching institute for NEET, JEE, and Foundation programs',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Aspiring Aces Coaching Institute',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aspiring Aces | NEET & JEE Foundation Coaching',
    description: 'Premier coaching institute for NEET, JEE, and Foundation programs',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} ${roboto.variable} font-roboto antialiased`}>
        {children}
      </body>
    </html>
  )
}
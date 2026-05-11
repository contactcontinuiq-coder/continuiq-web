import type { Metadata } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '600'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Continuiq — Persistent Intelligence for Modern Work',
    template: '%s | Continuiq',
  },
  description:
    'AI-powered workflow continuity, operational memory, and intelligent automation infrastructure for modern organizations.',
  keywords: [
    'workflow continuity',
    'AI operational memory',
    'persistent intelligence',
    'workflow automation',
    'enterprise AI',
  ],
  authors: [{ name: 'Continuiq' }],
  creator: 'Continuiq',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://continuiq.com',
    title: 'Continuiq — Persistent Intelligence for Modern Work',
    description: 'AI-powered workflow continuity and operational memory for modern organizations.',
    siteName: 'Continuiq',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Continuiq — Persistent Intelligence for Modern Work',
    description: 'AI-powered workflow continuity and operational memory.',
    images: ['/og-image.png'],
    creator: '@continuiq',
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://continuiq.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  )
}

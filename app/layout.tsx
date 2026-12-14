import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import ErrorBoundary from '@/components/ErrorBoundary'
import SkipLink from '@/components/SkipLink'
import MotionProvider from '@/components/MotionProvider'
import WebVitals from '@/components/WebVitals'
import { PUBLISHER } from '@/lib/release'
import '@/lib/polyfills'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://pistonsim.com'),
  title: {
    default: 'PISTON Engine Simulator: Free Physics-Based Virtual Dyno',
    template: '%s | PISTON',
  },
  description:
    'Free piston engine simulator and virtual dyno for 64-bit Windows. Build an engine from real specs, run a dyno pull, get power and torque curves. Alpha.',
  authors: [{ name: 'Ethan Aldrich', url: 'https://ethanaldrich.org' }],
  creator: 'Ethan Aldrich',
  publisher: PUBLISHER,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pistonsim.com',
    siteName: 'PISTON',
    title: 'PISTON Engine Simulator: Free Physics-Based Virtual Dyno',
    description:
      'Free piston engine simulator and virtual dyno for 64-bit Windows. Build an engine from real specs, run a dyno pull, get power and torque curves. Alpha.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PISTON Engine Simulation Software',
      },
    ],
  },
  // Next fills the Twitter title, description and image from each page's openGraph.
  twitter: { card: 'summary_large_image' },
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
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
  alternates: {
    canonical: 'https://pistonsim.com',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>): React.ReactElement {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <WebVitals />
        <SkipLink />
        <MotionProvider>
          <ErrorBoundary>{children}</ErrorBoundary>
        </MotionProvider>
      </body>
    </html>
  )
}

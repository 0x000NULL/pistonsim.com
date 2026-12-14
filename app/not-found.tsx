import type { Metadata } from 'next'
import Button from '@/components/Button'

export const metadata: Metadata = {
  title: 'Page not found', // the root template appends " | PISTON"
  description: 'The page you are looking for could not be found.',
  robots: null, // Next already emits <meta name="robots" content="noindex"> on this page
  alternates: null, // no canonical on an error page
  openGraph: null, // no share card for an error page
  twitter: null,
}

export default function NotFound(): React.ReactElement {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="focus:outline-none min-h-screen bg-background-primary flex items-center justify-center px-4"
    >
      <div className="max-w-md w-full text-center">
        <h1 className="font-display text-8xl md:text-9xl font-bold text-accent-primary mb-4">
          404
        </h1>
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-text-primary mb-4">
          Page Not Found
        </h2>
        <p className="text-text-secondary text-lg mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/" variant="primary" size="md">
            Back to Home
          </Button>
          <Button href="/features/" variant="secondary" size="md">
            View Features
          </Button>
        </div>
      </div>
    </main>
  )
}

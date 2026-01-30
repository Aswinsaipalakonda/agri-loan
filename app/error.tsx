'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AlertCircle, ArrowRight } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center py-12 md:py-24">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-error/10 mb-6">
            <AlertCircle size={40} className="text-error" />
          </div>

          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Something went wrong!</h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-md">
            We encountered an unexpected error. Our team has been notified and is working to fix it.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => reset()} className="btn-primary flex items-center justify-center gap-2">
              Try Again
              <ArrowRight size={20} />
            </button>
            <Link href="/" className="btn-outline flex items-center justify-center gap-2">
              Go Home
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Error Code: {error.digest || 'Unknown'}
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

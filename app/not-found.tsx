import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center py-12 md:py-24">
        <div className="text-center">
          <h1 className="text-9xl font-serif font-bold text-primary mb-4">404</h1>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Page Not Found</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-md">
            The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary flex items-center justify-center gap-2">
              Go Home
              <ArrowRight size={20} />
            </Link>
            <Link href="/support" className="btn-outline flex items-center justify-center gap-2">
              Contact Support
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

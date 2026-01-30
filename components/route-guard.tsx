'use client'

import { ReactNode } from 'react'
import { useAuth } from '@/lib/auth-context'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

interface RouteGuardProps {
  children: ReactNode
  requiredAuth?: boolean
}

export function RouteGuard({ children, requiredAuth = true }: RouteGuardProps) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (requiredAuth && !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="space-y-2">
            <h1 className="text-3xl font-serif font-bold text-foreground">Access Restricted</h1>
            <p className="text-muted-foreground">You need to be logged in to access this page.</p>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/auth/login" className="btn-primary inline-flex items-center justify-center">
              Sign In to Continue
            </Link>
            <Link href="/" className="btn-outline inline-flex items-center justify-center gap-2">
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

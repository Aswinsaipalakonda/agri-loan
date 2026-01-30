'use client'

import React from "react"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Loader, ArrowLeft } from 'lucide-react'

export default function BankLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))
    localStorage.setItem('bankUser', JSON.stringify({ email, role: 'bank_officer' }))
    router.push('/bank/dashboard')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-1 max-w-md mx-auto w-full px-4 sm:px-6 py-12 md:py-24 flex flex-col justify-center">
        <div className="card-primary">
          {/* Header */}
          <div className="mb-8">
            <Link href="/" className="flex items-center gap-2 text-primary hover:text-green-700 font-medium mb-6">
              <ArrowLeft size={20} />
              Back
            </Link>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-serif font-bold">
                🏦
              </div>
              <h1 className="text-2xl font-serif font-bold text-foreground">Bank Portal</h1>
            </div>
            <p className="text-muted-foreground">For authorized bank officers only</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Officer Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="officer@bank.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
              {loading ? (
                <>
                  <Loader size={20} className="mr-2 animate-spin" />
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              This is a demo login page. For testing, you can use any email and password combination.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

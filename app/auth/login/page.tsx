'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useLanguage } from '@/lib/language-context'
import { useScrollToTop } from '@/hooks/use-scroll-to-top'
import { ArrowLeft, Loader, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, db } from '@/lib/firebase'
import { doc, setDoc } from 'firebase/firestore'

export default function LoginPage() {
  const router = useRouter()
  const { language } = useLanguage()
  useScrollToTop()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [error, setError] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) return

    setLoading(true)
    setError('')

    try {
      if (isSignUp) {
        // Sign up new user
        if (!name) {
          setError('Please enter your name')
          setLoading(false)
          return
        }

        const userCredential = await createUserWithEmailAndPassword(auth, email, password)

        // Create user profile in Firestore
        await setDoc(doc(db, 'farmers', userCredential.user.uid), {
          uid: userCredential.user.uid,
          email: email,
          name: name,
          role: 'farmer',
          createdAt: new Date(),
          updatedAt: new Date()
        })

        console.log('New user created:', userCredential.user.uid)
        router.push('/dashboard')
      } else {
        // Sign in existing user
        const userCredential = await signInWithEmailAndPassword(auth, email, password)
        console.log('User signed in:', userCredential.user.uid)
        router.push('/dashboard')
      }
    } catch (err: any) {
      console.error('Authentication error:', err)

      // User-friendly error messages
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please sign in instead.')
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.')
      } else if (err.code === 'auth/weak-password') {
        setError('Password should be at least 6 characters.')
      } else if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('Invalid email or password. Please try again.')
      } else {
        setError(err.message || 'Authentication failed. Please try again.')
      }

      setLoading(false)
    }
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full">
          {/* Header */}
          <div className="mb-8 sm:mb-10">
            <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-green-700 font-medium text-sm sm:text-base mb-6 sm:mb-8">
              <ArrowLeft size={18} />
              Back to Home
            </Link>
            <div className="space-y-2 sm:space-y-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground">
                {isSignUp ? 'Create Account' : 'Welcome Back'}
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground">
                {isSignUp ? 'Sign up for your AgriLoan account' : 'Sign in to your AgriLoan account'}
              </p>
            </div>
          </div>

          {/* Login/Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name field (only for sign up) */}
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="Rajesh Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field"
                  required
                />
              </div>
            )}

            {/* Email field */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="farmer@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            {/* Password field */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {isSignUp ? 'Password must be at least 6 characters' : 'Enter your password'}
              </p>
            </div>

            {/* Error message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader size={20} className="mr-2 animate-spin" />
                  {isSignUp ? 'Creating Account...' : 'Signing In...'}
                </>
              ) : (
                isSignUp ? 'Create Account' : 'Sign In'
              )}
            </button>

            {/* Toggle between sign in and sign up */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp)
                  setError('')
                }}
                className="text-sm text-muted-foreground"
              >
                {isSignUp ? (
                  <>
                    Already have an account?{' '}
                    <span className="text-primary font-medium hover:text-green-700">Sign In</span>
                  </>
                ) : (
                  <>
                    Don't have an account?{' '}
                    <span className="text-primary font-medium hover:text-green-700">Sign Up</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Footer Info */}
          <div className="mt-8 pt-8 border-t border-border space-y-4">
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              <strong>Secure Authentication:</strong> Your account is protected with Firebase Authentication.
              All data is encrypted and stored securely.
            </p>

            {/* Demo Login Link */}
            <div className="text-center">
              <Link
                href="/auth/demo"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-green-700 font-medium"
              >
                🎭 Try Demo Login
                <span className="text-xs bg-primary/10 px-2 py-0.5 rounded">Sample Data</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

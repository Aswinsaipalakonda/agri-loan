'use client'

import React from "react"
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useLanguage } from '@/lib/language-context'
import { getTranslation } from '@/lib/translations'
import { ArrowLeft, ArrowRight, Loader, Mail, Phone, User } from 'lucide-react'

const steps = ['Basic Details', 'Contact Info', 'Preferences']

export default function RegisterPage() {
  const router = useRouter()
  const { language } = useLanguage()
  const t = getTranslation(language)
  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Scroll to top when page loads
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    // Scroll to top when step changes
    window.scrollTo(0, 0)
  }, [currentStep])

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    language: 'en',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleSubmit()
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.mobile) return

    setLoading(true)
    setTimeout(() => {
      localStorage.setItem('user', JSON.stringify({ ...formData, role: 'farmer' }))
      router.push('/dashboard')
    }, 800)
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.name.trim().length > 0
      case 1:
        return formData.email && formData.mobile && /^\d{10}$/.test(formData.mobile)
      case 2:
        return true
      default:
        return false
    }
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Progress Bar */}
      <div className="w-full h-1 bg-card">
        <div 
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 flex flex-col justify-center">
        <div className="max-w-lg mx-auto w-full">
          {/* Header */}
          <div className="mb-8 sm:mb-10">
            <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-green-700 font-medium text-sm sm:text-base mb-6 sm:mb-8">
              <ArrowLeft size={18} />
              Back to Home
            </Link>
            <div className="space-y-2 sm:space-y-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground">Create Your Account</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Step {currentStep + 1} of {steps.length}: {steps[currentStep]}</p>
            </div>
          </div>

          {/* Form Steps */}
          <form className="space-y-6 sm:space-y-8 mb-8">
            {/* Step 1: Basic Details */}
            {currentStep === 0 && (
              <div className="space-y-5 sm:space-y-6 animate-fadeIn">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Full Name *</label>
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm sm:text-base"
                      autoFocus
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Contact Info */}
            {currentStep === 1 && (
              <div className="space-y-5 sm:space-y-6 animate-fadeIn">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Email Address *</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm sm:text-base"
                      autoFocus
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Mobile Number *</label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      placeholder="10-digit number"
                      maxLength={10}
                      className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm sm:text-base"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-2">OTP will be sent to this number</p>
                </div>

                {/* Security Message */}
                <div className="bg-green-50 border border-primary/20 rounded-lg p-4 text-xs sm:text-sm text-primary space-y-1">
                  <p className="font-semibold">✓ Your data is secure</p>
                  <p className="text-primary/80">Encrypted and used only for loan processing</p>
                </div>
              </div>
            )}

            {/* Step 3: Preferences */}
            {currentStep === 2 && (
              <div className="space-y-5 sm:space-y-6 animate-fadeIn">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Preferred Language</label>
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 sm:py-3.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm sm:text-base"
                  >
                    <option value="en">English</option>
                    <option value="hi">हिंदी</option>
                    <option value="mr">मराठी</option>
                    <option value="ta">தமிழ்</option>
                    <option value="te">తెలుగు</option>
                  </select>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-xs sm:text-sm space-y-2">
                  <p className="font-semibold text-blue-900">Ready to apply?</p>
                  <p className="text-blue-900/80">Complete your registration and start your loan application immediately.</p>
                </div>
              </div>
            )}
          </form>

          {/* Action Buttons */}
          <div className="space-y-3 sm:space-y-0 sm:flex sm:gap-3">
            {currentStep > 0 && (
              <button
                onClick={handleBack}
                className="w-full sm:w-auto px-6 py-3 sm:py-2.5 rounded-lg border-2 border-primary text-primary bg-transparent hover:bg-green-50 transition-colors font-medium text-sm sm:text-base"
              >
                Previous
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={!isStepValid() || loading}
              className={`w-full sm:flex-1 px-6 py-3 sm:py-2.5 rounded-lg bg-primary text-white font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {loading && <Loader size={18} className="animate-spin" />}
              {currentStep === steps.length - 1 ? 'Create Account' : <>
                Next <ArrowRight size={18} />
              </>}
            </button>
          </div>

          {/* Sign In Link */}
          <div className="text-center mt-6 sm:mt-8 text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link href="/auth/login" className="text-primary font-semibold hover:text-green-700">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

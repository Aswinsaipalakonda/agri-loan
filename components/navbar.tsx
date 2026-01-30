'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Globe } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { useAuth } from '@/lib/auth-context'
import type { Language } from '@/lib/translations'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { language, setLanguage } = useLanguage()
  const { isAuthenticated, signOut } = useAuth()

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिंदी' },
    { code: 'mr', label: 'मराठी' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'te', label: 'తెలుగు' },
  ]

  const navLabels: Record<Language, { home: string; apply: string; track: string; support: string; signIn: string; dashboard: string; logout: string }> = {
    en: { home: 'Home', apply: 'Apply for Loan', track: 'Track Application', support: 'Support', signIn: 'Sign In', dashboard: 'Dashboard', logout: 'Logout' },
    hi: { home: 'होम', apply: 'ऋण के लिए आवेदन करें', track: 'आवेदन ट्रैक करें', support: 'सहायता', signIn: 'साइन इन करें', dashboard: 'डैशबोर्ड', logout: 'लॉगआउट' },
    mr: { home: 'होम', apply: 'कर्ज अर्ज करा', track: 'अर्ज ट्रॅक करा', support: 'समर्थन', signIn: 'साइन इन करा', dashboard: 'डॅशबोर्ड', logout: 'लॉगआउट' },
    ta: { home: 'முகப்பு', apply: 'கடன் விண்ணப்பம்', track: 'விண்ணப்பத்தை கண்காணிக்கவும்', support: 'ஆதரவு', signIn: 'உள்நுழைக', dashboard: 'டாஷ்போர்டு', logout: 'வெளியேறு' },
    te: { home: 'హోమ్', apply: 'రుణ కోసం దరఖాస్తు', track: 'దరఖాస్తును ట్రాక్ చేయండి', support: 'మద్దతు', signIn: 'సైన్ ఇన్ చేయండి', dashboard: 'డాష్‌బోర్డ్', logout: 'లాగ్అవుట్' },
  }

  // Public links (shown when NOT logged in)
  const publicLinks = [
    { href: '/', label: navLabels[language].home },
    { href: '/support', label: navLabels[language].support },
  ]

  // Protected links (shown when logged in)
  const protectedLinks = [
    { href: '/dashboard', label: navLabels[language].dashboard },
    { href: '/loan/apply', label: navLabels[language].apply },
    { href: '/support', label: navLabels[language].support },
  ]

  const navLinks = isAuthenticated ? protectedLinks : publicLinks

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-serif font-bold text-lg">
              🌾
            </div>
            <div className="hidden sm:block">
              <div className="font-serif font-bold text-foreground text-base">AgriLoan</div>
              <div className="text-xs text-muted-foreground">Smart Approval</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-primary font-medium transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Selector */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 text-foreground hover:text-primary transition-colors p-2 hover:bg-card rounded-lg text-sm font-medium">
                <Globe size={18} />
                <span className="hidden sm:inline">{language.toUpperCase()}</span>
              </button>
              <div className="absolute right-0 mt-2 w-40 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code as Language)}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-card transition-colors ${language === lang.code ? 'bg-primary/10 text-primary font-medium' : 'text-foreground'
                      }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <button onClick={() => signOut()} className="btn-outline hidden sm:inline-flex text-sm">
                {navLabels[language].logout}
              </button>
            ) : (
              <Link href="/auth/login" className="btn-primary hidden sm:inline-flex text-sm">
                {navLabels[language].signIn}
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-foreground hover:text-primary transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-foreground hover:bg-card rounded-lg transition-colors text-sm"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <button
                onClick={() => {
                  signOut()
                  setIsOpen(false)
                }}
                className="block w-full text-left px-4 py-2 text-red-600 font-medium hover:bg-red-50 rounded-lg transition-colors text-sm"
              >
                {navLabels[language].logout}
              </button>
            ) : (
              <Link
                href="/auth/login"
                className="block px-4 py-2 text-primary font-medium hover:bg-green-50 rounded-lg transition-colors text-sm"
                onClick={() => setIsOpen(false)}
              >
                {navLabels[language].signIn}
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

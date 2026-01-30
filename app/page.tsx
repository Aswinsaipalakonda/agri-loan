'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useAuth } from '@/lib/auth-context'
import { useLanguage } from '@/lib/language-context'
import { ArrowRight, CheckCircle2, Zap, Users, Clock, TrendingUp, Leaf, MapPin } from 'lucide-react'
import { getTranslation } from '@/lib/translations'

export default function Home() {
  const [email, setEmail] = useState('')
  const { isAuthenticated } = useAuth()
  const { language } = useLanguage()
  const t = getTranslation(language)

  const features = [
    {
      icon: Zap,
      title: t.features.fast.title,
      description: t.features.fast.desc,
    },
    {
      icon: Users,
      title: t.features.language.title,
      description: t.features.language.desc,
    },
    {
      icon: MapPin,
      title: t.features.noVisit.title,
      description: t.features.noVisit.desc,
    },
    {
      icon: TrendingUp,
      title: t.features.approval.title,
      description: t.features.approval.desc,
    },
  ]

  const steps = [
    {
      number: '1',
      title: t.process.step1.title,
      description: t.process.step1.desc,
    },
    {
      number: '2',
      title: t.process.step2.title,
      description: t.process.step2.desc,
    },
    {
      number: '3',
      title: t.process.step3.title,
      description: t.process.step3.desc,
    },
    {
      number: '4',
      title: t.process.step4.title,
      description: t.process.step4.desc,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-28 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight">
                  {t.hero.title}
                  <span className="text-primary block sm:inline"> {t.hero.titleHighlight}</span>
                </h1>
              </div>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg">
                {t.hero.subtitle}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                <Link 
                  href={isAuthenticated ? "/loan/apply" : "/auth/login"} 
                  className="btn-primary inline-flex items-center justify-center text-sm sm:text-base"
                >
                  {isAuthenticated ? t.hero.applyBtn : 'Get Started'}
                  <ArrowRight size={18} className="ml-2" />
                </Link>
                <Link 
                  href={isAuthenticated ? "/loan/track/demo" : "/support"} 
                  className="btn-outline inline-flex items-center justify-center text-sm sm:text-base"
                >
                  {isAuthenticated ? t.hero.trackBtn : 'Learn More'}
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 sm:pt-8 border-t border-border">
                <p className="text-xs sm:text-sm text-muted-foreground mb-4 font-medium">{t.hero.trustedBy}</p>
                <div className="grid grid-cols-3 gap-4 sm:gap-8">
                  <div>
                    <div className="font-serif font-bold text-foreground text-base sm:text-lg md:text-xl">50K+</div>
                    <div className="text-muted-foreground text-xs sm:text-sm">{t.hero.loansApproved}</div>
                  </div>
                  <div>
                    <div className="font-serif font-bold text-foreground text-base sm:text-lg md:text-xl">₹5000Cr+</div>
                    <div className="text-muted-foreground text-xs sm:text-sm">{t.hero.totalDisbursed}</div>
                  </div>
                  <div>
                    <div className="font-serif font-bold text-foreground text-base sm:text-lg md:text-xl">95%</div>
                    <div className="text-muted-foreground text-xs sm:text-sm">{t.hero.satisfactionRate}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-full lg:min-h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-amber-50 rounded-2xl border border-border flex items-center justify-center overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-center px-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary text-white mb-4 sm:mb-6">
                    <Leaf size={40} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif font-bold text-xl sm:text-2xl text-foreground mb-2">Smart Agri-Loan</h3>
                  <p className="text-muted-foreground text-sm">Powered by AI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose AgriLoan - Minimal Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-3 sm:space-y-4 mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground">Why AgriLoan?</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Built for Indian farmers. Trusted by thousands. Powered by AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
            {/* Feature Card 1 */}
            <div className="flex gap-4 sm:gap-6">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock size={24} className="text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-foreground mb-2">48-72 Hour Approval</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get your loan approved in just 2-3 days with our AI-powered verification system. No waiting weeks for decisions.
                </p>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="flex gap-4 sm:gap-6">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users size={24} className="text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-foreground mb-2">10+ Indian Languages</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Available in Hindi, Marathi, Tamil, Telugu, Kannada, and more. Apply in your local language effortlessly.
                </p>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="flex gap-4 sm:gap-6">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 size={24} className="text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-foreground mb-2">No Hidden Charges</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Transparent pricing with no processing fees. See exactly what you'll pay before you apply.
                </p>
              </div>
            </div>

            {/* Feature Card 4 */}
            <div className="flex gap-4 sm:gap-6">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap size={24} className="text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-foreground mb-2">100% Digital Process</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Complete your entire application online. No paperwork, no bank visits required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Simple Timeline */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-3 sm:space-y-4 mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground">Simple 4-Step Process</h2>
            <p className="text-base sm:text-lg text-muted-foreground">Get your loan approval in just 4 easy steps</p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4 sm:gap-6 items-start">
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-primary text-white font-serif font-bold text-lg sm:text-xl">
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-1 h-20 sm:h-24 bg-gradient-to-b from-primary/30 to-primary/0 mt-2" />
                  )}
                </div>
                <div className="flex-1 pt-1 pb-6 sm:pb-8">
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24 bg-foreground text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div className="space-y-2 sm:space-y-3">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold">48-72h</div>
              <p className="text-gray-300 text-sm sm:text-base">{t.stats.approvalTime}</p>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold">₹50L+</div>
              <p className="text-gray-300 text-sm sm:text-base">{t.stats.avgLoanAmount}</p>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold">25+</div>
              <p className="text-gray-300 text-sm sm:text-base">{t.stats.bankPartners}</p>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold">10+</div>
              <p className="text-gray-300 text-sm sm:text-base">{t.stats.statesCovered}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Minimal */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 bg-primary text-white">
        <div className="max-w-2xl mx-auto text-center space-y-6 sm:space-y-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold">Ready to Grow Your Farm?</h2>
          <p className="text-base sm:text-lg text-green-50 leading-relaxed">
            Start your journey to better agricultural financing. Apply now and get approved within 72 hours.
          </p>

          <div className="pt-4">
            <Link 
              href={isAuthenticated ? "/loan/apply" : "/auth/login"}
              className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors"
            >
              {isAuthenticated ? 'Apply Now' : 'Sign In to Apply'}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

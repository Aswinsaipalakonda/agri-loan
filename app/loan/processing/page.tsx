'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const processingSteps = [
  { label: 'Verifying profile information', duration: 3 },
  { label: 'Checking eligibility criteria', duration: 4 },
  { label: 'Analyzing agricultural profile', duration: 5 },
  { label: 'Matching with available loans', duration: 3 },
  { label: 'Generating recommendation report', duration: 4 },
]

export default function ProcessingPage() {
  const router = useRouter()
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const totalDuration = processingSteps.reduce((sum, step) => sum + step.duration, 0)
    let elapsed = 0

    // Simulate step-by-step processing
    processingSteps.forEach((step, index) => {
      setTimeout(() => {
        setCurrentStepIndex(index)
      }, elapsed * 1000)

      elapsed += step.duration
    })

    // Simulate overall progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          return 95
        }
        return prev + Math.random() * 15
      })
    }, 800)

    // Complete after all steps
    setTimeout(() => {
      setProgress(100)
      setIsComplete(true)
      setTimeout(() => {
        router.push('/loan/result')
      }, 2000)
    }, totalDuration * 1000)

    return () => clearInterval(progressInterval)
  }, [router])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center py-12 md:py-24">
        <div className="card-primary w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
              <div className="relative w-16 h-16">
                {/* Animated spinner */}
                <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                <div
                  className="absolute inset-0 rounded-full border-4 border-primary border-t-primary border-r-primary border-b-transparent border-l-transparent animate-spin"
                  style={{ animationDuration: '2s' }}
                />
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">Processing Your Application</h1>
            <p className="text-muted-foreground">Our AI is analyzing your profile...</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Overall Progress</span>
              <span className="text-sm font-mono font-bold text-primary">{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-3 bg-card rounded-full overflow-hidden border border-border">
              <div
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Processing Steps */}
          <div className="space-y-3 mb-8">
            {processingSteps.map((step, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                  index < currentStepIndex
                    ? 'bg-green-50 border border-success'
                    : index === currentStepIndex
                      ? 'bg-primary/10 border border-primary animate-pulse'
                      : 'bg-card border border-border opacity-50'
                }`}
              >
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center font-medium text-sm ${
                    index < currentStepIndex
                      ? 'bg-success text-white'
                      : index === currentStepIndex
                        ? 'bg-primary text-white animate-spin'
                        : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {index < currentStepIndex ? '✓' : '○'}
                </div>
                <p
                  className={`flex-1 text-sm font-medium ${
                    index <= currentStepIndex ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {step.label}
                </p>
                {index === currentStepIndex && (
                  <span className="text-xs text-muted-foreground font-mono">{step.duration}s</span>
                )}
              </div>
            ))}
          </div>

          {/* Completion Message */}
          {isComplete && (
            <div className="bg-green-50 border border-success rounded-lg p-4 text-center animate-in fade-in zoom-in">
              <p className="text-sm text-green-800 font-medium">
                Analysis complete! Redirecting to results...
              </p>
            </div>
          )}

          {/* Info Box */}
          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-xs text-muted-foreground leading-relaxed">
              This is a demo. Real processing typically takes 24-48 hours. We'll notify you via email and SMS when results are ready.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

'use client';

import { Check, ChevronRight } from 'lucide-react'
import { useRef, useEffect } from 'react'

interface StepperProps {
  steps: string[]
  currentStep: number
  onStepClick?: (step: number) => void
}

export function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      const activeElement = scrollRef.current.children[currentStep] as HTMLElement
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
      }
    }
  }, [currentStep])

  return (
    <div className="w-full">
      {/* Mobile/Compact View */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-2">
          <div>
            <span className="text-xs font-bold text-primary tracking-wider uppercase">Step {currentStep + 1} of {steps.length}</span>
            <p className="text-lg font-serif font-bold text-foreground leading-none mt-1">
              {steps[currentStep]}
            </p>
          </div>
          <div className="radial-progress text-primary text-xs font-bold" style={{ "--value": Math.round(((currentStep + 1) / steps.length) * 100), "--size": "2rem" } as any}>
            {Math.round(((currentStep + 1) / steps.length) * 100)}%
          </div>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mt-2">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Desktop View */}
      <div className="hidden md:block">
        <div
          ref={scrollRef}
          className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide snap-x pt-2 px-1"
        >
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            const isPending = index > currentStep;

            return (
              <div
                key={index}
                className={`flex items-center flex-shrink-0 snap-start group ${index !== steps.length - 1 ? 'w-auto' : ''
                  }`}
              >
                <button
                  onClick={() => onStepClick?.(index)}
                  disabled={isPending}
                  className={`flex items-center gap-3 px-4 py-2 rounded-full transition-all duration-300 border ${isActive
                      ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 ring-2 ring-primary/20 ring-offset-2'
                      : isCompleted
                        ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                        : 'bg-white text-gray-400 border-gray-200 cursor-not-allowed'
                    }`}
                >
                  <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold transition-colors ${isActive ? 'bg-white/20' : isCompleted ? 'bg-green-200' : 'bg-gray-100'
                    }`}>
                    {isCompleted ? <Check size={14} /> : index + 1}
                  </div>
                  <span className={`text-sm font-medium whitespace-nowrap ${isActive ? 'block' : 'hidden lg:block'}`}>
                    {step}
                  </span>
                </button>

                {index < steps.length - 1 && (
                  <div className="flex items-center px-2">
                    <ChevronRight size={16} className={`${isCompleted ? 'text-green-500' : 'text-gray-300'}`} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Stepper

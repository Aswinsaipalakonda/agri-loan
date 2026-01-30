'use client'

import { useEffect, useState } from 'react'
import {
  onApplicationStatusChange,
  onUserApplicationsChange,
  LoanApplication,
  ApplicationStatus,
} from '@/lib/firestore-utils'

/**
 * Hook to listen for real-time application status updates
 */
export function useApplicationStatus(applicationId: string) {
  const [status, setStatus] = useState<ApplicationStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!applicationId) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const unsubscribe = onApplicationStatusChange(applicationId, (newStatus) => {
        setStatus(newStatus)
        setLoading(false)
      })

      return () => unsubscribe()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load status'
      setError(errorMessage)
      setLoading(false)
    }
  }, [applicationId])

  return { status, loading, error }
}

/**
 * Hook to listen for real-time user applications
 */
export function useUserApplications(userId: string) {
  const [applications, setApplications] = useState<LoanApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const unsubscribe = onUserApplicationsChange(userId, (newApplications) => {
        setApplications(newApplications)
        setLoading(false)
      })

      return () => unsubscribe()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load applications'
      setError(errorMessage)
      setLoading(false)
    }
  }, [userId])

  return { applications, loading, error }
}

/**
 * Hook to listen for multiple applications
 */
export function useApplicationDetails(applicationId: string) {
  const [application, setApplication] = useState<LoanApplication | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!applicationId) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      // For now, this is a placeholder. In a real app, you'd fetch single application
      // and listen to changes. For multiple applications, use useUserApplications
      const unsubscribe = onUserApplicationsChange('dummy', (apps) => {
        const found = apps.find((a) => a.id === applicationId)
        setApplication(found || null)
        setLoading(false)
      })

      return () => unsubscribe()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load application'
      setError(errorMessage)
      setLoading(false)
    }
  }, [applicationId])

  return { application, loading, error }
}

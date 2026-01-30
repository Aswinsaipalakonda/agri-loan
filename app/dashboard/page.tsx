'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { RouteGuard } from '@/components/route-guard'
import { useAuth } from '@/lib/auth-context'
import { ArrowRight, Eye, Download, MessageSquare, LogOut, PlusCircle, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'

function DashboardContent() {
  const { user, signOut } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [userName, setUserName] = useState('')
  const [applications, setApplications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setMounted(true)

    // Fetch user name from Firestore
    const fetchUserData = async () => {
      if (user?.uid) {
        try {
          const userDoc = await getDocs(query(collection(db, 'farmers'), where('uid', '==', user.uid)))
          if (!userDoc.empty) {
            const userData = userDoc.docs[0].data()
            setUserName(userData.name || user.email?.split('@')[0] || 'Farmer')
          }
        } catch (error) {
          console.error('Error fetching user data:', error)
        }
      }
    }

    // Fetch loan applications from Firestore
    const fetchApplications = async () => {
      if (user?.uid) {
        try {
          const appsQuery = query(
            collection(db, 'loan_applications'),
            where('farmerId', '==', user.uid)
          )
          const appsSnapshot = await getDocs(appsQuery)
          const appsData = appsSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }))
          // Sort by createdAt in memory
          appsData.sort((a: any, b: any) => {
            const aTime = a.createdAt?.toMillis?.() || 0
            const bTime = b.createdAt?.toMillis?.() || 0
            return bTime - aTime
          })
          setApplications(appsData)
        } catch (error) {
          console.error('Error fetching applications:', error)
          setApplications([])
        } finally {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }

    fetchUserData()
    fetchApplications()
  }, [user])

  const stats = [
    { label: 'Total Applications', value: applications.length.toString(), icon: TrendingUp, color: 'text-blue-600' },
    { label: 'Approved', value: applications.filter(app => app.status === 'approved').length.toString(), icon: CheckCircle, color: 'text-green-600' },
    { label: 'Pending', value: applications.filter(app => app.status === 'pending').length.toString(), icon: Clock, color: 'text-amber-600' },
    { label: 'Rejected', value: applications.filter(app => app.status === 'rejected').length.toString(), icon: XCircle, color: 'text-red-600' },
  ]

  const getStatusBadge = (status: string) => {
    const statusClass: { [key: string]: string } = {
      approved: 'status-approved',
      pending: 'status-pending',
      rejected: 'status-rejected',
    }
    return statusClass[status] || 'status-pending'
  }

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-green-50 to-amber-50 border-b border-border px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-foreground">
              Welcome back, {user?.displayName || user?.email?.split('@')[0] || 'Farmer'}!
            </h1>
            <p className="text-muted-foreground mt-1">Track your loan applications and manage your profile</p>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white transition-colors text-foreground"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-green-50 to-amber-50 border border-border rounded-lg p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Welcome back, {userName}!</h1>
              <p className="text-muted-foreground">Here's your loan application summary</p>
            </div>
            <Link href="/loan/apply" className="btn-primary whitespace-nowrap">
              <PlusCircle size={20} className="mr-2" />
              Quick Apply Loan
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="card-primary">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-blue-50 ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
                <div className="text-3xl font-serif font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Recent Applications */}
        <div className="card-primary mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-serif font-bold text-foreground">Recent Applications</h2>
            <Link href="#" className="text-primary hover:text-green-700 font-medium text-sm">
              View All
            </Link>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground text-sm">Application ID</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground text-sm">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground text-sm">Crop</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground text-sm">Period</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground text-sm">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground text-sm">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground text-sm">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-muted-foreground">
                      Loading applications...
                    </td>
                  </tr>
                ) : applications.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-muted-foreground">
                      No applications yet. Start by applying for a loan!
                    </td>
                  </tr>
                ) : (
                  applications.map((app: any) => (
                    <tr key={app.id} className="border-b border-border hover:bg-card transition-colors">
                      <td className="py-4 px-4 font-mono text-sm text-primary">{app.applicationId || app.id}</td>
                      <td className="py-4 px-4 font-serif font-bold text-foreground">₹{app.loanAmount?.toLocaleString() || '0'}</td>
                      <td className="py-4 px-4 text-foreground">{app.primaryCrop || 'N/A'}</td>
                      <td className="py-4 px-4 text-muted-foreground">{app.loanPeriod ? `${app.loanPeriod} months` : 'N/A'}</td>
                      <td className="py-4 px-4">
                        <span className={`status-badge ${getStatusBadge(app.status || 'pending')}`}>
                          {getStatusLabel(app.status || 'pending')}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground text-sm">
                        {app.createdAt?.toDate?.()?.toLocaleDateString() || 'N/A'}
                      </td>
                      <td className="py-4 px-4">
                        <Link
                          href={`/loan/track/${app.id}`}
                          className="text-primary hover:text-green-700 font-medium flex items-center gap-1"
                        >
                          <Eye size={16} />
                          View
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {loading ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading applications...
              </div>
            ) : applications.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No applications yet. Start by applying for a loan!
              </div>
            ) : (
              applications.map((app: any) => (
                <div key={app.id} className="bg-background border border-border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-mono text-xs text-primary mb-1">{app.applicationId || app.id}</p>
                      <p className="font-serif font-bold text-lg text-foreground">₹{app.loanAmount?.toLocaleString() || '0'}</p>
                    </div>
                    <span className={`status-badge ${getStatusBadge(app.status || 'pending')}`}>
                      {getStatusLabel(app.status || 'pending')}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Crop</p>
                      <p className="text-foreground font-medium">{app.primaryCrop || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Period</p>
                      <p className="text-foreground font-medium">{app.loanPeriod ? `${app.loanPeriod} months` : 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Date</p>
                      <p className="text-foreground font-medium">{app.createdAt?.toDate?.()?.toLocaleDateString() || 'N/A'}</p>
                    </div>
                  </div>
                  <Link
                    href={`/loan/track/${app.id}`}
                    className="btn-outline w-full text-center flex items-center justify-center gap-1"
                  >
                    <Eye size={16} />
                    View Details
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* View Profile */}
          <div className="card-primary flex flex-col">
            <h3 className="font-serif font-bold text-lg text-foreground mb-2">View Profile</h3>
            <p className="text-muted-foreground text-sm mb-4 flex-1">
              Check and update your personal and agricultural details
            </p>
            <Link href="/profile" className="text-primary hover:text-green-700 font-medium flex items-center gap-2">
              Go to Profile
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Upload Documents */}
          <div className="card-primary flex flex-col">
            <h3 className="font-serif font-bold text-lg text-foreground mb-2">Upload Documents</h3>
            <p className="text-muted-foreground text-sm mb-4 flex-1">
              Submit Aadhaar, land documents, and insurance documents
            </p>
            <Link href="/documents" className="text-primary hover:text-green-700 font-medium flex items-center gap-2">
              Upload Now
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Support */}
          <div className="card-primary flex flex-col">
            <h3 className="font-serif font-bold text-lg text-foreground mb-2">Need Help?</h3>
            <p className="text-muted-foreground text-sm mb-4 flex-1">
              Get answers to common questions or contact our support team
            </p>
            <Link href="/support" className="text-primary hover:text-green-700 font-medium flex items-center gap-2">
              Visit Support
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function DashboardPage() {
  return (
    <RouteGuard requiredAuth={true}>
      <DashboardContent />
    </RouteGuard>
  )
}

'use client'

import { use } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Breadcrumb } from '@/components/breadcrumb'
import { Clock, MapPin, User, Phone, Mail, AlertCircle } from 'lucide-react'

interface TimelineItem {
  status: string
  date: string
  completed: boolean
  description: string
}

const timeline: TimelineItem[] = [
  {
    status: 'Application Submitted',
    date: '2026-01-28',
    completed: true,
    description: 'Your application was received and logged into the system',
  },
  {
    status: 'AI Analysis In Progress',
    date: '2026-01-29',
    completed: true,
    description: 'Our AI is reviewing your agricultural and financial profile',
  },
  {
    status: 'Sent to Bank',
    date: '2026-01-30',
    completed: true,
    description: 'Your application has been forwarded to selected partner banks',
  },
  {
    status: 'Bank Review',
    date: '2026-01-31',
    completed: false,
    description: 'Bank officers are evaluating your loan eligibility and terms',
  },
  {
    status: 'Decision Pending',
    date: 'Today',
    completed: false,
    description: 'Expected approval or further information request',
  },
  {
    status: 'Disbursement',
    date: '2026-02-01',
    completed: false,
    description: 'Loan amount will be transferred to your account',
  },
]

export default function TrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const applicationId = id
  const assignedOfficer = 'Priya Sharma'
  const officerPhone = '+91 98765 43210'
  const officerEmail = 'priya.sharma@bank.com'
  const estimatedCompletion = '2026-02-01'

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Dashboard', href: '/dashboard' }, { label: 'Track Application' }]} />

        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard" className="flex items-center gap-2 text-primary hover:text-green-700 font-medium mb-4">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Application Tracking</h1>
          <p className="text-muted-foreground">
            Application ID: <span className="font-mono font-bold">{applicationId}</span>
          </p>
        </div>

        {/* Quick Status Card */}
        <div className="card-primary mb-8 border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-background">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-foreground mb-1">Current Status</h3>
              <p className="text-2xl font-serif font-bold text-secondary mb-2">Bank Review In Progress</p>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Clock size={16} />
                Estimated completion: {estimatedCompletion}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Progress</p>
              <div className="text-4xl font-serif font-bold text-secondary">60%</div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="card-primary mb-8">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-8">Application Timeline</h3>

          <div className="space-y-0">
            {timeline.map((item, index) => (
              <div key={index} className={`py-6 ${index !== timeline.length - 1 ? 'border-b border-border' : ''}`}>
                <div className="flex gap-4 md:gap-6">
                  {/* Timeline Dot & Line */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-xs ${item.completed
                        ? 'bg-success text-white border-2 border-success'
                        : index === timeline.findIndex((t) => !t.completed)
                          ? 'bg-secondary text-white border-2 border-secondary'
                          : 'bg-muted text-muted-foreground border-2 border-muted'
                        }`}
                    >
                      {item.completed ? '✓' : '○'}
                    </div>
                    {index !== timeline.length - 1 && (
                      <div
                        className={`w-1 h-12 my-2 ${item.completed ? 'bg-success' : 'bg-muted'
                          }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-0.5">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-1">
                      <h4 className="font-serif font-bold text-lg text-foreground">{item.status}</h4>
                      <p className={`text-sm font-medium ${item.completed ? 'text-success' : 'text-amber-600'}`}>
                        {item.date}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assigned Officer Card */}
        <div className="card-primary mb-8">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Your Assigned Officer</h3>

          <div className="bg-background border border-border rounded-lg p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <User size={32} className="text-primary" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg text-foreground mb-1">{assignedOfficer}</h4>
                <p className="text-sm text-muted-foreground">Loan Processing Officer</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                <Phone size={18} />
                <a href={`tel:${officerPhone}`} className="font-medium">
                  {officerPhone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                <Mail size={18} />
                <a href={`mailto:${officerEmail}`} className="font-medium">
                  {officerEmail}
                </a>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                Feel free to contact your assigned officer for updates or if you have any questions about your application.
                Response time is typically 24-48 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card-primary">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Notification History</h3>

          <div className="space-y-3">
            <div className="bg-green-50 border border-success rounded-lg p-4 flex gap-3">
              <div className="flex-shrink-0 mt-0.5">✓</div>
              <div>
                <p className="font-medium text-green-900">Application Received</p>
                <p className="text-xs text-green-800 mt-0.5">Jan 28, 2026 - 10:30 AM</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-info rounded-lg p-4 flex gap-3">
              <div className="flex-shrink-0 mt-0.5">ℹ</div>
              <div>
                <p className="font-medium text-blue-900">Sent to Bank Processing</p>
                <p className="text-xs text-blue-800 mt-0.5">Jan 30, 2026 - 2:15 PM</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-warning rounded-lg p-4 flex gap-3">
              <AlertCircle size={20} className="flex-shrink-0 text-amber-600" />
              <div>
                <p className="font-medium text-amber-900">Awaiting Bank Review</p>
                <p className="text-xs text-amber-800 mt-0.5">Jan 31, 2026 - Ongoing</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

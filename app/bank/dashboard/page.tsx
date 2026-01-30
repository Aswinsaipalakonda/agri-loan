'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Filter, Eye, CheckCircle, XCircle, Clock } from 'lucide-react'

const applications = [
  {
    id: 'APP-001',
    farmerName: 'Rajesh Kumar',
    amount: '₹5,00,000',
    location: 'Maharashtra',
    status: 'pending',
    submittedDate: '2024-01-20',
    aiScore: 87,
  },
  {
    id: 'APP-002',
    farmerName: 'Amit Singh',
    amount: '₹3,50,000',
    location: 'Punjab',
    status: 'approved',
    submittedDate: '2024-01-18',
    aiScore: 92,
  },
  {
    id: 'APP-003',
    farmerName: 'Priya Verma',
    amount: '₹2,75,000',
    location: 'Haryana',
    status: 'rejected',
    submittedDate: '2024-01-15',
    aiScore: 58,
  },
  {
    id: 'APP-004',
    farmerName: 'Mohan Reddy',
    amount: '₹4,25,000',
    location: 'Telangana',
    status: 'pending',
    submittedDate: '2024-01-19',
    aiScore: 78,
  },
]

export default function BankDashboardPage() {
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredApps = filterStatus === 'all' ? applications : applications.filter((app) => app.status === filterStatus)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return 'status-approved'
      case 'pending':
        return 'status-pending'
      case 'rejected':
        return 'status-rejected'
      default:
        return 'status-pending'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle size={20} className="text-success" />
      case 'rejected':
        return <XCircle size={20} className="text-error" />
      case 'pending':
      default:
        return <Clock size={20} className="text-warning" />
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Loan Applications</h1>
            <p className="text-muted-foreground">Review and approve farmer loan applications</p>
          </div>
          <Link href="/" className="text-primary hover:text-green-700 font-medium">
            Logout
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="card-primary">
            <div className="text-3xl font-serif font-bold text-foreground mb-1">{applications.length}</div>
            <p className="text-sm text-muted-foreground">Total Applications</p>
          </div>
          <div className="card-primary">
            <div className="text-3xl font-serif font-bold text-success mb-1">
              {applications.filter((a) => a.status === 'approved').length}
            </div>
            <p className="text-sm text-muted-foreground">Approved</p>
          </div>
          <div className="card-primary">
            <div className="text-3xl font-serif font-bold text-warning mb-1">
              {applications.filter((a) => a.status === 'pending').length}
            </div>
            <p className="text-sm text-muted-foreground">Pending</p>
          </div>
          <div className="card-primary">
            <div className="text-3xl font-serif font-bold text-error mb-1">
              {applications.filter((a) => a.status === 'rejected').length}
            </div>
            <p className="text-sm text-muted-foreground">Rejected</p>
          </div>
        </div>

        {/* Filter */}
        <div className="card-primary mb-8">
          <div className="flex items-center gap-4 flex-wrap">
            <Filter size={20} className="text-muted-foreground" />
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'all' ? 'bg-primary text-white' : 'bg-background hover:bg-card'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'pending' ? 'bg-primary text-white' : 'bg-background hover:bg-card'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilterStatus('approved')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'approved' ? 'bg-primary text-white' : 'bg-background hover:bg-card'
              }`}
            >
              Approved
            </button>
            <button
              onClick={() => setFilterStatus('rejected')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'rejected' ? 'bg-primary text-white' : 'bg-background hover:bg-card'
              }`}
            >
              Rejected
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="card-primary overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Application ID</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Farmer Name</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Amount</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Location</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">AI Score</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.map((app) => (
                <tr key={app.id} className="border-b border-border hover:bg-card transition-colors">
                  <td className="px-4 py-3 font-mono text-primary">{app.id}</td>
                  <td className="px-4 py-3 font-medium text-foreground">{app.farmerName}</td>
                  <td className="px-4 py-3 font-serif font-bold text-foreground">{app.amount}</td>
                  <td className="px-4 py-3 text-muted-foreground">{app.location}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${app.aiScore}%` }}
                        />
                      </div>
                      <span className="font-mono text-sm font-bold">{app.aiScore}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(app.status)}
                      <span className={`status-badge ${getStatusBadge(app.status)}`}>
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-primary hover:text-green-700 font-medium flex items-center gap-1">
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Footer />
    </div>
  )
}

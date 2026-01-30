'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Breadcrumb } from '@/components/breadcrumb'
import { Upload, Check, X, FileText, AlertCircle } from 'lucide-react'

interface DocumentItem {
  id: string
  title: string
  description: string
  status: 'pending' | 'uploaded' | 'verified'
  fileName?: string
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([
    {
      id: 'aadhar',
      title: 'Aadhar Card',
      description: 'Front and back scans of your Aadhar card',
      status: 'uploaded',
      fileName: 'aadhar_scan.pdf',
    },
    { id: 'pan', title: 'PAN Card', description: 'Scan of your PAN card', status: 'pending' },
    {
      id: 'land',
      title: 'Land Documents',
      description: 'Land certificate, deed, or other ownership proof',
      status: 'uploaded',
      fileName: 'land_certificate.pdf',
    },
    {
      id: 'insurance',
      title: 'Crop Insurance',
      description: 'Insurance policy details if available',
      status: 'pending',
    },
    {
      id: 'bank',
      title: 'Bank Statements',
      description: 'Last 6 months of bank statements',
      status: 'pending',
    },
    {
      id: 'soil',
      title: 'Soil Test Report',
      description: 'Latest soil quality test report',
      status: 'uploaded',
      fileName: 'soil_test_2024.pdf',
    },
  ])

  const handleFileChange = (id: string, file: File | null) => {
    if (file) {
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === id ? { ...doc, status: 'uploaded', fileName: file.name } : doc
        )
      )
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-50 border-success'
      case 'uploaded':
        return 'bg-blue-50 border-info'
      case 'pending':
        return 'bg-amber-50 border-warning'
      default:
        return 'bg-card border-border'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'verified':
        return 'Verified'
      case 'uploaded':
        return 'Uploaded'
      case 'pending':
        return 'Pending'
      default:
        return 'Unknown'
    }
  }

  const uploadedCount = documents.filter((d) => d.status !== 'pending').length

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Dashboard', href: '/dashboard' }, { label: 'Documents' }]} />

        {/* Header */}
        <div>
          <Link href="/dashboard" className="flex items-center gap-2 text-primary hover:text-green-700 font-medium mb-4">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Upload Documents</h1>
          <p className="text-muted-foreground">Upload required documents to speed up your loan processing</p>
        </div>

        {/* Progress Card */}
        <div className="card-primary bg-gradient-to-r from-green-50 to-background border-2 border-green-200 mt-8 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-serif font-bold text-foreground">Document Submission Progress</h3>
            <span className="text-2xl font-serif font-bold text-primary">
              {uploadedCount}/{documents.length}
            </span>
          </div>
          <div className="w-full h-3 bg-card rounded-full overflow-hidden border border-border">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${(uploadedCount / documents.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Info Alert */}
        <div className="bg-blue-50 border border-info rounded-lg p-4 mb-8 flex gap-3">
          <AlertCircle size={20} className="flex-shrink-0 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-900 mb-1">Document Requirements</p>
            <p className="text-sm text-blue-800">
              All documents must be clear, legible scans or photos. Accepted formats: PDF, JPG, PNG. Maximum size: 5MB per file.
            </p>
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {documents.map((doc) => (
            <div key={doc.id} className={`border-2 rounded-lg p-6 ${getStatusColor(doc.status)}`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-serif font-bold text-lg text-foreground mb-1">{doc.title}</h3>
                  <p className="text-sm text-muted-foreground">{doc.description}</p>
                </div>
                <div className="flex-shrink-0">
                  {doc.status === 'verified' && <Check size={24} className="text-success" />}
                  {doc.status === 'uploaded' && <FileText size={24} className="text-info" />}
                  {doc.status === 'pending' && <X size={24} className="text-muted-foreground" />}
                </div>
              </div>

              {doc.fileName && (
                <div className="mb-4 p-2 bg-white/50 rounded border border-current/20 text-xs">
                  <p className="text-foreground font-medium truncate">📄 {doc.fileName}</p>
                </div>
              )}

              <div className="flex gap-2">
                <label className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium cursor-pointer hover:bg-green-700 transition-colors">
                  <Upload size={18} />
                  <span className="hidden sm:inline">
                    {doc.fileName ? 'Replace' : 'Upload'}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(doc.id, e.target.files?.[0] || null)}
                  />
                </label>
                {doc.fileName && (
                  <button className="px-4 py-2 bg-white border border-border text-foreground rounded-lg font-medium hover:bg-card transition-colors">
                    View
                  </button>
                )}
              </div>

              <div className="mt-3 text-xs text-muted-foreground">
                Status: <span className="font-medium text-foreground">{getStatusLabel(doc.status)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Link href="/dashboard" className="btn-outline flex-1">
            Back to Dashboard
          </Link>
          <button className="btn-primary flex-1">Submit Documents</button>
        </div>

        {/* Help Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <h3 className="text-lg font-serif font-bold text-foreground mb-4">Need Help?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="font-medium text-foreground mb-2">Document Format</p>
              <p className="text-muted-foreground">
                Accepted: PDF, JPG, PNG. Maximum: 5MB. Use clear, well-lit scans for best results.
              </p>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="font-medium text-foreground mb-2">Processing Time</p>
              <p className="text-muted-foreground">
                Documents are verified within 24-48 hours. You'll receive notification once verified.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

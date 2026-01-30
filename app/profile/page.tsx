'use client'

import React from "react"

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Breadcrumb } from '@/components/breadcrumb'
import { Edit2, Save, X } from 'lucide-react'

interface TabType {
  id: string
  label: string
}

const tabs: TabType[] = [
  { id: 'personal', label: 'Personal Details' },
  { id: 'documents', label: 'Documents' },
  { id: 'bank', label: 'Bank Details' },
  { id: 'preferences', label: 'Preferences' },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('personal')
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const [profileData, setProfileData] = useState({
    firstName: 'Rajesh',
    lastName: 'Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '9876543210',
    aadhar: '1234 5678 9012',
    pan: 'ABCDE1234F',
    dateOfBirth: '1980-05-15',
    fatherName: 'Shyam Kumar',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfileData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsEditing(false)
    setIsSaving(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Dashboard', href: '/dashboard' }, { label: 'Profile' }]} />

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link href="/dashboard" className="flex items-center gap-2 text-primary hover:text-green-700 font-medium mb-4">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">My Profile</h1>
            <p className="text-muted-foreground">Manage your personal and account information</p>
          </div>

          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="hidden md:flex btn-primary items-center gap-2"
            >
              <Edit2 size={20} />
              Edit Profile
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 md:gap-4 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-card text-foreground hover:bg-muted'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="card-primary">
          {/* Personal Details Tab */}
          {activeTab === 'personal' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Personal Information</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="firstName"
                      value={profileData.firstName}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  ) : (
                    <p className="text-lg text-foreground font-medium">{profileData.firstName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="lastName"
                      value={profileData.lastName}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  ) : (
                    <p className="text-lg text-foreground font-medium">{profileData.lastName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  ) : (
                    <p className="text-lg text-foreground font-medium">{profileData.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  ) : (
                    <p className="text-lg text-foreground font-medium">{profileData.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Aadhar Number</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="aadhar"
                      value={profileData.aadhar}
                      onChange={handleInputChange}
                      className="input-field"
                      disabled
                    />
                  ) : (
                    <p className="text-lg text-foreground font-medium">{profileData.aadhar}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">PAN Number</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="pan"
                      value={profileData.pan}
                      onChange={handleInputChange}
                      className="input-field"
                      disabled
                    />
                  ) : (
                    <p className="text-lg text-foreground font-medium">{profileData.pan}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Date of Birth</label>
                  {isEditing ? (
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={profileData.dateOfBirth}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  ) : (
                    <p className="text-lg text-foreground font-medium">{profileData.dateOfBirth}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Father's Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="fatherName"
                      value={profileData.fatherName}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  ) : (
                    <p className="text-lg text-foreground font-medium">{profileData.fatherName}</p>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-4 pt-4">
                  <button onClick={handleSave} disabled={isSaving} className="btn-primary flex items-center gap-2">
                    <Save size={20} />
                    {isSaving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button onClick={() => setIsEditing(false)} className="btn-outline flex items-center gap-2">
                    <X size={20} />
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Uploaded Documents</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Aadhar', 'PAN', 'Land Certificate', 'Soil Test Report'].map((doc) => (
                  <div key={doc} className="bg-background border-2 border-dashed border-border rounded-lg p-4 text-center">
                    <p className="font-medium text-foreground mb-2">{doc}</p>
                    <p className="text-sm text-muted-foreground">Not uploaded</p>
                  </div>
                ))}
              </div>
              <Link href="/documents" className="btn-primary">
                Upload Documents
              </Link>
            </div>
          )}

          {/* Bank Details Tab */}
          {activeTab === 'bank' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Bank Account Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Bank Name</label>
                  <p className="text-lg text-foreground font-medium">State Bank of India</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Account Type</label>
                  <p className="text-lg text-foreground font-medium">Savings</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Account Number</label>
                  <p className="text-lg text-foreground font-medium">XXXX XXXX XXXX 1234</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">IFSC Code</label>
                  <p className="text-lg text-foreground font-medium">SBIN0001234</p>
                </div>
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Preferences</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border accent-primary" />
                  <span className="text-foreground">Receive loan offers and updates via email</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border accent-primary" />
                  <span className="text-foreground">Receive notifications via SMS</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="checkbox" className="w-5 h-5 rounded border-border accent-primary" />
                  <span className="text-foreground">Marketing communications</span>
                </label>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

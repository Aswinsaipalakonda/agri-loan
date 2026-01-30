'use client'

import React from "react"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Breadcrumb } from '@/components/breadcrumb'
import { Stepper } from '@/components/stepper'
import { Loader, Save, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'

const steps = [
  'Personal & KYC',
  'Address',
  'Land & Ownership',
  'Crop Details',
  'Soil Quality',
  'Environmental',
  'Financial',
  'Loan Details',
  'Govt Schemes',
  'Review',
]

interface FormData {
  // Step 1
  firstName: string
  lastName: string
  aadharNo: string
  panNo: string
  fatherName: string

  // Step 2
  address: string
  city: string
  state: string
  pincode: string

  // Step 3
  landArea: string
  landOwnership: string
  soilType: string

  // Step 4
  primaryCrop: string
  secondaryCrop: string
  irrigationType: string

  // Step 5
  soilQuality: string
  phLevel: string

  // Step 6
  rainfall: string
  temperature: string
  naturalDisasters: string

  // Step 7
  annualIncome: string
  existingDebts: string
  bankName: string

  // Step 8
  loanAmount: string
  loanPeriod: string
  purpose: string

  // Step 9
  pmKisan: boolean
  pradhanMantriKrishi: boolean
  other: string

  // Step 10 (review)
  termsAccepted: boolean
}

export default function LoanApplicationPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [isSaving, setIsSaving] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    aadharNo: '',
    panNo: '',
    fatherName: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    landArea: '',
    landOwnership: '',
    soilType: '',
    primaryCrop: '',
    secondaryCrop: '',
    irrigationType: '',
    soilQuality: '',
    phLevel: '',
    rainfall: '',
    temperature: '',
    naturalDisasters: '',
    annualIncome: '',
    existingDebts: '',
    bankName: '',
    loanAmount: '',
    loanPeriod: '',
    purpose: '',
    pmKisan: false,
    pradhanMantriKrishi: false,
    other: '',
    termsAccepted: false,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    localStorage.setItem('loanDraft', JSON.stringify({ step: currentStep, formData }))
    setIsSaving(false)
  }

  const handleNext = () => {
    handleSaveDraft()
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubmit = async () => {
    if (!formData.termsAccepted || !user) return

    setIsSubmitting(true)

    try {
      // Generate application ID
      const applicationId = `APP-${Date.now()}`

      // Save to Firestore
      await addDoc(collection(db, 'loan_applications'), {
        applicationId,
        farmerId: user.uid,
        farmerEmail: user.email,
        ...formData,
        status: 'pending',
        aiScore: null,
        aiEligibleAmount: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })

      // Clear draft
      localStorage.removeItem('loanDraft')

      // Redirect to processing
      router.push('/loan/processing')
    } catch (error) {
      console.error('Error submitting application:', error)
      alert('Failed to submit application. Please try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Apply for Loan' }]} />

        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-medium mb-6 text-sm">
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-3 tracking-tight">
                Loan Application
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Complete the following steps to submit your application for AI-powered approval.
              </p>
            </div>
            <div className="hidden md:block">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                Fast Track Process ⚡
              </span>
            </div>
          </div>
        </div>

        {/* Stepper */}
        <div className="mb-10 sticky top-4 z-10 bg-background/80 backdrop-blur-md py-4 -mx-4 px-4 md:static md:bg-transparent md:p-0">
          <Stepper steps={steps} currentStep={currentStep} />
        </div>

        {/* Form Card */}
        <div className="card-primary mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>

          {/* Step 1: Personal & KYC */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Personal & KYC Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Rajesh"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Kumar"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Aadhar Number *</label>
                  <input
                    type="text"
                    name="aadharNo"
                    value={formData.aadharNo}
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 12)
                      setFormData((prev) => ({ ...prev, aadharNo: val }))
                    }}
                    className="input-field"
                    placeholder="XXXX XXXX XXXX"
                    maxLength={12}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">PAN Number *</label>
                  <input
                    type="text"
                    name="panNo"
                    value={formData.panNo}
                    onChange={(e) => setFormData((prev) => ({ ...prev, panNo: e.target.value.toUpperCase().slice(0, 10) }))}
                    className="input-field"
                    placeholder="ABCDE1234F"
                    maxLength={10}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Father's Name *</label>
                <input
                  type="text"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Father's Full Name"
                />
              </div>
            </div>
          )}

          {/* Step 2: Address */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Address & Location</h2>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="input-field"
                  rows={3}
                  placeholder="House no., street, village"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">City/Village *</label>
                  <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">State *</label>
                  <select name="state" value={formData.state} onChange={handleInputChange} className="input-field">
                    <option value="">Select State</option>
                    <option value="andhra-pradesh">Andhra Pradesh</option>
                    <option value="arunachal-pradesh">Arunachal Pradesh</option>
                    <option value="assam">Assam</option>
                    <option value="bihar">Bihar</option>
                    <option value="chhattisgarh">Chhattisgarh</option>
                    <option value="goa">Goa</option>
                    <option value="gujarat">Gujarat</option>
                    <option value="haryana">Haryana</option>
                    <option value="himachal-pradesh">Himachal Pradesh</option>
                    <option value="jharkhand">Jharkhand</option>
                    <option value="karnataka">Karnataka</option>
                    <option value="kerala">Kerala</option>
                    <option value="madhya-pradesh">Madhya Pradesh</option>
                    <option value="maharashtra">Maharashtra</option>
                    <option value="manipur">Manipur</option>
                    <option value="meghalaya">Meghalaya</option>
                    <option value="mizoram">Mizoram</option>
                    <option value="nagaland">Nagaland</option>
                    <option value="odisha">Odisha</option>
                    <option value="punjab">Punjab</option>
                    <option value="rajasthan">Rajasthan</option>
                    <option value="sikkim">Sikkim</option>
                    <option value="tamil-nadu">Tamil Nadu</option>
                    <option value="telangana">Telangana</option>
                    <option value="tripura">Tripura</option>
                    <option value="uttar-pradesh">Uttar Pradesh</option>
                    <option value="uttarakhand">Uttarakhand</option>
                    <option value="west-bengal">West Bengal</option>
                    <optgroup label="Union Territories">
                      <option value="andaman-nicobar">Andaman and Nicobar Islands</option>
                      <option value="chandigarh">Chandigarh</option>
                      <option value="dadra-nagar-haveli-daman-diu">Dadra and Nagar Haveli and Daman and Diu</option>
                      <option value="delhi">Delhi</option>
                      <option value="jammu-kashmir">Jammu and Kashmir</option>
                      <option value="ladakh">Ladakh</option>
                      <option value="lakshadweep">Lakshadweep</option>
                      <option value="puducherry">Puducherry</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">PIN Code *</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={(e) => setFormData((prev) => ({ ...prev, pincode: e.target.value.slice(0, 6) }))}
                  className="input-field"
                  placeholder="410401"
                  maxLength={6}
                />
              </div>
            </div>
          )}

          {/* Step 3: Land & Ownership */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Land & Ownership</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Land Area (in acres) *</label>
                  <input
                    type="number"
                    name="landArea"
                    value={formData.landArea}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="5.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Land Ownership Type *</label>
                  <select name="landOwnership" value={formData.landOwnership} onChange={handleInputChange} className="input-field">
                    <option value="">Select Type</option>
                    <option value="owned">Owned</option>
                    <option value="leased">Leased</option>
                    <option value="mortgaged">Mortgaged</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Soil Type *</label>
                <select name="soilType" value={formData.soilType} onChange={handleInputChange} className="input-field">
                  <option value="">Select Soil Type</option>
                  <option value="clayey">Clayey</option>
                  <option value="sandy">Sandy</option>
                  <option value="loamy">Loamy</option>
                  <option value="mixed">Mixed</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 4: Crop Details */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Crop & Agricultural Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Primary Crop *</label>
                  <select name="primaryCrop" value={formData.primaryCrop} onChange={handleInputChange} className="input-field">
                    <option value="">Select Crop</option>
                    <option value="rice">Rice</option>
                    <option value="wheat">Wheat</option>
                    <option value="cotton">Cotton</option>
                    <option value="sugarcane">Sugarcane</option>
                    <option value="vegetables">Vegetables</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Secondary Crop</label>
                  <select name="secondaryCrop" value={formData.secondaryCrop} onChange={handleInputChange} className="input-field">
                    <option value="">Select Crop</option>
                    <option value="pulse">Pulse</option>
                    <option value="oilseed">Oilseed</option>
                    <option value="spices">Spices</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Irrigation Type *</label>
                <select name="irrigationType" value={formData.irrigationType} onChange={handleInputChange} className="input-field">
                  <option value="">Select Type</option>
                  <option value="well">Well</option>
                  <option value="canal">Canal</option>
                  <option value="tube-well">Tube Well</option>
                  <option value="drip">Drip Irrigation</option>
                  <option value="rain-fed">Rain-fed</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 5: Soil Quality */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Soil Quality (AI Estimated)</h2>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> These values are estimated by our AI. You can override them based on your soil testing report.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Soil Quality Rating</label>
                  <select name="soilQuality" value={formData.soilQuality} onChange={handleInputChange} className="input-field">
                    <option value="">Select Rating</option>
                    <option value="excellent">Excellent (AI: Estimated)</option>
                    <option value="good">Good (AI: Estimated)</option>
                    <option value="average">Average (AI: Estimated)</option>
                    <option value="poor">Poor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">pH Level</label>
                  <input
                    type="number"
                    name="phLevel"
                    value={formData.phLevel}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="6.5 - 7.5"
                    step="0.1"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Environmental & Climate */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Environmental & Climate Risk</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Annual Rainfall (mm) *</label>
                  <input
                    type="number"
                    name="rainfall"
                    value={formData.rainfall}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Average Temperature (°C) *</label>
                  <input
                    type="number"
                    name="temperature"
                    value={formData.temperature}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="25"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Natural Disaster History *</label>
                <select name="naturalDisasters" value={formData.naturalDisasters} onChange={handleInputChange} className="input-field">
                  <option value="">Select</option>
                  <option value="none">None</option>
                  <option value="flood">Flood</option>
                  <option value="drought">Drought</option>
                  <option value="hail">Hailstorm</option>
                  <option value="multiple">Multiple</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 7: Financial & Banking */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Financial & Banking Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Annual Income (₹) *</label>
                  <input
                    type="number"
                    name="annualIncome"
                    value={formData.annualIncome}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="500000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Existing Debts (₹) *</label>
                  <input
                    type="number"
                    name="existingDebts"
                    value={formData.existingDebts}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="100000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Primary Bank *</label>
                <input
                  type="text"
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g., State Bank of India"
                />
              </div>
            </div>
          )}

          {/* Step 8: Loan Requirements */}
          {currentStep === 7 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Loan Requirements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Loan Amount Required (₹) *</label>
                  <input
                    type="number"
                    name="loanAmount"
                    value={formData.loanAmount}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="500000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Loan Period (months) *</label>
                  <select name="loanPeriod" value={formData.loanPeriod} onChange={handleInputChange} className="input-field">
                    <option value="">Select Period</option>
                    <option value="12">12 months</option>
                    <option value="18">18 months</option>
                    <option value="24">24 months</option>
                    <option value="36">36 months</option>
                    <option value="48">48 months</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Purpose of Loan *</label>
                <select name="purpose" value={formData.purpose} onChange={handleInputChange} className="input-field">
                  <option value="">Select Purpose</option>
                  <option value="equipment">Farm Equipment</option>
                  <option value="seeds">Seeds & Fertilizers</option>
                  <option value="irrigation">Irrigation Setup</option>
                  <option value="consolidation">Debt Consolidation</option>
                  <option value="working-capital">Working Capital</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 9: Government Schemes */}
          {currentStep === 8 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Government Schemes</h2>
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="pmKisan"
                    checked={formData.pmKisan}
                    onChange={handleInputChange}
                    className="w-5 h-5 mt-1 rounded border-border accent-primary"
                  />
                  <div>
                    <p className="font-medium text-foreground">PM KISAN Samman Nidhi</p>
                    <p className="text-sm text-muted-foreground">₹6000 per year direct benefit</p>
                  </div>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="pradhanMantriKrishi"
                    checked={formData.pradhanMantriKrishi}
                    onChange={handleInputChange}
                    className="w-5 h-5 mt-1 rounded border-border accent-primary"
                  />
                  <div>
                    <p className="font-medium text-foreground">Pradhan Mantri Krishi Sinchayee Yojana</p>
                    <p className="text-sm text-muted-foreground">For irrigation infrastructure</p>
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Other Schemes (if any)</label>
                <textarea
                  name="other"
                  value={formData.other}
                  onChange={handleInputChange}
                  className="input-field"
                  rows={3}
                  placeholder="Any other government schemes you're enrolled in"
                />
              </div>
            </div>
          )}

          {/* Step 10: Review & Submit */}
          {currentStep === 9 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-foreground">Review & Submit</h2>

              <div className="bg-green-50 border border-success rounded-lg p-4">
                <p className="text-sm text-green-800">
                  <strong>You're almost there!</strong> Review your information and submit to start the AI analysis.
                </p>
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto bg-card rounded-lg p-4">
                <div className="text-sm">
                  <p className="font-medium text-foreground mb-1">
                    {formData.firstName} {formData.lastName}
                  </p>
                  <p className="text-muted-foreground text-xs mb-3">Aadhar: {formData.aadharNo} | PAN: {formData.panNo}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="text-foreground">{formData.city}, {formData.state}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Land Area</p>
                    <p className="text-foreground">{formData.landArea} acres</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Primary Crop</p>
                    <p className="text-foreground">{formData.primaryCrop || 'Not specified'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Annual Income</p>
                    <p className="text-foreground">₹{formData.annualIncome}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Loan Amount</p>
                    <p className="text-foreground">₹{formData.loanAmount}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Loan Period</p>
                    <p className="text-foreground">{formData.loanPeriod} months</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="termsAccepted"
                    checked={formData.termsAccepted}
                    onChange={handleInputChange}
                    className="w-5 h-5 mt-1 rounded border-border accent-primary"
                  />
                  <p className="text-sm text-foreground">
                    I declare that the information provided is true and accurate. I understand that any false information may lead to
                    rejection of my application.
                  </p>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between pt-6 border-t border-border/50">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`btn-outline disabled:opacity-30 disabled:cursor-not-allowed order-2 sm:order-1 flex items-center gap-2 px-6 ${currentStep === 0 ? 'invisible' : ''}`}
          >
            <ArrowLeft size={18} />
            Previous
          </button>

          <div className="flex gap-3 order-1 sm:order-2 w-full sm:w-auto">
            <button
              onClick={handleSaveDraft}
              disabled={isSaving}
              className="hidden sm:flex items-center gap-2 px-4 py-3 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors disabled:opacity-50 font-medium text-sm"
            >
              {isSaving ? (
                <Loader size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}
              Save Draft
            </button>

            {currentStep === steps.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={!formData.termsAccepted || isSubmitting}
                className="btn-primary flex-1 sm:flex-none flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 min-w-[180px]"
              >
                {isSubmitting ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <CheckCircle size={20} />
                    Submit Application
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="btn-primary flex-1 sm:flex-none flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 min-w-[140px]"
              >
                Next Step
                <ArrowRight size={20} />
              </button>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

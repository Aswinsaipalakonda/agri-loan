'use client'

import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Breadcrumb } from '@/components/breadcrumb'
import { Download, MapPin, Percent, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react'

const banks = [
  {
    name: 'State Bank of India',
    interestRate: '7.2%',
    distance: '2.5 km',
    loanAmount: '₹5,00,000',
    tenure: '24 months',
  },
  {
    name: 'HDFC Bank',
    interestRate: '7.5%',
    distance: '3.2 km',
    loanAmount: '₹4,50,000',
    tenure: '24 months',
  },
  {
    name: 'Cooperative Bank',
    interestRate: '6.8%',
    distance: '1.8 km',
    loanAmount: '₹5,00,000',
    tenure: '36 months',
  },
]

const scoreBreakdown = [
  { label: 'Financial', score: 78, color: 'bg-blue-500' },
  { label: 'Agricultural', score: 85, color: 'bg-green-500' },
  { label: 'Environmental', score: 72, color: 'bg-amber-500' },
  { label: 'Repayment Capacity', score: 80, color: 'bg-purple-500' },
]

export default function ResultPage() {
  const applicationId = 'APP-' + Date.now().toString().slice(-6)
  const eligibilityStatus = 'Eligible'
  const requestedAmount = 5000000
  const recommendedAmount = 4800000
  const aiConfidence = 87

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Loan Result' }]} />

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Your Loan Assessment Result</h1>
          <p className="text-muted-foreground">Application ID: <span className="font-mono font-bold">{applicationId}</span></p>
        </div>

        {/* Main Result Card */}
        <div className="card-primary mb-8 border-2 border-green-200 bg-gradient-to-br from-green-50 to-background">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle size={28} className="text-success" />
                <h2 className="text-3xl font-serif font-bold text-foreground">Eligibility Status</h2>
              </div>
              <p className="text-5xl font-serif font-bold text-success mb-2">{eligibilityStatus}</p>
              <p className="text-lg text-muted-foreground">Congratulations! You qualify for an agricultural loan.</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-primary bg-primary/5">
                <div className="text-center">
                  <div className="text-4xl font-serif font-bold text-primary mb-1">{aiConfidence}%</div>
                  <p className="text-xs text-muted-foreground font-medium">AI Confidence</p>
                </div>
              </div>
            </div>
          </div>

          {/* Loan Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-border">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Amount Requested</p>
              <p className="text-3xl font-serif font-bold text-foreground">₹{(requestedAmount / 100000).toFixed(1)}L</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Recommended Amount</p>
              <p className="text-3xl font-serif font-bold text-primary">₹{(recommendedAmount / 100000).toFixed(1)}L</p>
            </div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="card-primary mb-8">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Assessment Score Breakdown</h3>

          <div className="space-y-6">
            {scoreBreakdown.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-foreground">{item.label}</p>
                  <span className="font-mono font-bold text-foreground">{item.score}/100</span>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${item.color}`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <AlertCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-blue-800">
                <strong>Next Steps:</strong> Your application has been sent to our partner banks. You'll receive loan offers within 24-48 hours
                via email and SMS.
              </p>
            </div>
          </div>
        </div>

        {/* Nearby Banks */}
        <div className="card-primary mb-8">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Available Banks Near You</h3>

          <div className="space-y-4">
            {banks.map((bank, index) => (
              <div key={index} className="bg-background border border-border rounded-lg p-4 md:p-6 hover:border-primary transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="font-serif font-bold text-lg text-foreground mb-3">{bank.name}</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground mb-1">Interest Rate</p>
                        <p className="font-semibold text-foreground flex items-center gap-1">
                          <Percent size={16} />
                          {bank.interestRate}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Location</p>
                        <p className="font-semibold text-foreground flex items-center gap-1">
                          <MapPin size={16} />
                          {bank.distance}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Max Amount</p>
                        <p className="font-semibold text-foreground">{bank.loanAmount}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Tenure</p>
                        <p className="font-semibold text-foreground">{bank.tenure}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-primary">Apply Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="btn-secondary flex items-center justify-center gap-2">
            <Download size={20} />
            Download PDF Report
          </button>
          <Link href="/dashboard" className="btn-primary flex items-center justify-center gap-2">
            <TrendingUp size={20} />
            Go to Dashboard
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="bg-card p-4 rounded-lg border border-border">
              <h4 className="font-medium text-foreground mb-2">What happens next?</h4>
              <ul className="space-y-1 text-muted-foreground text-xs">
                <li>• Banks review your profile</li>
                <li>• You'll receive personalized offers</li>
                <li>• Choose the best option for you</li>
                <li>• Quick disbursement within 24-72 hours</li>
              </ul>
            </div>

            <div className="bg-card p-4 rounded-lg border border-border">
              <h4 className="font-medium text-foreground mb-2">Important Notes</h4>
              <ul className="space-y-1 text-muted-foreground text-xs">
                <li>• Loan approval subject to bank verification</li>
                <li>• Interest rates vary by bank and tenure</li>
                <li>• Collateral requirements may apply</li>
                <li>• Processing fees as per RBI guidelines</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

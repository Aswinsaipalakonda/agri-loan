'use client'

import React from "react"
import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useScrollToTop } from '@/hooks/use-scroll-to-top'
import { MessageSquare, Phone, Mail, Clock, MessageCircle, ChevronDown } from 'lucide-react'

export default function SupportPage() {
  useScrollToTop()

  const faqs = [
    {
      question: 'How long does the loan approval process take?',
      answer:
        'Our AI processes your application within 48-72 hours. Banks then review your profile and may take additional 24-48 hours for final approval and disbursement.',
    },
    {
      question: 'What documents do I need to submit?',
      answer:
        'You need to submit: Aadhar card, PAN card, land ownership documents, recent soil test report, and bank statements. Optional: crop insurance documents.',
    },
    {
      question: 'Is my personal information safe?',
      answer:
        'Yes, we use bank-grade encryption to protect your data. All information is encrypted and stored securely. We never share your details without consent.',
    },
    {
      question: 'Can I apply for multiple loans?',
      answer:
        'Yes, you can apply for multiple loans, but they will be processed separately. Each application will be assessed based on your financial and agricultural profile.',
    },
    {
      question: 'What if my application is rejected?',
      answer:
        'If rejected, we provide detailed feedback on why. You can reapply after 3 months with improved documentation or updated agricultural details.',
    },
    {
      question: 'How will I know the loan decision?',
      answer: 'You will receive notification via email and SMS. You can also check your dashboard anytime for real-time updates on your application status.',
    },
    {
      question: 'Are there any hidden charges?',
      answer:
        'No, we are fully transparent. All processing fees, interest rates, and charges are clearly mentioned upfront. Follow RBI guidelines for agricultural loans.',
    },
    {
      question: 'Can I withdraw my application?',
      answer:
        'Yes, you can withdraw your application anytime before approval. Simply go to your dashboard and click "Withdraw Application".',
    },
  ]

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock form submission
    alert('Thank you for your message. We will contact you within 24 hours.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-white py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">We're Here to Help</h1>
            <p className="text-lg text-green-100">
              Got questions about your loan application? Find answers and get support below.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          {/* Quick Support Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="card-primary flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Phone size={32} className="text-primary" />
              </div>
              <h3 className="font-serif font-bold text-lg text-foreground mb-2">Call Us</h3>
              <p className="text-muted-foreground text-sm mb-4">Mon-Sat, 9 AM - 6 PM IST</p>
              <a href="tel:1800-1234-567" className="text-primary hover:text-green-700 font-bold">
                1800-1234-567
              </a>
            </div>

            <div className="card-primary flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Mail size={32} className="text-primary" />
              </div>
              <h3 className="font-serif font-bold text-lg text-foreground mb-2">Email Us</h3>
              <p className="text-muted-foreground text-sm mb-4">Response within 24 hours</p>
              <a href="mailto:support@agriloan.in" className="text-primary hover:text-green-700 font-bold">
                support@agriloan.in
              </a>
            </div>

            <div className="card-primary flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <MessageCircle size={32} className="text-primary" />
              </div>
              <h3 className="font-serif font-bold text-lg text-foreground mb-2">WhatsApp</h3>
              <p className="text-muted-foreground text-sm mb-4">Instant support available</p>
              <a href="https://wa.me/919876543210" className="text-primary hover:text-green-700 font-bold">
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Frequently Asked Questions</h2>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div key={index} className="card-primary p-0 overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 flex items-center justify-between hover:bg-muted transition-colors"
                  >
                    <p className="font-serif font-bold text-lg text-foreground text-left">{faq.question}</p>
                    <ChevronDown
                      size={24}
                      className={`text-primary flex-shrink-0 transition-transform ${
                        expandedFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {expandedFaq === index && (
                    <div className="px-6 pb-6 pt-0 border-t border-border">
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-primary mb-16">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Still Need Help?</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="How can we help?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Tell us more details..."
                  rows={5}
                  required
                />
              </div>

              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <MessageSquare size={20} />
                Send Message
              </button>
            </form>
          </div>

          {/* Business Hours */}
          <div className="bg-card rounded-lg p-6 border border-border text-center">
            <div className="flex justify-center mb-3">
              <Clock size={32} className="text-primary" />
            </div>
            <h3 className="font-serif font-bold text-lg text-foreground mb-2">Business Hours</h3>
            <div className="text-muted-foreground space-y-1">
              <p>Monday - Saturday: 9:00 AM - 6:00 PM IST</p>
              <p>Sunday: 10:00 AM - 4:00 PM IST</p>
              <p>Holidays: Limited support available</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

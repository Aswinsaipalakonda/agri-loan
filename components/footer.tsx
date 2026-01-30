import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">AgriLoan</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Making agricultural loans accessible and affordable for farmers nationwide with AI-powered approval in 48-72 hours.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/loan/apply" className="text-gray-300 hover:text-white transition-colors">
                  Apply for Loan
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-gray-300 hover:text-white transition-colors">
                  Support
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-300 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/support" className="text-gray-300 hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/bank/login" className="text-gray-300 hover:text-white transition-colors">
                  Bank Portal
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 text-gray-300">
                <Phone size={18} className="flex-shrink-0 mt-0.5" />
                <span>+91 1234 567 890</span>
              </li>
              <li className="flex gap-2 text-gray-300">
                <Mail size={18} className="flex-shrink-0 mt-0.5" />
                <span>support@agriloan.in</span>
              </li>
              <li className="flex gap-2 text-gray-300">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <p className="text-sm text-gray-300">
              &copy; {currentYear} Smart Agri-Loan Approval System. All rights reserved.
            </p>
            <p className="text-sm text-gray-300 md:text-right">
              Built with dedication for Indian farmers
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

# 🌾 Smart Agri-Loan Approval System

> AI-powered loan approval platform for farmers with Firebase integration

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![Firebase](https://img.shields.io/badge/Firebase-Latest-orange?style=for-the-badge&logo=firebase)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8?style=for-the-badge&logo=tailwind-css)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Firebase Setup](#-firebase-setup)
- [Demo Login](#-demo-login)
- [Project Structure](#-project-structure)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [User Roles](#-user-roles)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🚀 Core Features
- ✅ **Email/Password Authentication** - Secure Firebase Auth
- ✅ **Multi-Step Loan Application** - 10-step comprehensive form
- ✅ **Real-time Dashboard** - View all applications
- ✅ **Application Tracking** - Track loan status
- ✅ **AI Scoring System** - Automated eligibility assessment
- ✅ **Multi-language Support** - English, Hindi, Marathi, Tamil, Telugu
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Demo Login** - Pre-configured test accounts

### 📊 Application Features
- Personal & KYC Details
- Address Information
- Land & Ownership Details
- Crop Information
- Soil Quality Assessment
- Environmental Factors
- Financial Information
- Loan Requirements
- Government Schemes Integration
- Document Upload Support

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 16.0 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animations:** Framer Motion

### Backend & Database
- **Authentication:** Firebase Auth
- **Database:** Cloud Firestore
- **Storage:** Firebase Storage
- **Hosting:** Vercel (recommended)

### Development Tools
- **Package Manager:** npm
- **Linting:** ESLint
- **Formatting:** Prettier (optional)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Firebase account
- Git installed

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd smart-agri-loan

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your Firebase credentials

# 4. Run development server
npm run dev

# 5. Open browser
# Visit http://localhost:3000
```

---

## 🔥 Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name: `agri-loan` (or your choice)
4. Disable Google Analytics (optional)
5. Click **"Create project"**

### Step 2: Enable Authentication

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **"Get started"**
3. Enable **Email/Password** sign-in method
4. Click **"Save"**

### Step 3: Create Firestore Database

1. Go to **Build** → **Firestore Database**
2. Click **"Create database"**
3. Select **"Start in test mode"** (for development)
4. Choose location (closest to your users)
5. Click **"Enable"**

### Step 4: Enable Storage

1. Go to **Build** → **Storage**
2. Click **"Get started"**
3. Start in **test mode**
4. Click **"Done"**

### Step 5: Get Firebase Config

1. Go to **Project Settings** (⚙️ icon)
2. Scroll to **"Your apps"**
3. Click **Web** icon (`</>`)
4. Register app name: `Smart Agri Loan`
5. Copy the `firebaseConfig` object

### Step 6: Update Environment Variables

Create/edit `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Step 7: Firestore Collections

The app will automatically create these collections:

- **`farmers`** - User profiles
- **`loan_applications`** - All loan applications
- **`bank_officers`** - Bank officer accounts (future)

---

## 🎭 Demo Login

### Quick Demo Access

Visit: **`http://localhost:3000/auth/demo`**

### Demo Accounts

| Name | Email | Password | Purpose |
|------|-------|----------|---------|
| **Rajesh Kumar** | demo@farmer.com | demo123 | Main demo account |
| **Priya Sharma** | priya@farmer.com | demo123 | Sample user |
| **New User** | new@farmer.com | demo123 | Empty state demo |

### Auto-Creation

- Demo accounts are **created automatically** on first click
- No manual setup required
- Perfect for testing and showcasing

---

## 📁 Project Structure

```
smart-agri-loan/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication pages
│   │   ├── login/               # Login page
│   │   ├── register/            # Registration page
│   │   └── demo/                # Demo login page
│   ├── dashboard/               # User dashboard
│   ├── loan/                    # Loan-related pages
│   │   ├── apply/              # Loan application form
│   │   ├── processing/         # Processing animation
│   │   ├── result/             # Application result
│   │   └── track/[id]/         # Track application
│   ├── support/                 # Support page
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   └── globals.css             # Global styles
├── components/                  # Reusable components
│   ├── navbar.tsx              # Navigation bar
│   ├── footer.tsx              # Footer
│   ├── breadcrumb.tsx          # Breadcrumb navigation
│   ├── stepper.tsx             # Multi-step form stepper
│   └── route-guard.tsx         # Protected route wrapper
├── lib/                         # Utility functions
│   ├── firebase.ts             # Firebase configuration
│   ├── auth-context.tsx        # Auth context provider
│   ├── language-context.tsx    # Language context
│   └── translations.ts         # Multi-language support
├── hooks/                       # Custom React hooks
│   └── use-firestore.ts        # Firestore data hooks
├── public/                      # Static assets
├── styles/                      # Additional styles
├── .env.local                  # Environment variables
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
└── README.md                   # This file
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

⚠️ **Never commit `.env.local` to version control!**

---

## 📜 Available Scripts

```bash
# Development
npm run dev          # Start development server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

---

## 👥 User Roles

### 🌾 Farmer
- Create account
- Apply for loans
- Track applications
- View dashboard
- Upload documents

### 🏦 Bank Officer (Future)
- Review applications
- Approve/reject loans
- View AI scores
- Manage applications

---

## 🎨 Design System

### Colors
- **Primary:** Green (#16a34a) - Agriculture theme
- **Background:** White (#ffffff)
- **Foreground:** Dark gray (#1f2937)
- **Muted:** Light gray (#6b7280)
- **Border:** Gray (#e5e7eb)

### Typography
- **Headings:** Serif font (Georgia)
- **Body:** Sans-serif (Inter)
- **Monospace:** Mono (for IDs, codes)

### Components
- Cards with subtle shadows
- Rounded corners (8px)
- Smooth transitions
- Hover effects
- Loading states

---

## 📸 Screenshots

### Landing Page
![Landing Page](docs/screenshots/landing.png)

### Login Page
![Login](docs/screenshots/login.png)

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Loan Application
![Application Form](docs/screenshots/application.png)

### Demo Login
![Demo Login](docs/screenshots/demo-login.png)

---

## 🌐 Multi-Language Support

Supported languages:
- 🇬🇧 English
- 🇮🇳 Hindi (हिंदी)
- 🇮🇳 Marathi (मराठी)
- 🇮🇳 Tamil (தமிழ்)
- 🇮🇳 Telugu (తెలుగు)

Language switcher available in the navbar.

---

## 🔒 Security Features

- ✅ Firebase Authentication
- ✅ Protected routes
- ✅ Secure environment variables
- ✅ HTTPS only (production)
- ✅ Input validation
- ✅ XSS protection
- ✅ CSRF protection (Next.js built-in)

---

## 🚀 Deployment

### Deploy to Vercel

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy
vercel

# 4. Add environment variables in Vercel dashboard
# Settings → Environment Variables
```

### Environment Variables on Vercel
Add all Firebase config variables from `.env.local` to Vercel:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

---

## 📊 Database Schema

### Farmers Collection
```typescript
{
  uid: string
  email: string
  name: string
  role: 'farmer'
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

### Loan Applications Collection
```typescript
{
  applicationId: string
  farmerId: string
  farmerEmail: string
  
  // Personal Details
  firstName: string
  lastName: string
  aadharNo: string
  panNo: string
  fatherName: string
  
  // Address
  address: string
  city: string
  state: string
  pincode: string
  
  // Land Details
  landArea: string
  landOwnership: string
  soilType: string
  
  // Crop Details
  primaryCrop: string
  secondaryCrop: string
  irrigationType: string
  
  // Financial
  annualIncome: string
  existingDebts: string
  bankName: string
  
  // Loan Details
  loanAmount: string
  loanPeriod: string
  purpose: string
  
  // Status
  status: 'pending' | 'approved' | 'rejected'
  aiScore: number | null
  aiEligibleAmount: number | null
  
  // Timestamps
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

---

## 🐛 Troubleshooting

### Firebase Errors

**Error: "auth/invalid-api-key"**
- Check `.env.local` file exists
- Verify Firebase credentials are correct
- Restart development server

**Error: "The query requires an index"**
- This is fixed in the latest version
- Queries now sort in memory instead of Firestore

**Error: "Permission denied"**
- Check Firestore rules
- Ensure you're authenticated
- Verify test mode is enabled (development)

### Build Errors

**Module not found**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

**TypeScript errors**
```bash
# Check types
npm run type-check
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- Firebase for backend infrastructure
- Next.js team for the amazing framework
- Lucide for beautiful icons
- Tailwind CSS for styling utilities
- All contributors and testers

---

## 📞 Support

For support, email support@example.com or join our Slack channel.

---

## 🗺️ Roadmap

- [ ] AI-powered credit scoring
- [ ] Document OCR integration
- [ ] SMS notifications
- [ ] Bank officer portal
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Integration with government databases
- [ ] Automated loan disbursement

---

## ⭐ Star History

If you find this project useful, please consider giving it a star!

---

<div align="center">

**Made with ❤️ for Indian Farmers**

[Report Bug](https://github.com/yourusername/smart-agri-loan/issues) · [Request Feature](https://github.com/yourusername/smart-agri-loan/issues)

</div>

# 🌾 SMART AGRI-LOAN APPROVAL SYSTEM
## COMPLETE PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Version:** 2.0 Final  
**Date:** January 29, 2026  
**Tech Stack:** React (Vite) + Node.js + Express + MySQL + Email OTP  
**Deployment:** 100% Free Tier Services

---

## 📑 EXECUTIVE SUMMARY

### Project Overview
A web-based agricultural loan application system that reduces farmer loan processing time from 7-15 days to 48-72 hours through AI-powered eligibility assessment, eliminating physical bank visits.

### Target Users
- **Primary:** Indian Farmers (rural & semi-urban)
- **Secondary:** Bank Loan Officers  
- **Tertiary:** System Administrators

### Core Features
✅ Multi-language support (6 Indian languages)  
✅ Email OTP authentication (100% free via Nodemailer)  
✅ Comprehensive 9-step loan application  
✅ AI-based eligibility scoring  
✅ GPS-based bank matching  
✅ Real-time tracking  
✅ PDF report generation & email delivery  
✅ Clean, minimalistic, farmer-friendly UI

---

## 🎨 DESIGN SYSTEM & THEME

### Color Palette (Agricultural Theme)

**Primary Colors:**
```css
--primary-500: #22c55e  /* Main green - growth */
--primary-600: #16a34a  /* Hover state */
--primary-700: #15803d  /* Active state */
```

**Secondary Colors:**
```css
--secondary-500: #f59e0b  /* Harvest gold - CTAs */
--secondary-600: #d97706  /* Hover state */
```

**Neutral Colors:**
```css
--gray-50:  #f9fafb   /* Backgrounds */
--gray-100: #f3f4f6   /* Cards */
--gray-800: #1f2937   /* Primary text */
--gray-900: #111827   /* Headings */
```

**Status Colors:**
```css
--success: #10b981   /* Approved */
--warning: #f59e0b   /* Pending */
--error:   #ef4444   /* Rejected */
--info:    #3b82f6   /* Information */
```

### Typography
```css
Font Family:
- Headings: 'Poppins', sans-serif (600/700 weight)
- Body: 'Inter', sans-serif (400/500/600 weight)
- Numbers: 'Roboto Mono', monospace

Font Sizes (Mobile-first):
- Body: 16px (1rem)
- Small: 14px (0.875rem)
- H3: 24px (1.5rem)
- H2: 30px (1.875rem)
- H1: 36px (2.25rem)
```

### Design Principles
✅ **Mobile-first:** 70%+ users on mobile  
✅ **Large touch targets:** Minimum 48x48px  
✅ **High contrast:** WCAG AA compliant  
✅ **Minimal formatting:** Clean, uncluttered  
✅ **Visual hierarchy:** Clear primary actions

---

## 💻 COMPLETE TECH STACK

### Frontend
```javascript
{
  "framework": "React 18.2+",
  "buildTool": "Vite 5.0+",
  "styling": "Tailwind CSS 3.4+",
  "routing": "React Router DOM v6",
  "state": "Context API + useReducer",
  "http": "Axios",
  "forms": "React Hook Form + Zod validation",
  "i18n": "react-i18next",
  "pdf": "jsPDF + html2canvas",
  "maps": "React Leaflet (free) or Google Maps",
  "icons": "Lucide React",
  "notifications": "React Hot Toast"
}
```

**Key Packages:**
```bash
npm install react react-dom react-router-dom
npm install axios react-hook-form zod
npm install react-i18next i18next
npm install jspdf html2canvas
npm install lucide-react react-hot-toast
npm install react-leaflet leaflet
npm install -D tailwindcss postcss autoprefixer
```

### Backend
```javascript
{
  "runtime": "Node.js v18+",
  "framework": "Express.js 4.18+",
  "database": "MySQL 8.0 (mysql2 driver)",
  "authentication": "JWT (jsonwebtoken)",
  "otp": "Nodemailer (Gmail SMTP - FREE)",
  "fileUpload": "Multer",
  "validation": "Express-validator",
  "security": ["Helmet", "CORS", "bcrypt"],
  "logging": "Morgan + Winston"
}
```

**Key Packages:**
```bash
npm install express mysql2 jsonwebtoken bcrypt
npm install nodemailer multer express-validator
npm install cors helmet dotenv winston morgan
npm install cloudinary  # for document storage
npm install -D nodemon
```

### Database
- **Type:** MySQL 8.0
- **Development:** XAMPP (Windows/Mac)
- **Production:** Railway.app (512MB free)

### Deployment (100% FREE)
| Service | Purpose | Free Tier |
|---------|---------|-----------|
| **Vercel** | Frontend hosting | Unlimited bandwidth |
| **Render.com** | Backend hosting | 750 hours/month |
| **Railway.app** | MySQL database | 512MB storage |
| **Cloudinary** | Document storage | 25GB/month |
| **Gmail SMTP** | Email OTP | 500 emails/day |

---

## 📋 COMPLETE USER WORKFLOW

### PHASE 1: AUTHENTICATION

**Step 1: Landing Page**
- User visits app
- Selects language (6 options)
- Clicks "Farmer Login"

**Step 2: Email OTP Login**
```
1. Enter email address
2. Click "Send OTP"
3. Receive 6-digit OTP via email
4. Enter OTP (5-minute validity)
5. Click "Verify"

IF NEW USER → Redirect to Registration (Step 3)
IF EXISTING USER → Redirect to Dashboard (Step 11)
```

### PHASE 2: REGISTRATION (New Users Only)

**9-Step Multi-Step Form:**

**Step 3: Personal & KYC Details**
- Full Name *
- Date of Birth * (Age auto-calculated)
- Gender * (Male/Female/Other)
- Mobile Number * (10 digits)
- Email * (pre-filled)
- Aadhaar Number * (12 digits)
- Upload Aadhaar (Front & Back) *
- Upload Photo (Optional)

**Step 4: Address & Location**
- Permanent Address *
- Village/City *
- District * (dropdown)
- State * (dropdown)
- PIN Code * (6 digits)
- GPS location (optional, auto-detect)

**Step 5: Land & Ownership**
- Land Size (Acres) *
- Ownership Type * (Owned/Leased/Shared)
- Registration Number *
- Upload Land Document *

**Step 6: Agricultural & Crop Details**
- Crop Type * (dropdown)
- Crop Season * (Kharif/Rabi/Zaid/Perennial)
- Past Yield History (Last 2-3 seasons)
  - Season 1: Year + Yield (Q/acre)
  - Season 2: Year + Yield
  - Season 3: Year + Yield (optional)
- Expected Yield (Tons) *
- Irrigation Facility * (type)

**Step 7: AI-Estimated Soil Parameter**
- Soil Quality Score (1-10)
  - Auto-generated by AI based on:
    - PIN code
    - District data
    - Crop type
    - Past yield
  - Option to manually override with reason

**Step 8: Environmental & Risk Factors**
- Climate Risks (select all that apply):
  - ☐ Floods
  - ☐ Drought
  - ☐ Cyclones
  - ☐ Hailstorms
  - ☐ Unseasonal rainfall
- Climate Risk Score (auto-calculated)
- Natural Disaster History * (Yes/No)
  - If Yes: Year, Type, Loss %, Insured?

**Step 9: Financial & Banking Details**
- Annual Income (₹) *
- Monthly Income (auto: Annual ÷ 12)
- Bank Name *
- Account Number * (verify by re-entry)
- IFSC Code *
- Branch Name *
- Current Bank Balance (₹) *
- Average Monthly Balance (₹) *
- Account Age (Years) *
- Credit Score (300-900 or "Don't know")
- Existing Loans Count *
- Total Outstanding Amount (₹) *
- Past Repayment History * (dropdown)

**Step 10: Loan Application Details**
- Requested Loan Amount (₹) * (₹10K - ₹5L)
- Loan Purpose * (dropdown)
- Loan Tenure * (Months/Years)
- Repayment Frequency * (Monthly/Quarterly/Seasonal/Bullet)

**Step 11: Government Support**
- Kisan Credit Card * (Yes/No)
  - If Yes: KCC Number, Limit, Expiry
- Crop Insurance * (Yes/No)
  - If Yes: Provider, Policy#, Coverage, Expiry
- Other Schemes (optional):
  - ☐ PM-KISAN
  - ☐ Soil Health Card
  - ☐ PMKSY
  - ☐ NMSA

**Step 12: Review & Submit**
- Display all entered data
- Edit option for each section
- Declaration checkboxes
- Submit button

### PHASE 3: AI PROCESSING

**Step 13: AI Eligibility Assessment (Automatic)**
```
Processing (3-5 seconds):
✅ Profile verification
✅ Document validation
🔄 AI risk analysis
🔄 Bank matching (GPS-based)
🔄 PDF report generation

Result:
- Application ID generated (e.g., AGR2026001234)
- Eligibility calculated
- Risk score assigned
- Nearby banks matched
- PDF emailed (if email provided)
```

**Step 14: Results Page**
```
Display:
┌─────────────────────────────────┐
│ 🎉 Application Submitted!       │
│                                 │
│ Application ID: AGR2026001234   │
│                                 │
│ ✅ ELIGIBLE                     │
│ Recommended: ₹1,45,000          │
│ (You requested: ₹1,50,000)     │
│                                 │
│ Risk Category: LOW              │
│ AI Confidence: 87%              │
│                                 │
│ Score Breakdown:                │
│ • Financial Health: 8.5/10      │
│ • Land & Crop: 7.0/10          │
│ • Environmental: 8.0/10         │
│ • Repayment: 9.0/10            │
│                                 │
│ 🏦 Recommended Banks            │
│ 1. SBI (2.3 km) - 7.5% - 92%   │
│ 2. MGB (3.8 km) - 8.0% - 85%   │
│                                 │
│ [View All Banks]                │
│ [Download PDF Report]           │
│ [Go to Dashboard]               │
└─────────────────────────────────┘

IF email provided:
→ PDF sent to email with full report
```

### PHASE 4: DASHBOARD & TRACKING

**Step 15: Farmer Dashboard**
```
Display:
- Welcome message
- Quick Apply button (prominent)
- Application cards (status)
- System statistics
- Quick actions (Profile, Docs, Support)
```

**Step 16: Track Application**
```
Real-time Status Timeline:
✅ Application Submitted (29-Jan, 10:30 AM)
✅ AI Analysis Complete (29-Jan, 10:35 AM)
✅ Sent to SBI Bank (29-Jan, 11:00 AM)
🟡 Bank Review In Progress (Current)
   Officer: Mr. Suresh Kumar
   Contact: 9876543210
   Est. completion: 30-Jan
⚪ Approval Decision (Pending)
⚪ Disbursement (Pending)

Notifications:
- SMS at each milestone
- Email updates
- In-app notifications
```

### PHASE 5: APPROVAL (Bank Side - Out of Scope for Farmer)

**Step 17: Approval Notification**
```
Farmer receives:
📱 SMS: "Congratulations! Loan approved..."
📧 Email: Approval letter PDF
🔔 In-app: Dashboard updated

Dashboard shows:
✅ APPROVED
Amount: ₹1,45,000
Interest: 7.5% p.a.
Tenure: 24 months
EMI: ₹4,782/month
Disbursement: Within 24 hours
```

**Step 18: Disbursement**
```
Amount credited to bank account
SMS confirmation
Dashboard updated: ✅ DISBURSED
Transaction ID displayed
```

---

## 🗄️ DATABASE SCHEMA

```sql
-- Main Tables Overview
1. farmers (main profile)
2. land_details
3. agricultural_details
4. environmental_risk
5. financial_details
6. government_support
7. loan_applications
8. application_status_log
9. banks (master data)
10. otp_verification

-- Example: farmers table
CREATE TABLE farmers (
    farmer_id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    mobile_number VARCHAR(15) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    date_of_birth DATE NOT NULL,
    age INT GENERATED ALWAYS AS (YEAR(CURDATE()) - YEAR(date_of_birth)) STORED,
    gender ENUM('Male', 'Female', 'Other'),
    aadhaar_number VARCHAR(12) UNIQUE,
    permanent_address TEXT,
    village_city VARCHAR(100),
    district VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(6),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    aadhaar_front_url VARCHAR(500),
    aadhaar_back_url VARCHAR(500),
    passport_photo_url VARCHAR(500),
    language_preference VARCHAR(5) DEFAULT 'en',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_mobile (mobile_number),
    INDEX idx_location (latitude, longitude)
);

-- Example: loan_applications table
CREATE TABLE loan_applications (
    application_id VARCHAR(20) PRIMARY KEY,
    farmer_id INT NOT NULL,
    requested_amount DECIMAL(12, 2) NOT NULL,
    loan_purpose VARCHAR(200),
    loan_tenure_months INT,
    repayment_frequency ENUM('Monthly', 'Quarterly', 'Seasonal', 'Bullet'),
    
    -- AI Results
    ai_eligible_amount DECIMAL(12, 2),
    ai_risk_score DECIMAL(5, 2),
    ai_risk_category ENUM('Low', 'Medium', 'High'),
    financial_health_score DECIMAL(3, 1),
    agricultural_score DECIMAL(3, 1),
    environmental_score DECIMAL(3, 1),
    repayment_capacity_score DECIMAL(3, 1),
    
    -- Status
    application_status ENUM('Submitted', 'AI_Analysis', 'Sent_to_Bank', 'Bank_Review', 'Approved', 'Rejected', 'Disbursed'),
    
    -- Bank Response
    approved_bank_id INT,
    approved_amount DECIMAL(12, 2),
    approved_interest_rate DECIMAL(5, 2),
    monthly_emi DECIMAL(10, 2),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id) ON DELETE CASCADE
);
```

**Full schema available in:** `/database/schema.sql`

---

## 🤖 AI SCORING ALGORITHM

### Scoring Formula
```
Total AI Score (0-10) = 
  (Financial Health × 0.35) +
  (Agricultural Quality × 0.25) +
  (Environmental Risk × 0.20) +
  (Repayment Capacity × 0.20)

Risk Score = 10 - Total AI Score

Risk Categories:
- Low Risk: 0-3.5
- Medium Risk: 3.5-6.5
- High Risk: 6.5-10
```

### Sub-Scores

**1. Financial Health (0-10)**
- Income level (3 pts)
- Bank balance ratio (2 pts)
- Credit score (3 pts)
- Existing debt burden (2 pts)

**2. Agricultural Quality (0-10)**
- Land size (2 pts)
- Land ownership (1.5 pts)
- Irrigation facility (2 pts)
- Past yield consistency (2.5 pts)
- Soil quality (2 pts)

**3. Environmental Risk (0-10)**
- Climate risks (deduct 1 per risk)
- Disaster history (deduct 2-4)
- Insurance status (add back 1)

**4. Repayment Capacity (0-10)**
- EMI to income ratio (5 pts)
- Past repayment history (3 pts)
- Government support (2 pts)

### Eligibility Calculation
```javascript
if (totalScore >= 7.5) → 100% of requested
else if (totalScore >= 6) → 90-95% of requested
else if (totalScore >= 5) → 70-80% of requested
else if (totalScore >= 4) → 50-60% of requested
else → 30-40% of requested

// Also capped by: Annual Income × 0.35 ÷ Interest Rate
```

**Full algorithm code in:** `/backend/utils/aiScoring.js`

---

## 🔌 API ENDPOINTS

### Authentication
```
POST /api/auth/send-otp
POST /api/auth/verify-otp
POST /api/auth/refresh-token
POST /api/auth/logout
```

### Farmer Management
```
POST   /api/farmers/register
GET    /api/farmers/profile
PUT    /api/farmers/profile
GET    /api/farmers/dashboard
POST   /api/farmers/upload-document
```

### Loan Operations
```
POST   /api/loans/apply
GET    /api/loans/:applicationId
GET    /api/loans/:applicationId/status
GET    /api/loans/:applicationId/timeline
GET    /api/loans/:applicationId/pdf
GET    /api/loans/farmer/:farmerId
```

### Bank Services
```
GET    /api/banks/nearby?lat=X&lng=Y&radius=50
GET    /api/banks/:bankId
GET    /api/banks/search?q=SBI
```

**Full API documentation:** `/docs/API_DOCUMENTATION.md`

---

## 📂 PROJECT STRUCTURE

```
agri-loan-system/
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Main pages
│   │   ├── context/       # Global state
│   │   ├── services/      # API calls
│   │   ├── utils/         # Helpers
│   │   └── styles/        # Tailwind config
│   └── public/
│       └── locales/       # i18n translations
│
├── backend/               # Node.js + Express
│   ├── config/           # DB, Email, JWT config
│   ├── controllers/      # Business logic
│   ├── models/           # Database queries
│   ├── routes/           # API routes
│   ├── middleware/       # Auth, Validation
│   └── utils/            # AI scoring, PDF gen
│
├── database/
│   ├── schema.sql        # Complete schema
│   └── seed-data.sql     # Sample banks
│
└── docs/
    ├── API_DOCUMENTATION.md
    ├── DEPLOYMENT_GUIDE.md
    └── USER_GUIDE.md
```

---

## 🚀 IMPLEMENTATION ROADMAP

### Week 1-2: Foundation
- ✅ Setup React + Vite + Tailwind
- ✅ Setup Node.js + Express + MySQL
- ✅ Configure Nodemailer (Gmail SMTP)
- ✅ Implement OTP authentication

### Week 3-4: Registration
- ✅ Build 9-step registration form
- ✅ Implement file upload (Cloudinary)
- ✅ Multi-language support (i18n)
- ✅ Form validation

### Week 5-6: AI & Banking
- ✅ Implement AI scoring algorithm
- ✅ GPS-based bank matching
- ✅ PDF report generation
- ✅ Email delivery system

### Week 7-8: Dashboard & Tracking
- ✅ Farmer dashboard
- ✅ Application tracking
- ✅ Status timeline
- ✅ Notifications

### Week 9-10: Bank Portal
- ✅ Bank officer login
- ✅ Application queue
- ✅ Approve/reject workflow

### Week 11-12: Testing
- ✅ Unit tests
- ✅ Integration tests
- ✅ Mobile responsiveness
- ✅ Performance optimization

### Week 13-14: Deployment
- ✅ Deploy to Vercel + Render
- ✅ Setup production database
- ✅ Configure monitoring
- ✅ Go live!

---

## 🎯 GETTING STARTED

### Prerequisites
```bash
# Install Node.js 18+
https://nodejs.org

# Install XAMPP (MySQL)
https://www.apachefriends.org

# Install VS Code
https://code.visualstudio.com
```

### Frontend Setup
```bash
# Create React app with Vite
npm create vite@latest frontend -- --template react
cd frontend

# Install dependencies
npm install react-router-dom axios
npm install react-i18next i18next
npm install react-hook-form zod
npm install jspdf html2canvas
npm install lucide-react react-hot-toast
npm install react-leaflet leaflet

# Install Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Run dev server
npm run dev
```

### Backend Setup
```bash
# Create backend folder
mkdir backend && cd backend
npm init -y

# Install dependencies
npm install express mysql2 jsonwebtoken bcrypt
npm install nodemailer multer express-validator
npm install cors helmet dotenv winston morgan cloudinary

# Install dev dependencies
npm install -D nodemon

# Create .env file
touch .env

# Run server
npm run dev
```

### Database Setup
```bash
# Start XAMPP → Start MySQL
# Open http://localhost/phpmyadmin
# Create database: agri_loan_db
# Import schema:
mysql -u root agri_loan_db < database/schema.sql
```

### Environment Variables

**Frontend (.env)**
```
VITE_API_URL=http://localhost:3000/api
VITE_GOOGLE_MAPS_API_KEY=your_key_here
```

**Backend (.env)**
```
NODE_ENV=development
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=agri_loan_db

# JWT
JWT_SECRET=your-super-secret-key-change-in-production

# Email (Gmail)
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-16-char-app-password

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

---

## 📖 KEY FEATURES SUMMARY

| Feature | Implementation | Status |
|---------|---------------|--------|
| **Multi-language** | react-i18next (6 languages) | ✅ Required |
| **Authentication** | Email OTP via Nodemailer | ✅ Required |
| **File Upload** | Cloudinary (25GB free) | ✅ Required |
| **AI Scoring** | Custom algorithm (JS) | ✅ Required |
| **Bank Matching** | GPS + Haversine formula | ✅ Required |
| **PDF Generation** | jsPDF + html2canvas | ✅ Required |
| **Email Reports** | Nodemailer (attachment) | ✅ Required |
| **Real-time Tracking** | Status updates + timeline | ✅ Required |
| **Mobile-first UI** | Tailwind CSS responsive | ✅ Required |

---

## ✅ PRE-LAUNCH CHECKLIST

### Security
- [ ] All passwords hashed with bcrypt
- [ ] JWT tokens properly secured
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS protection enabled
- [ ] HTTPS enforced in production
- [ ] Rate limiting on OTP endpoints
- [ ] Environment variables not exposed

### Performance
- [ ] Images optimized (Cloudinary)
- [ ] Database indexes created
- [ ] API response time < 500ms
- [ ] Lazy loading implemented
- [ ] Bundle size optimized

### Accessibility
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Color contrast WCAG AA
- [ ] Touch targets 48x48px minimum
- [ ] Form labels properly associated

### Testing
- [ ] All API endpoints tested
- [ ] Registration flow tested end-to-end
- [ ] Loan application tested
- [ ] PDF generation tested
- [ ] Email delivery tested
- [ ] Mobile tested on real devices

---

## 🎉 SUCCESS METRICS

**Track These KPIs:**
- Registration completion rate (Target: >85%)
- Application submission rate (Target: >90%)
- Average processing time (Target: <72 hours)
- Farmer satisfaction (Target: >4.5/5)
- System uptime (Target: 99.9%)
- Error rate (Target: <1%)

---

## 📞 SUPPORT & RESOURCES

**Documentation:**
- [API Reference](/docs/API_DOCUMENTATION.md)
- [Deployment Guide](/docs/DEPLOYMENT_GUIDE.md)
- [User Guide](/docs/USER_GUIDE.md)

**External Resources:**
- React Docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Node.js Docs: https://nodejs.org/docs
- MySQL Docs: https://dev.mysql.com/doc

---

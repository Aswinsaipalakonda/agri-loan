# Firestore Database Schema

## Collections Overview

This document outlines the complete Firestore database structure for the AgriLoan application.

---

## 1. Users Collection (`users/{uid}`)

Stores user profile information.

```typescript
{
  uid: string              // User ID (from Firebase Auth)
  email: string           // User's email address
  phone: string           // User's phone number
  fullName: string        // User's full name
  role: 'farmer' | 'bank_officer'  // User role
  profileComplete: boolean // Is profile setup complete?
  kycVerified: boolean    // Is KYC verified?
  createdAt: timestamp    // Account creation date
  updatedAt: timestamp    // Last update date
  
  // Optional fields for farmers
  landDetails?: {
    totalArea: number     // Land area in acres/hectares
    cropType: string      // Primary crop
    location: string      // Location/state
  }
  
  // Optional fields for bank officers
  bankName?: string       // Name of bank
  officerId?: string      // Bank officer ID
}
```

**Indexes:**
- `email` (ascending)
- `role` (ascending)
- `createdAt` (descending)

---

## 2. Loan Applications Collection (`loanApplications/{appId}`)

Stores loan application data.

```typescript
{
  id: string              // Application ID
  userId: string          // Reference to users/{userId}
  status: 'draft' | 'submitted' | 'processing' | 'approved' | 'rejected' | 'disbursed'
  loanAmount: number      // Requested loan amount
  interestRate: number    // Offered interest rate
  tenure: number          // Loan tenure in months
  approvalPercentage: number  // AI approval confidence (0-100)
  
  createdAt: timestamp    // Application creation date
  updatedAt: timestamp    // Last update date
  
  // AI Analysis Results
  aiAnalysis?: {
    soilQuality: string
    waterAvailability: string
    cropViability: string
    riskScore: number
    recommendations: string[]
  }
  
  // Bank Assignment
  bankOfficerId?: string   // Reference to bank officer
  bankName?: string        // Bank name
  
  // Application Details
  personalDetails?: {
    age: number
    education: string
    farmingExperience: number
  }
  
  landDetails?: {
    totalArea: number
    irrigated: number
    soilType: string
    location: string
  }
}
```

**Indexes:**
- `userId` + `status` (composite)
- `status` (ascending)
- `createdAt` (descending)
- `bankOfficerId` + `status` (composite)
- `approvalPercentage` (descending)

---

## 3. Application Status Collection (`applicationStatus/{appId}`)

Stores real-time status updates for loan applications.

```typescript
{
  applicationId: string   // Reference to loanApplications/{appId}
  status: string         // Current status
  message: string        // Status message for user
  updatedAt: timestamp   // Last update
  approvalPercentage: number  // Current approval percentage
  
  // Status history
  statusHistory?: {
    status: string
    timestamp: timestamp
    message: string
  }[]
}
```

---

## 4. Documents Collection (`documents/{docId}`)

Stores file upload references and metadata.

```typescript
{
  id: string              // Document ID
  userId: string          // Reference to users/{userId}
  applicationId: string   // Reference to loanApplications/{appId}
  documentType: string    // e.g., 'aadhaar', 'land_deed', 'bank_statement'
  fileName: string        // Original file name
  fileUrl: string         // Firebase Storage download URL
  fileSize: number        // File size in bytes
  mimeType: string        // MIME type
  uploadedAt: timestamp   // Upload date
  verified: boolean       // Is document verified?
  
  // Optional verification
  verifiedBy?: string     // Bank officer ID who verified
  verifiedAt?: timestamp
  verificationNotes?: string
}
```

**Indexes:**
- `applicationId` (ascending)
- `userId` + `uploadedAt` (composite)
- `documentType` (ascending)

---

## 5. Bank Partners Collection (`bankPartners/{bankId}`)

Stores bank partner information.

```typescript
{
  bankId: string          // Unique bank ID
  bankName: string        // Bank name
  minLoanAmount: number   // Minimum loan amount
  maxLoanAmount: number   // Maximum loan amount
  interestRateMin: number // Minimum interest rate
  interestRateMax: number // Maximum interest rate
  tenure: number[]        // Supported tenure periods (in months)
  
  location: string[]      // Supported states/regions
  processingTime: number  // Processing time in hours
  
  contactEmail: string
  contactPhone: string
  website: string
  
  active: boolean         // Is bank active?
  createdAt: timestamp
}
```

---

## 6. Support Tickets Collection (`supportTickets/{ticketId}`)

Stores customer support requests.

```typescript
{
  id: string              // Ticket ID
  userId: string          // Reference to users/{userId}
  applicationId?: string  // Reference to loanApplications/{appId} (optional)
  subject: string         // Ticket subject
  description: string     // Detailed description
  category: string        // e.g., 'application', 'document', 'payment', 'other'
  priority: 'low' | 'medium' | 'high'
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  
  createdAt: timestamp
  updatedAt: timestamp
  resolvedAt?: timestamp
  
  // Support interactions
  messages?: {
    sender: 'user' | 'support'
    message: string
    timestamp: timestamp
    attachments?: string[]  // File URLs
  }[]
}
```

**Indexes:**
- `userId` + `status` (composite)
- `status` (ascending)
- `createdAt` (descending)

---

## 7. Notifications Collection (`notifications/{notificationId}`)

Stores user notifications.

```typescript
{
  id: string              // Notification ID
  userId: string          // Reference to users/{userId}
  type: 'status_update' | 'document_required' | 'approval' | 'message'
  title: string           // Notification title
  message: string         // Notification content
  actionUrl?: string      // URL to take action
  
  read: boolean           // Has user read it?
  createdAt: timestamp
  expiresAt?: timestamp   // When to archive notification
}
```

**Indexes:**
- `userId` + `read` (composite)
- `userId` + `createdAt` (composite descending)

---

## Firebase Storage Structure

```
storage/
├── documents/
│   ├── {userId}/
│   │   ├── {applicationId}/
│   │   │   ├── aadhaar/
│   │   │   ├── land_deed/
│   │   │   ├── bank_statement/
│   │   │   └── ...
│
├── profiles/
│   ├── {userId}/
│   │   └── profile-image-{timestamp}
│
└── temp/
    └── {userId}/
        └── {fileName}
```

---

## Security Rules Summary

- ✅ Users can only read/write their own documents
- ✅ Bank officers can read assigned applications
- ✅ Documents are write-protected after upload
- ✅ Real-time status updates are read-only for users
- ✅ Admin functions require `admin` claim

---

## Initialization Scripts

Run these commands in Firebase Console > Firestore > Rules to set up proper security:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{uid} {
      allow read: if request.auth.uid == uid;
      allow create: if request.auth.uid == uid;
      allow update: if request.auth.uid == uid;
    }
    
    // Loan applications
    match /loanApplications/{appId} {
      allow read: if request.auth.uid == resource.data.userId ||
                     request.auth.token.role == 'bank_officer';
      allow create: if request.auth.uid == request.resource.data.userId;
      allow update: if request.auth.uid == resource.data.userId;
    }
    
    // Documents
    match /documents/{docId} {
      allow read: if request.auth.uid == resource.data.userId ||
                     request.auth.token.role == 'bank_officer';
      allow create: if request.auth.uid == request.resource.data.userId;
    }
    
    // Status (read-only for users)
    match /applicationStatus/{appId} {
      allow read: if true;
    }
  }
}
```

---

## Data Migration Guide

When setting up the system for the first time:

1. Create bank partners collection with initial data
2. Create admin user with `bank_officer` role
3. Test document upload flow
4. Verify real-time status updates
5. Set up Cloud Functions for automated processing

# Firebase Setup & Integration Guide

This guide will help you set up Firebase for the AgriLoan application.

## Table of Contents
1. [Firebase Project Setup](#firebase-project-setup)
2. [Configure Services](#configure-services)
3. [Environment Variables](#environment-variables)
4. [Security Rules](#security-rules)
5. [Cloud Functions Setup](#cloud-functions-setup)
6. [Testing](#testing)

---

## Firebase Project Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `agri-loan` (or your preferred name)
4. Accept terms and create project
5. Wait for project initialization (2-3 minutes)

### Step 2: Create Web App

1. In Firebase Console, click "Create app" or web icon
2. Select "Web" platform
3. Enter app name: `AgriLoan Web`
4. Check "Also set up Firebase Hosting"
5. Click "Register app"

### Step 3: Copy Firebase Config

You'll see a config object like:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

**Save this config** - you'll need it for environment variables.

---

## Configure Services

### 1. Enable Authentication

1. Go to "Authentication" in left sidebar
2. Click "Get Started"
3. Enable Sign-in Methods:
   - Email/Password (Required)
   - Phone (Optional, for OTP-based login)
   - Google Sign-in (Optional)

### 2. Create Firestore Database

1. Go to "Firestore Database" in left sidebar
2. Click "Create database"
3. Choose "Start in production mode"
4. Select your region (choose closest to your target users)
5. Click "Create"

### 3. Enable Cloud Storage

1. Go to "Storage" in left sidebar
2. Click "Get Started"
3. Accept default settings
4. Click "Done"

### 4. Enable Cloud Functions (Optional)

1. Go to "Functions" in left sidebar
2. Click "Get Started"
3. Click "Create function" (we'll set this up in next section)

---

## Environment Variables

### Set Environment Variables in v0

You've already added these environment variables:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

### Get Values from Firebase Console

1. Go to Firebase Console
2. Click Project Settings (gear icon)
3. Go to "Your apps" section
4. Find your web app
5. Copy the configuration values to your environment variables

Example values:
```
NEXT_PUBLIC_FIREBASE_API_KEY = AIzaSyD_example_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN = agri-loan.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID = agri-loan
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET = agri-loan.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID = 123456789012
NEXT_PUBLIC_FIREBASE_APP_ID = 1:123456789012:web:a1b2c3d4e5f6
```

---

## Security Rules

### Firestore Security Rules

1. In Firebase Console, go to "Firestore Database"
2. Click "Rules" tab at the top
3. Replace the default rules with:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read bank partners
    match /bankPartners/{document=**} {
      allow read;
    }

    // Users collection - only owner can read/write
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }

    // Loan applications - owner and assigned bank officer can access
    match /loanApplications/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow read: if request.auth.token.role == 'bank_officer';
      allow create: if request.auth.uid == request.resource.data.userId;
    }

    // Documents - owner and bank officer can access
    match /documents/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow read: if request.auth.token.role == 'bank_officer';
    }

    // Status updates - public read, admin write
    match /applicationStatus/{document=**} {
      allow read;
      allow write: if request.auth.token.admin == true;
    }

    // Support tickets
    match /supportTickets/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow read: if request.auth.token.role == 'bank_officer';
    }

    // Notifications
    match /notifications/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
    }
  }
}
```

4. Click "Publish" to save rules

### Storage Security Rules

1. In Firebase Console, go to "Storage"
2. Click "Rules" tab
3. Replace with:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Allow users to upload documents
    match /documents/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
      allow read: if request.auth.token.role == 'bank_officer';
    }

    // Allow users to upload profile images
    match /profiles/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
    }

    // Allow temporary file uploads
    match /temp/{userId}/{allPaths=**} {
      allow write: if request.auth.uid == userId;
      allow read: if request.auth.uid == userId;
    }
  }
}
```

4. Click "Publish" to save rules

---

## Cloud Functions Setup (Optional)

Cloud Functions enable automatic processing like AI analysis, email notifications, etc.

### Deploy Sample Function

1. Create a file `functions/index.js`:

```javascript
const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

// Auto-generate approval status when application is submitted
exports.processLoanApplication = functions.firestore
  .document('loanApplications/{appId}')
  .onCreate(async (snap, context) => {
    const appData = snap.data();
    
    // Simulate AI analysis
    const approvalPercentage = Math.floor(Math.random() * 100);
    
    // Create status document
    await admin.firestore().collection('applicationStatus').doc(context.params.appId).set({
      applicationId: context.params.appId,
      status: approvalPercentage > 50 ? 'processing' : 'pending',
      message: 'Your application is being reviewed',
      approvalPercentage: approvalPercentage,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  });

// Send notification when status updates
exports.notifyStatusChange = functions.firestore
  .document('applicationStatus/{appId}')
  .onUpdate(async (change, context) => {
    const newData = change.after.data();
    const oldData = change.before.data();
    
    if (newData.status !== oldData.status) {
      // Create notification
      const appRef = await admin.firestore().collection('loanApplications').doc(context.params.appId).get();
      const userId = appRef.data().userId;
      
      await admin.firestore().collection('notifications').add({
        userId: userId,
        type: 'status_update',
        title: 'Application Status Updated',
        message: `Your application status is now: ${newData.status}`,
        read: false,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }
  });
```

2. Deploy:
```bash
npm install -g firebase-tools
firebase login
firebase deploy --only functions
```

---

## Testing

### Test Authentication

1. Go to Firebase Console > Authentication > Sign-up
2. Create a test user:
   - Email: `farmer@test.com`
   - Password: `Test@1234`

3. In your app, go to `/auth/login` and sign in with these credentials

### Test Firestore

1. Go to Firebase Console > Firestore Database
2. Create a test collection `users` with document `test_uid`:

```json
{
  "uid": "test_uid",
  "email": "farmer@test.com",
  "phone": "+91 9876543210",
  "fullName": "Test Farmer",
  "role": "farmer",
  "profileComplete": false,
  "kycVerified": false,
  "createdAt": "2024-01-01T00:00:00Z"
}
```

3. In your app, sign in and verify data loads

### Test Storage

1. Upload a document via `/documents` page
2. Check Firebase Console > Storage to verify file uploaded
3. Verify download URL is accessible

### Test Real-time Updates

1. Create a loan application via `/loan/apply`
2. In Firebase Console, update `applicationStatus` document
3. Check if status updates in real-time on `/loan/track`

---

## Troubleshooting

### "Error: Project ID is missing"
- Check environment variables are set correctly
- Restart your development server after changing env vars

### "Permission denied" errors
- Review Firestore security rules
- Ensure user is authenticated
- Check if user ID matches the rule conditions

### "File upload fails"
- Check Storage rules allow the upload
- Verify file size is under limits (default 100MB)
- Check browser console for detailed error

### "Real-time updates not working"
- Ensure you're using hooks from `/hooks/use-firestore.ts`
- Check browser console for listener errors
- Verify Firestore rules allow reads

---

## Production Checklist

Before deploying to production:

- [ ] Test all authentication flows
- [ ] Verify Firestore rules are production-ready
- [ ] Test file uploads with various file types
- [ ] Set up automated backups
- [ ] Enable security monitoring
- [ ] Test real-time updates under load
- [ ] Set up Cloud Functions (if using)
- [ ] Configure email notifications
- [ ] Test on mobile devices
- [ ] Set up monitoring and error tracking

---

## Support

For Firebase help:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Community](https://stackoverflow.com/questions/tagged/firebase)
- [Firebase GitHub Issues](https://github.com/firebase/firebase-js-sdk)

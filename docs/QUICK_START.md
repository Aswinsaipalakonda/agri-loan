# Quick Start Guide - AgriLoan Firebase Integration

Get your AgriLoan application running with Firebase in 5 minutes.

---

## Prerequisites

✅ Firebase environment variables already set in Vercel  
✅ Firebase project already created  
✅ React/Next.js application ready

---

## Step 1: Enable Firebase Services (2 minutes)

### In Firebase Console:

1. **Authentication**
   - Go to Authentication → Get Started
   - Enable "Email/Password"
   - Save

2. **Firestore Database**
   - Go to Firestore Database → Create database
   - Start in "Production mode"
   - Choose nearest region
   - Create

3. **Cloud Storage**
   - Go to Storage → Get Started
   - Accept defaults
   - Done

---

## Step 2: Apply Security Rules (1 minute)

### Firestore Rules

Go to Firestore → Rules tab and paste:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /bankPartners/{doc=**} {
      allow read;
    }
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    match /loanApplications/{doc=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow read: if request.auth.token.role == 'bank_officer';
      allow create: if request.auth.uid == request.resource.data.userId;
    }
    match /documents/{doc=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow read: if request.auth.token.role == 'bank_officer';
    }
    match /{document=**} {
      allow read;
    }
  }
}
```

Publish ✓

### Storage Rules

Go to Storage → Rules tab and paste:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /documents/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
      allow read: if request.auth.token.role == 'bank_officer';
    }
    match /profiles/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
    }
    match /temp/{userId}/{allPaths=**} {
      allow write: if request.auth.uid == userId;
      allow read: if request.auth.uid == userId;
    }
  }
}
```

Publish ✓

---

## Step 3: Create Test User (1 minute)

### In Firebase Console:

1. Go to Authentication
2. Click Users tab
3. Click "Create user"
4. Enter:
   - Email: `farmer@test.com`
   - Password: `Test@1234`
5. Create

---

## Step 4: Test Your App (1 minute)

1. Start dev server: `npm run dev`
2. Visit http://localhost:3000
3. See public landing page ✓
4. Click "Get Started"
5. Sign in with `farmer@test.com` / `Test@1234`
6. Access dashboard ✓

---

## Step 5: Test Firebase Features

### Test Authentication
- ✅ Sign in at `/auth/login`
- ✅ See "Welcome" message on dashboard
- ✅ Sign out button works

### Test Database
- ✅ Create loan application at `/loan/apply`
- Check Firebase Console → Firestore → `loanApplications` collection

### Test Storage
- ✅ Upload document at `/documents`
- Check Firebase Console → Storage → files appear

### Test Real-time Updates
- ✅ Create application
- ✅ Open `/loan/track/[id]`
- ✅ Update status in Firebase Console
- Status updates in real-time in app

---

## Using Firebase in Your Code

### Sign In User
```typescript
import { useAuth } from '@/lib/auth-context'

const { user, isAuthenticated } = useAuth()
```

### Save to Database
```typescript
import { createLoanApplication } from '@/lib/firestore-utils'

const appId = await createLoanApplication(userId, {
  loanAmount: 500000,
  status: 'draft',
})
```

### Upload File
```typescript
import { uploadFile } from '@/lib/storage-utils'

const url = await uploadFile(file, 'documents/userId/appId/file.pdf')
```

### Listen for Updates
```typescript
import { useUserApplications } from '@/hooks/use-firestore'

const { applications } = useUserApplications(userId)
```

### Protect Pages
```typescript
import { RouteGuard } from '@/components/route-guard'

<RouteGuard requiredAuth={true}>
  <YourContent />
</RouteGuard>
```

---

## Common Issues & Solutions

### "Firebase is not defined"
- Restart dev server after env var changes
- Check `.env.local` has Firebase variables

### "Permission denied" errors
- Check Firestore rules are published
- Sign in before accessing protected pages
- Verify user UID matches rule conditions

### File upload fails
- Check Storage rules are published
- Verify file size < 100MB
- Check browser console for errors

### Real-time updates not working
- Make sure using hooks from `/hooks/use-firestore.ts`
- Check Firestore rules allow reads
- Look for listener errors in console

---

## Next Features to Implement

1. **Email Verification**
   ```typescript
   import { sendEmailVerification } from 'firebase/auth'
   ```

2. **Phone Authentication**
   - Enable in Firebase Console
   - Use `signInWithPhoneNumber`

3. **Password Reset**
   - Add forgot password link to login page
   - Use `sendPasswordResetEmail`

4. **Cloud Functions**
   - Deploy functions for AI analysis
   - Auto-generate approval status
   - Send email notifications

5. **Analytics**
   - Setup Google Analytics
   - Track user actions and conversions

---

## Useful Links

- Firebase Console: https://console.firebase.google.com/
- Firebase Docs: https://firebase.google.com/docs
- React Hooks: See `/hooks/use-firestore.ts`
- Database Schema: See `/docs/firestore-schema.md`
- Full Setup: See `/docs/FIREBASE_SETUP.md`
- API Reference: See `/docs/FIREBASE_API_REFERENCE.md`

---

## Need Help?

Check these resources in order:
1. Look in `/docs/` folder for detailed guides
2. Check `/lib/` and `/hooks/` for code examples
3. Search Firebase documentation
4. Check browser console for errors
5. Look at Firestore rules console for permission issues

---

You're all set! Your AgriLoan app is now running with Firebase. 🚀

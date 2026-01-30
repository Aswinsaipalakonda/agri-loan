# Firebase API Reference

Quick reference for using Firebase utilities in your components.

## Authentication

### useAuth Hook

```typescript
import { useAuth } from '@/lib/auth-context'

export function MyComponent() {
  const { user, isAuthenticated, loading, signOut } = useAuth()
  
  if (loading) return <div>Loading...</div>
  if (!isAuthenticated) return <div>Not logged in</div>
  
  return (
    <div>
      <p>Welcome {user?.email}</p>
      <button onClick={() => signOut()}>Sign Out</button>
    </div>
  )
}
```

**Properties:**
- `user: User | null` - Firebase User object
- `isAuthenticated: boolean` - Is user logged in?
- `loading: boolean` - Is auth state loading?
- `signOut(): Promise<void>` - Sign out user

---

## Firestore Database

### User Profile Operations

```typescript
import { 
  createUserProfile, 
  getUserProfile, 
  updateUserProfile 
} from '@/lib/firestore-utils'

// Create new user profile
await createUserProfile(uid, {
  email: 'farmer@example.com',
  phone: '+91 9876543210',
  fullName: 'Rajesh Kumar',
  role: 'farmer',
})

// Get user profile
const profile = await getUserProfile(uid)

// Update user profile
await updateUserProfile(uid, {
  phoneNumber: '+91 9876543211',
  profileComplete: true,
})
```

### Loan Application Operations

```typescript
import {
  createLoanApplication,
  getLoanApplication,
  getUserLoanApplications,
  updateLoanApplication,
} from '@/lib/firestore-utils'

// Create loan application
const appId = await createLoanApplication(userId, {
  status: 'draft',
  loanAmount: 500000,
  interestRate: 8.5,
  tenure: 24,
  approvalPercentage: 0,
})

// Get single application
const app = await getLoanApplication(appId)

// Get all user applications
const apps = await getUserLoanApplications(userId)

// Update application
await updateLoanApplication(appId, {
  status: 'submitted',
  approvalPercentage: 75,
})
```

### Document Upload

```typescript
import {
  uploadDocumentRecord,
  getApplicationDocuments,
} from '@/lib/firestore-utils'

// Record document in Firestore
const docId = await uploadDocumentRecord({
  userId: uid,
  applicationId: appId,
  documentType: 'aadhaar',
  fileName: 'aadhaar.pdf',
  fileUrl: 'https://storage.firebase.com/...',
  fileSize: 2048576,
  mimeType: 'application/pdf',
  verified: false,
})

// Get all documents for application
const documents = await getApplicationDocuments(appId)
```

---

## File Storage

### Upload Files

```typescript
import { 
  uploadFile, 
  uploadMultipleFiles,
  generateDocumentPath,
  validateFileUpload,
} from '@/lib/storage-utils'

// Validate file before upload
const error = validateFileUpload(file, 10, ['application/pdf', 'image/jpeg'])
if (error) {
  console.error(error)
  return
}

// Upload single file
const filePath = generateDocumentPath(userId, appId, 'aadhaar')
const downloadURL = await uploadFile(file, filePath, {
  onProgress: (progress) => {
    console.log(`Uploading: ${progress.progress}%`)
  }
})

// Upload multiple files
const filePaths = files.map((f, i) => 
  generateDocumentPath(userId, appId, `document_${i}`)
)
const urls = await uploadMultipleFiles(files, basePath, {
  onProgress: (progress) => {
    console.log(`Progress: ${progress.progress}%`)
  }
})
```

### Delete Files

```typescript
import { deleteFile } from '@/lib/storage-utils'

await deleteFile('documents/userId/appId/aadhaar/file.pdf')
```

---

## Real-time Updates

### useUserApplications Hook

Listen to all user's applications in real-time:

```typescript
import { useUserApplications } from '@/hooks/use-firestore'
import { useAuth } from '@/lib/auth-context'

export function MyApplications() {
  const { user } = useAuth()
  const { applications, loading, error } = useUserApplications(user?.uid || '')
  
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <div>
      {applications.map(app => (
        <div key={app.id}>
          <p>₹{app.loanAmount}</p>
          <p>Status: {app.status}</p>
        </div>
      ))}
    </div>
  )
}
```

### useApplicationStatus Hook

Listen to specific application status in real-time:

```typescript
import { useApplicationStatus } from '@/hooks/use-firestore'

export function ApplicationTracker({ appId }) {
  const { status, loading, error } = useApplicationStatus(appId)
  
  if (loading) return <div>Loading status...</div>
  
  return (
    <div>
      <p>Status: {status?.status}</p>
      <p>Approval: {status?.approvalPercentage}%</p>
      <p>Message: {status?.message}</p>
    </div>
  )
}
```

---

## Route Protection

### RouteGuard Component

Protect pages that require authentication:

```typescript
import { RouteGuard } from '@/components/route-guard'

export default function ProtectedPage() {
  return (
    <RouteGuard requiredAuth={true}>
      <div>This page is only visible to logged-in users</div>
    </RouteGuard>
  )
}
```

For public pages:
```typescript
<RouteGuard requiredAuth={false}>
  <div>This page is visible to everyone</div>
</RouteGuard>
```

---

## Complete Example: Loan Application Form

```typescript
'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { RouteGuard } from '@/components/route-guard'
import { 
  createLoanApplication,
  uploadDocumentRecord,
} from '@/lib/firestore-utils'
import { uploadFile, generateDocumentPath } from '@/lib/storage-utils'

function LoanFormContent() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [appId, setAppId] = useState<string>()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!user) return
    
    setLoading(true)
    try {
      // Create application
      const applicationId = await createLoanApplication(user.uid, {
        status: 'draft',
        loanAmount: 500000,
        interestRate: 8.5,
        tenure: 24,
        approvalPercentage: 0,
      })
      
      setAppId(applicationId)
      
      // Upload document
      const file = (document.querySelector('#aadhaar') as HTMLInputElement)?.files?.[0]
      if (file) {
        const filePath = generateDocumentPath(user.uid, applicationId, 'aadhaar')
        const downloadURL = await uploadFile(file, filePath)
        
        // Record in Firestore
        await uploadDocumentRecord({
          userId: user.uid,
          applicationId,
          documentType: 'aadhaar',
          fileName: file.name,
          fileUrl: downloadURL,
          fileSize: file.size,
          mimeType: file.type,
          verified: false,
        })
      }
      
      alert('Application created successfully!')
    } catch (error) {
      console.error('Error:', error)
      alert('Error creating application')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input 
        id="aadhaar"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Submitting...' : 'Apply for Loan'}
      </button>
      {appId && <p>Application ID: {appId}</p>}
    </form>
  )
}

export default function LoanApplicationPage() {
  return (
    <RouteGuard requiredAuth={true}>
      <LoanFormContent />
    </RouteGuard>
  )
}
```

---

## Error Handling

All functions throw errors that you should catch:

```typescript
import { createUserProfile } from '@/lib/firestore-utils'

try {
  await createUserProfile(uid, userData)
} catch (error) {
  if (error instanceof Error) {
    console.error('Error:', error.message)
  }
}
```

Common errors:
- `permission-denied`: Check Firestore rules
- `not-found`: Document/collection doesn't exist
- `invalid-argument`: Check data types and structure
- `failed-precondition`: Dependencies not met

---

## Best Practices

1. **Always await async operations**
   ```typescript
   const result = await uploadFile(file, path) // ✓ Good
   uploadFile(file, path) // ✗ Bad - not awaited
   ```

2. **Use hooks for real-time data**
   ```typescript
   const { applications } = useUserApplications(userId) // ✓ Auto-updates
   const apps = await getUserLoanApplications(userId) // ✗ One-time fetch
   ```

3. **Check user authentication before operations**
   ```typescript
   if (!user) {
     redirect('/auth/login')
   }
   ```

4. **Validate files before upload**
   ```typescript
   const error = validateFileUpload(file, maxSize, allowedTypes)
   if (error) return
   ```

5. **Use RouteGuard for protected pages**
   ```typescript
   <RouteGuard requiredAuth={true}>
     {content}
   </RouteGuard>
   ```

---

## Debugging

Enable debug logging in Firebase:

```typescript
import { initializeApp } from 'firebase/app'

// In development only
if (process.env.NODE_ENV === 'development') {
  import('firebase/firestore').then(({ connectFirestoreEmulator }) => {
    connectFirestoreEmulator(db, 'localhost', 8080)
  })
}
```

Use browser DevTools to monitor network requests to Firestore.

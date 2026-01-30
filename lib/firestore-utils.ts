import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  Query,
  DocumentData,
  onSnapshot,
  Unsubscribe,
  serverTimestamp,
  WriteBatch,
  writeBatch,
} from 'firebase/firestore'
import { db } from './firebase'

// User Profile Types
export interface UserProfile {
  uid: string
  email: string
  phone: string
  fullName: string
  role: 'farmer' | 'bank_officer'
  createdAt: any
  updatedAt: any
  profileComplete: boolean
  kycVerified: boolean
  landDetails?: {
    totalArea: number
    cropType: string
    location: string
  }
}

// Loan Application Types
export interface LoanApplication {
  id: string
  userId: string
  status: 'draft' | 'submitted' | 'processing' | 'approved' | 'rejected' | 'disbursed'
  loanAmount: number
  interestRate: number
  tenure: number
  approvalPercentage: number
  createdAt: any
  updatedAt: any
  aiAnalysis?: Record<string, any>
  bankOfficerId?: string
  bankName?: string
}

// Document Upload Types
export interface DocumentUpload {
  id: string
  userId: string
  applicationId: string
  documentType: string
  fileName: string
  fileUrl: string
  uploadedAt: any
  verified: boolean
}

// Real-time Application Status
export interface ApplicationStatus {
  applicationId: string
  status: string
  message: string
  updatedAt: any
  approvalPercentage: number
}

// User Profile Operations
export async function createUserProfile(uid: string, data: Omit<UserProfile, 'uid' | 'createdAt' | 'updatedAt'>) {
  try {
    const userRef = doc(db, 'users', uid)
    await setDoc(userRef, {
      ...data,
      uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      profileComplete: false,
      kycVerified: false,
    })
  } catch (error) {
    console.error('Error creating user profile:', error)
    throw error
  }
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const userRef = doc(db, 'users', uid)
    const userSnap = await getDoc(userRef)
    return userSnap.exists() ? (userSnap.data() as UserProfile) : null
  } catch (error) {
    console.error('Error fetching user profile:', error)
    throw error
  }
}

export async function updateUserProfile(uid: string, data: Partial<UserProfile>) {
  try {
    const userRef = doc(db, 'users', uid)
    await updateDoc(userRef, {
      ...data,
      updatedAt: serverTimestamp(),
    })
  } catch (error) {
    console.error('Error updating user profile:', error)
    throw error
  }
}

// Loan Application Operations
export async function createLoanApplication(
  userId: string,
  data: Omit<LoanApplication, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
) {
  try {
    const applicationsRef = collection(db, 'loanApplications')
    const docRef = doc(applicationsRef)
    await setDoc(docRef, {
      ...data,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating loan application:', error)
    throw error
  }
}

export async function getLoanApplication(applicationId: string): Promise<LoanApplication | null> {
  try {
    const appRef = doc(db, 'loanApplications', applicationId)
    const appSnap = await getDoc(appRef)
    return appSnap.exists() ? ({ ...appSnap.data(), id: appSnap.id } as LoanApplication) : null
  } catch (error) {
    console.error('Error fetching loan application:', error)
    throw error
  }
}

export async function getUserLoanApplications(userId: string): Promise<LoanApplication[]> {
  try {
    const applicationsRef = collection(db, 'loanApplications')
    const q = query(applicationsRef, where('userId', '==', userId))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    })) as LoanApplication[]
  } catch (error) {
    console.error('Error fetching user loan applications:', error)
    throw error
  }
}

export async function updateLoanApplication(applicationId: string, data: Partial<LoanApplication>) {
  try {
    const appRef = doc(db, 'loanApplications', applicationId)
    await updateDoc(appRef, {
      ...data,
      updatedAt: serverTimestamp(),
    })
  } catch (error) {
    console.error('Error updating loan application:', error)
    throw error
  }
}

// Document Operations
export async function uploadDocumentRecord(data: Omit<DocumentUpload, 'uploadedAt'>) {
  try {
    const documentsRef = collection(db, 'documents')
    const docRef = doc(documentsRef)
    await setDoc(docRef, {
      ...data,
      uploadedAt: serverTimestamp(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error uploading document record:', error)
    throw error
  }
}

export async function getApplicationDocuments(applicationId: string): Promise<DocumentUpload[]> {
  try {
    const documentsRef = collection(db, 'documents')
    const q = query(documentsRef, where('applicationId', '==', applicationId))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    })) as DocumentUpload[]
  } catch (error) {
    console.error('Error fetching documents:', error)
    throw error
  }
}

// Real-time Listeners
export function onApplicationStatusChange(
  applicationId: string,
  callback: (status: ApplicationStatus) => void
): Unsubscribe {
  try {
    const statusRef = doc(db, 'applicationStatus', applicationId)
    return onSnapshot(statusRef, (snapshot) => {
      if (snapshot.exists()) {
        callback(snapshot.data() as ApplicationStatus)
      }
    })
  } catch (error) {
    console.error('Error setting up status listener:', error)
    throw error
  }
}

export function onUserApplicationsChange(
  userId: string,
  callback: (applications: LoanApplication[]) => void
): Unsubscribe {
  try {
    const applicationsRef = collection(db, 'loanApplications')
    const q = query(applicationsRef, where('userId', '==', userId))
    return onSnapshot(q, (snapshot) => {
      const applications = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      })) as LoanApplication[]
      callback(applications)
    })
  } catch (error) {
    console.error('Error setting up applications listener:', error)
    throw error
  }
}

// Batch Operations
export async function createLoanApplicationWithDocuments(
  userId: string,
  applicationData: Omit<LoanApplication, 'id' | 'userId' | 'createdAt' | 'updatedAt'>,
  documents: Array<Omit<DocumentUpload, 'uploadedAt' | 'id'>>
) {
  try {
    const batch = writeBatch(db)

    // Create application
    const appRef = doc(collection(db, 'loanApplications'))
    batch.set(appRef, {
      ...applicationData,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })

    // Add documents
    documents.forEach((docData) => {
      const docRef = doc(collection(db, 'documents'))
      batch.set(docRef, {
        ...docData,
        applicationId: appRef.id,
        uploadedAt: serverTimestamp(),
      })
    })

    await batch.commit()
    return appRef.id
  } catch (error) {
    console.error('Error creating application with documents:', error)
    throw error
  }
}

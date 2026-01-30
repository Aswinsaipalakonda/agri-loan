'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Loader, ArrowLeft, User } from 'lucide-react'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, db } from '@/lib/firebase'
import { doc, setDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore'

const demoAccounts = [
    {
        name: 'Rajesh Kumar',
        email: 'demo@farmer.com',
        password: 'demo123',
        description: 'Demo farmer from Maharashtra with 2 applications',
        badge: 'Main Demo',
    },
    {
        name: 'Priya Sharma',
        email: 'priya@farmer.com',
        password: 'demo123',
        description: 'Demo farmer from Punjab with 1 application',
        badge: 'Sample User',
    },
    {
        name: 'New User',
        email: 'new@farmer.com',
        password: 'demo123',
        description: 'Fresh account for testing (empty state)',
        badge: 'Empty State',
    },
]

// Sample loan applications data
const getDemoApplications = (userId: string, userEmail: string, userName: string) => {
    if (userName === 'Rajesh Kumar') {
        return [
            {
                applicationId: `APP-${Date.now()}-1`,
                farmerId: userId,
                farmerEmail: userEmail,
                firstName: 'Rajesh',
                lastName: 'Kumar',
                aadharNo: '123456789012',
                panNo: 'ABCDE1234F',
                fatherName: 'Ram Kumar',
                address: 'Village Shirdi, Tal. Rahata',
                city: 'Ahmednagar',
                state: 'maharashtra',
                pincode: '423109',
                landArea: '5.5',
                landOwnership: 'owned',
                soilType: 'clayey',
                primaryCrop: 'cotton',
                secondaryCrop: 'wheat',
                irrigationType: 'drip',
                soilQuality: 'good',
                phLevel: '7.2',
                rainfall: '700',
                temperature: '30',
                naturalDisasters: 'none',
                annualIncome: '500000',
                existingDebts: '100000',
                bankName: 'State Bank of India',
                loanAmount: '500000',
                loanPeriod: '24',
                purpose: 'equipment',
                pmKisan: true,
                pradhanMantriKrishi: false,
                other: '',
                termsAccepted: true,
                status: 'approved',
                aiScore: 85,
                aiEligibleAmount: 500000,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            },
            {
                applicationId: `APP-${Date.now()}-2`,
                farmerId: userId,
                farmerEmail: userEmail,
                firstName: 'Rajesh',
                lastName: 'Kumar',
                aadharNo: '123456789012',
                panNo: 'ABCDE1234F',
                fatherName: 'Ram Kumar',
                address: 'Village Shirdi, Tal. Rahata',
                city: 'Ahmednagar',
                state: 'maharashtra',
                pincode: '423109',
                landArea: '3.0',
                landOwnership: 'owned',
                soilType: 'sandy',
                primaryCrop: 'rice',
                secondaryCrop: 'pulse',
                irrigationType: 'canal',
                soilQuality: 'excellent',
                phLevel: '6.8',
                rainfall: '900',
                temperature: '25',
                naturalDisasters: 'flood',
                annualIncome: '350000',
                existingDebts: '50000',
                bankName: 'HDFC Bank',
                loanAmount: '300000',
                loanPeriod: '18',
                purpose: 'seeds',
                pmKisan: true,
                pradhanMantriKrishi: true,
                other: '',
                termsAccepted: true,
                status: 'pending',
                aiScore: null,
                aiEligibleAmount: null,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            },
        ]
    } else if (userName === 'Priya Sharma') {
        return [
            {
                applicationId: `APP-${Date.now()}-3`,
                farmerId: userId,
                farmerEmail: userEmail,
                firstName: 'Priya',
                lastName: 'Sharma',
                aadharNo: '987654321098',
                panNo: 'PQRST5678U',
                fatherName: 'Vijay Sharma',
                address: 'Village Ludhiana, Tehsil Ludhiana',
                city: 'Ludhiana',
                state: 'punjab',
                pincode: '141001',
                landArea: '8.0',
                landOwnership: 'owned',
                soilType: 'loamy',
                primaryCrop: 'wheat',
                secondaryCrop: 'rice',
                irrigationType: 'tube-well',
                soilQuality: 'excellent',
                phLevel: '7.5',
                rainfall: '600',
                temperature: '25',
                naturalDisasters: 'none',
                annualIncome: '800000',
                existingDebts: '200000',
                bankName: 'Punjab National Bank',
                loanAmount: '750000',
                loanPeriod: '36',
                purpose: 'equipment',
                pmKisan: true,
                pradhanMantriKrishi: true,
                other: '',
                termsAccepted: true,
                status: 'approved',
                aiScore: 92,
                aiEligibleAmount: 750000,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            },
        ]
    }
    return [] // New User gets no applications
}

export default function DemoLoginPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const createDemoData = async (userId: string, userEmail: string, userName: string) => {
        const applications = getDemoApplications(userId, userEmail, userName)

        for (const app of applications) {
            await addDoc(collection(db, 'loan_applications'), app)
        }
    }

    const checkAndCreateDemoData = async (userId: string, userEmail: string, userName: string) => {
        // Check if user already has applications
        const { getDocs, query: firestoreQuery, where, collection: firestoreCollection } = await import('firebase/firestore')
        const appsQuery = firestoreQuery(
            firestoreCollection(db, 'loan_applications'),
            where('farmerId', '==', userId)
        )
        const appsSnapshot = await getDocs(appsQuery)

        // Only create demo data if user has no applications
        if (appsSnapshot.empty && userName !== 'New User') {
            setSuccess(`Adding sample loan applications...`)
            await createDemoData(userId, userEmail, userName)
        }
    }

    const handleDemoLogin = async (account: typeof demoAccounts[0]) => {
        setLoading(true)
        setError('')
        setSuccess('')

        try {
            // Try to sign in first
            const userCredential = await signInWithEmailAndPassword(auth, account.email, account.password)
            setSuccess(`Logged in as ${account.name}! Checking for demo data...`)

            // Check if we need to add demo data for existing account
            await checkAndCreateDemoData(userCredential.user.uid, account.email, account.name)

            setSuccess(`Ready! Redirecting to dashboard...`)
            setTimeout(() => router.push('/dashboard'), 800)
        } catch (err: any) {
            // If account doesn't exist, create it
            if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found') {
                try {
                    setSuccess(`Creating demo account for ${account.name}...`)
                    const userCredential = await createUserWithEmailAndPassword(auth, account.email, account.password)

                    // Create user profile in Firestore
                    await setDoc(doc(db, 'farmers', userCredential.user.uid), {
                        uid: userCredential.user.uid,
                        email: account.email,
                        name: account.name,
                        role: 'farmer',
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    })

                    setSuccess(`Adding sample loan applications...`)

                    // Create demo loan applications
                    await createDemoData(userCredential.user.uid, account.email, account.name)

                    setSuccess(`Account created with sample data! Logging in...`)
                    setTimeout(() => router.push('/dashboard'), 1500)
                } catch (createErr: any) {
                    console.error('Error creating demo account:', createErr)
                    setError(`Failed to create demo account: ${createErr.message}`)
                    setLoading(false)
                }
            } else {
                console.error('Demo login error:', err)
                setError(`Login failed: ${err.message}`)
                setLoading(false)
            }
        }
    }

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <div className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 flex flex-col justify-center">
                <div className="max-w-3xl mx-auto w-full">
                    {/* Header */}
                    <div className="mb-8 sm:mb-10">
                        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-green-700 font-medium text-sm sm:text-base mb-6 sm:mb-8">
                            <ArrowLeft size={18} />
                            Back to Home
                        </Link>
                        <div className="space-y-2 sm:space-y-3">
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground">
                                🎭 Demo Login
                            </h1>
                            <p className="text-sm sm:text-base text-muted-foreground">
                                Click any account to login instantly. Sample data will be created automatically!
                            </p>
                        </div>
                    </div>

                    {/* Success Message */}
                    {success && (
                        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-sm text-green-800 font-medium flex items-center gap-2">
                                <Loader size={16} className="animate-spin" />
                                {success}
                            </p>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-800">{error}</p>
                        </div>
                    )}

                    {/* Demo Accounts */}
                    <div className="space-y-4 mb-8">
                        {demoAccounts.map((account, index) => (
                            <button
                                key={index}
                                onClick={() => handleDemoLogin(account)}
                                disabled={loading}
                                className="w-full card-primary hover:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed text-left"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <User size={24} className="text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-lg font-serif font-bold text-foreground">
                                                {account.name}
                                            </h3>
                                            <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                                                {account.badge}
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground mb-2">
                                            {account.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 text-xs">
                                            <span className="px-2 py-1 bg-background border border-border rounded">
                                                📧 {account.email}
                                            </span>
                                            <span className="px-2 py-1 bg-background border border-border rounded">
                                                🔑 {account.password}
                                            </span>
                                        </div>
                                    </div>
                                    {loading ? (
                                        <Loader size={20} className="animate-spin text-primary flex-shrink-0" />
                                    ) : (
                                        <div className="text-primary flex-shrink-0 text-xl">→</div>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Regular Login Link */}
                    <div className="text-center pt-6 border-t border-border">
                        <p className="text-sm text-muted-foreground mb-4">
                            Want to create your own account?
                        </p>
                        <Link href="/auth/login" className="btn-outline inline-flex">
                            Go to Regular Login
                        </Link>
                    </div>

                    {/* Info Box */}
                    <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-serif font-bold text-blue-900 mb-2">ℹ️ About Demo Accounts</h4>
                        <ul className="text-sm text-blue-800 space-y-1">
                            <li>• Click any account card to login instantly</li>
                            <li>• Demo accounts are created automatically with sample data</li>
                            <li>• Rajesh Kumar: 2 applications (1 approved, 1 pending)</li>
                            <li>• Priya Sharma: 1 application (approved)</li>
                            <li>• New User: Empty state for testing</li>
                        </ul>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}

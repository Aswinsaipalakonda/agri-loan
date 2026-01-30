# 🚀 Quick Setup Guide

Get your Smart Agri-Loan application running in 5 minutes!

---

## ⚡ Prerequisites

- ✅ Node.js 18+ installed
- ✅ Firebase account (free tier works)
- ✅ Code editor (VS Code recommended)

---

## 📦 Step 1: Install Dependencies

```bash
npm install
```

---

## 🔥 Step 2: Firebase Setup (5 minutes)

### 2.1 Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click **"Add project"**
3. Name: `agri-loan` → Click **"Continue"**
4. Disable Google Analytics → Click **"Create project"**

### 2.2 Enable Authentication

1. Click **"Authentication"** → **"Get started"**
2. Click **"Email/Password"** → Enable → **"Save"**

### 2.3 Create Firestore Database

1. Click **"Firestore Database"** → **"Create database"**
2. Select **"Start in test mode"** → **"Next"**
3. Choose location → **"Enable"**

### 2.4 Enable Storage

1. Click **"Storage"** → **"Get started"**
2. **"Start in test mode"** → **"Done"**

### 2.5 Get Config

1. Click ⚙️ **"Project settings"**
2. Scroll to **"Your apps"** → Click **Web icon** `</>`
3. App name: `Smart Agri Loan` → **"Register app"**
4. **Copy the config values**

---

## 🔐 Step 3: Environment Variables

Create `.env.local` file in root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

**Replace** `your_*` with actual values from Firebase config.

---

## 🚀 Step 4: Run Development Server

```bash
npm run dev
```

Open: **http://localhost:3000**

---

## 🎭 Step 5: Try Demo Login

1. Go to: **http://localhost:3000/auth/demo**
2. Click any demo account
3. Account will be created automatically!
4. Explore the dashboard

---

## ✅ You're Done!

Your application is now running with:
- ✅ Firebase Authentication
- ✅ Firestore Database
- ✅ Demo accounts
- ✅ Full functionality

---

## 🎯 Next Steps

### Create Your Own Account
1. Go to: http://localhost:3000/auth/login
2. Click "Sign Up"
3. Enter your details
4. Start applying for loans!

### Apply for a Loan
1. Login to your account
2. Click "Apply for Loan"
3. Fill the 10-step form
4. Submit and track your application

---

## 🐛 Troubleshooting

### "Firebase error: auth/invalid-api-key"
- ❌ `.env.local` file missing or incorrect
- ✅ Create `.env.local` with correct Firebase credentials
- ✅ Restart dev server: `npm run dev`

### "Module not found" errors
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### Demo login not working
- ✅ Check Firebase Authentication is enabled
- ✅ Check internet connection
- ✅ Check browser console for errors

---

## 📚 Full Documentation

See **README.md** for:
- Complete feature list
- Detailed Firebase setup
- Project structure
- Deployment guide
- API documentation

---

## 🆘 Need Help?

- 📖 Read: **README.md**
- 📖 Firebase Setup: **FIREBASE_SETUP.md**
- 📖 Demo Data: **DEMO_DATA_SETUP.md**
- 🐛 Issues: Create a GitHub issue

---

## 🎉 Happy Coding!

You're all set to develop and test the Smart Agri-Loan application!

**Demo Login:** http://localhost:3000/auth/demo

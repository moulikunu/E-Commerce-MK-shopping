# 🚀 Quick MongoDB Connection Guide

## Choose Your Option

### Option A: Local MongoDB (Easiest for Development)
### Option B: MongoDB Atlas (Cloud - Free)

---

## Option A: Local MongoDB Setup

### For Windows Users

#### 1. Download MongoDB
- Visit: https://www.mongodb.com/try/download/community
- Download the Windows MSI installer
- Run the installer and choose "Complete" installation

#### 2. Start MongoDB
Open Command Prompt as Administrator:
```bash
net start MongoDB
```

#### 3. Verify It's Running
```bash
sc query MongoDB
```

You should see "STATE: RUNNING"

#### 4. Test Connection
```bash
cd backend
npm run test-db
```

✅ If you see "MongoDB Connected Successfully!" - you're done!

---

### For macOS Users

#### 1. Install MongoDB using Homebrew
```bash
# Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community@7.0
```

#### 2. Start MongoDB
```bash
brew services start mongodb-community@7.0
```

#### 3. Verify It's Running
```bash
brew services list
```

Look for "mongodb-community" with status "started"

#### 4. Test Connection
```bash
cd backend
npm run test-db
```

✅ If you see "MongoDB Connected Successfully!" - you're done!

---

### For Linux Users (Ubuntu/Debian)

#### 1. Install MongoDB
```bash
# Import MongoDB GPG key
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | \
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update and install
sudo apt-get update
sudo apt-get install -y mongodb-org
```

#### 2. Start MongoDB
```bash
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### 3. Verify It's Running
```bash
sudo systemctl status mongod
```

You should see "active (running)"

#### 4. Test Connection
```bash
cd backend
npm run test-db
```

✅ If you see "MongoDB Connected Successfully!" - you're done!

---

## Option B: MongoDB Atlas (Cloud)

### Step 1: Create Free Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google
3. Verify your email

### Step 2: Create Free Cluster
1. Click "Build a Database"
2. Choose "FREE" (M0 Sandbox)
3. Select a cloud provider (AWS recommended)
4. Choose region closest to you
5. Name: "mk-shopping-zone"
6. Click "Create"

### Step 3: Create Database User
1. Click "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Username: `mkadmin`
4. Password: Click "Autogenerate Secure Password" (SAVE THIS!)
5. Privileges: "Read and write to any database"
6. Click "Add User"

### Step 4: Allow Network Access
1. Click "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere"
4. Click "Confirm"

### Step 5: Get Connection String
1. Click "Database" (left sidebar)
2. Click "Connect" button on your cluster
3. Choose "Connect your application"
4. Copy the connection string

Example:
```
mongodb+srv://mkadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Step 6: Update .env File
Open `backend/.env` and update:
```env
MONGO_URI=mongodb+srv://mkadmin:YOUR_PASSWORD_HERE@cluster0.xxxxx.mongodb.net/mk-shopping-zone?retryWrites=true&w=majority
```

Replace:
- `YOUR_PASSWORD_HERE` with your actual password
- `cluster0.xxxxx` with your actual cluster address

### Step 7: Test Connection
```bash
cd backend
npm run test-db
```

✅ If you see "MongoDB Connected Successfully!" - you're done!

---

## Test Your Connection

### Method 1: Run Test Script
```bash
cd backend
npm run test-db
```

### Method 2: Start Backend Server
```bash
cd backend
npm run dev
```

Look for:
```
Server running in development mode on port 5000
MongoDB Connected: localhost (or your cluster)
```

### Method 3: Test API
```bash
curl http://localhost:5000
```

Should return API information.

---

## Troubleshooting

### ❌ "ECONNREFUSED" Error

**Problem:** MongoDB is not running

**Solution:**
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### ❌ "Authentication failed" Error

**Problem:** Wrong username or password

**Solution:**
1. Check `.env` file
2. Verify username and password
3. For Atlas: Make sure you replaced `<password>` with actual password

### ❌ "getaddrinfo ENOTFOUND" Error

**Problem:** Can't reach MongoDB Atlas

**Solution:**
1. Check internet connection
2. Verify connection string in `.env`
3. Check if IP is whitelisted in Atlas

### ❌ Port 27017 Already in Use

**Problem:** Another process is using MongoDB port

**Solution:**
```bash
# Find and kill the process
# Windows
netstat -ano | findstr :27017

# macOS/Linux
lsof -i :27017
```

---

## Current Configuration

Your `.env` file is configured for **Local MongoDB**:
```env
MONGO_URI=mongodb://localhost:27017/mk-shopping-zone
```

To use **MongoDB Atlas**, update to:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mk-shopping-zone
```

---

## Quick Commands

### Test MongoDB Connection
```bash
npm run test-db
```

### Start Backend Server
```bash
npm run dev
```

### Check MongoDB Status

**Windows:**
```bash
sc query MongoDB
```

**macOS:**
```bash
brew services list
```

**Linux:**
```bash
sudo systemctl status mongod
```

---

## Next Steps After Connection

1. ✅ MongoDB connected
2. 🚀 Start backend: `npm run dev`
3. 🧪 Test registration endpoint
4. 🔗 Connect frontend to backend
5. 🎉 Start building features!

---

## Need More Help?

- **Detailed Setup:** See [MONGODB_SETUP.md](./MONGODB_SETUP.md)
- **Full Documentation:** See [README.md](./README.md)
- **Quick Start:** See [QUICK_START.md](./QUICK_START.md)

---

**Remember:** 
- Local MongoDB is easier for development
- MongoDB Atlas is better for production
- You can switch between them anytime by updating `.env`

# MongoDB Setup Guide

## Option 1: Local MongoDB (Recommended for Development)

### Windows

#### Step 1: Download MongoDB
1. Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Select:
   - Version: Latest (7.0 or higher)
   - Platform: Windows
   - Package: MSI
3. Click "Download"

#### Step 2: Install MongoDB
1. Run the downloaded `.msi` file
2. Choose "Complete" installation
3. Install MongoDB as a Service (check the box)
4. Install MongoDB Compass (optional GUI tool)
5. Click "Install"

#### Step 3: Verify Installation
Open Command Prompt and run:
```bash
mongod --version
```

#### Step 4: Start MongoDB Service
```bash
net start MongoDB
```

#### Step 5: Verify MongoDB is Running
```bash
# Check service status
sc query MongoDB

# Or connect using mongo shell
mongosh
```

### macOS

#### Step 1: Install using Homebrew
```bash
# Install Homebrew if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Tap MongoDB formula
brew tap mongodb/brew

# Install MongoDB
brew install mongodb-community@7.0
```

#### Step 2: Start MongoDB
```bash
# Start MongoDB service
brew services start mongodb-community@7.0

# Or run manually
mongod --config /usr/local/etc/mongod.conf
```

#### Step 3: Verify Installation
```bash
# Check if running
brew services list

# Connect to MongoDB
mongosh
```

### Linux (Ubuntu/Debian)

#### Step 1: Import MongoDB GPG Key
```bash
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | \
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg \
   --dearmor
```

#### Step 2: Add MongoDB Repository
```bash
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
```

#### Step 3: Install MongoDB
```bash
sudo apt-get update
sudo apt-get install -y mongodb-org
```

#### Step 4: Start MongoDB
```bash
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### Step 5: Verify Installation
```bash
sudo systemctl status mongod
mongosh
```

---

## Option 2: MongoDB Atlas (Cloud - Free Tier)

### Step 1: Create Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up with email or Google account
3. Verify your email

### Step 2: Create a Cluster
1. Click "Build a Database"
2. Choose "FREE" tier (M0 Sandbox)
3. Select a cloud provider (AWS, Google Cloud, or Azure)
4. Choose a region closest to you
5. Name your cluster (e.g., "mk-shopping-zone")
6. Click "Create"

### Step 3: Create Database User
1. Go to "Database Access" in left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `mkadmin` (or your choice)
5. Password: Generate a secure password (save it!)
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

### Step 4: Configure Network Access
1. Go to "Network Access" in left sidebar
2. Click "Add IP Address"
3. For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. For production: Add your specific IP address
5. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Database" in left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select "Node.js" and version "4.1 or later"
5. Copy the connection string

It will look like:
```
mongodb+srv://mkadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Step 6: Update Backend .env File
Replace `<password>` with your actual password:
```env
MONGO_URI=mongodb+srv://mkadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/mk-shopping-zone?retryWrites=true&w=majority
```

---

## Testing MongoDB Connection

### Step 1: Start Your Backend Server
```bash
cd backend
npm run dev
```

### Step 2: Check Console Output
You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost (or your Atlas cluster)
```

### Step 3: Test with MongoDB Compass (Optional)

#### For Local MongoDB:
1. Open MongoDB Compass
2. Connection string: `mongodb://localhost:27017`
3. Click "Connect"
4. You should see your databases

#### For MongoDB Atlas:
1. Open MongoDB Compass
2. Use the connection string from Atlas
3. Replace `<password>` with your password
4. Click "Connect"

---

## Troubleshooting

### Error: "MongoNetworkError: failed to connect"

**For Local MongoDB:**
```bash
# Windows - Check if service is running
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**For MongoDB Atlas:**
- Check your internet connection
- Verify IP address is whitelisted
- Check username and password are correct
- Ensure connection string is properly formatted

### Error: "Authentication failed"

**For Local MongoDB:**
- Local MongoDB doesn't require authentication by default
- Check your connection string: `mongodb://localhost:27017/mk-shopping-zone`

**For MongoDB Atlas:**
- Verify username and password
- Make sure you replaced `<password>` in connection string
- Check database user has correct permissions

### Error: "ECONNREFUSED"

**For Local MongoDB:**
```bash
# Check if MongoDB is running
# Windows
sc query MongoDB

# macOS
brew services list

# Linux
sudo systemctl status mongod
```

### Port Already in Use

If port 27017 is already in use:
```bash
# Find process using port
# Windows
netstat -ano | findstr :27017

# macOS/Linux
lsof -i :27017

# Kill the process or use different port
```

---

## Verify Database Connection

### Method 1: Check Server Logs
When you start the backend with `npm run dev`, you should see:
```
MongoDB Connected: localhost
```

### Method 2: Test API Endpoint
```bash
curl http://localhost:5000
```

Should return:
```json
{
  "message": "MK ShoppingZone API",
  "version": "1.0.0"
}
```

### Method 3: Register a Test User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

If successful, you'll get a response with user data and token.

---

## Current Configuration

Your backend is configured with:

**Local MongoDB (Default):**
```env
MONGO_URI=mongodb://localhost:27017/mk-shopping-zone
```

**To switch to MongoDB Atlas:**
1. Get your connection string from Atlas
2. Update `.env` file:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mk-shopping-zone
```
3. Restart the server

---

## Next Steps

1. ✅ Install MongoDB (Local or Atlas)
2. ✅ Start MongoDB service
3. ✅ Update `.env` if using Atlas
4. ✅ Start backend server: `npm run dev`
5. ✅ Verify connection in console
6. ✅ Test API endpoints

---

## Quick Commands Reference

### Windows
```bash
# Start MongoDB
net start MongoDB

# Stop MongoDB
net stop MongoDB

# Check status
sc query MongoDB
```

### macOS
```bash
# Start MongoDB
brew services start mongodb-community

# Stop MongoDB
brew services stop mongodb-community

# Check status
brew services list
```

### Linux
```bash
# Start MongoDB
sudo systemctl start mongod

# Stop MongoDB
sudo systemctl stop mongod

# Check status
sudo systemctl status mongod

# Enable auto-start
sudo systemctl enable mongod
```

---

**Need Help?** 
- MongoDB Documentation: https://docs.mongodb.com/
- MongoDB Atlas: https://docs.atlas.mongodb.com/
- Community Forums: https://www.mongodb.com/community/forums/

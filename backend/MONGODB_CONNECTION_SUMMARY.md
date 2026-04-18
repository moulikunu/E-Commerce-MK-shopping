# ✅ MongoDB Connection - Complete Guide

## 🎯 Quick Summary

You have **3 ways** to connect MongoDB:

1. **Test Connection** - `npm run test-db`
2. **Local MongoDB** - Install on your computer
3. **MongoDB Atlas** - Use cloud (free tier)

---

## 🚀 Fastest Way to Get Started

### Step 1: Test Current Connection
```bash
cd backend
npm run test-db
```

**If it works:** ✅ You're done! MongoDB is already connected.

**If it fails:** Continue to Step 2.

### Step 2: Choose Your Method

#### Option A: Local MongoDB (Recommended for Beginners)

**Windows:**
```bash
# Download from: https://www.mongodb.com/try/download/community
# Install and run:
net start MongoDB
```

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb-org
sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud - Free)

1. Sign up: https://www.mongodb.com/cloud/atlas/register
2. Create free cluster
3. Create database user
4. Get connection string
5. Update `.env` file

### Step 3: Verify Connection
```bash
npm run test-db
```

You should see: "✅ MongoDB Connected Successfully!"

---

## 📁 Files Created for You

1. **MONGODB_SETUP.md** - Detailed installation guide
2. **CONNECT_MONGODB.md** - Quick connection guide
3. **test-connection.js** - Connection test script
4. **.env** - Already configured for local MongoDB

---

## 🔧 Your Current Configuration

**File:** `backend/.env`
```env
MONGO_URI=mongodb://localhost:27017/mk-shopping-zone
```

This is configured for **Local MongoDB** on your computer.

**To use MongoDB Atlas (Cloud):**
Update `.env` to:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mk-shopping-zone
```

---

## 🧪 Test Your Connection

### Method 1: Test Script (Recommended)
```bash
cd backend
npm run test-db
```

**Success Output:**
```
✅ MongoDB Connected Successfully!

📊 Connection Details:
   Host: localhost
   Database: mk-shopping-zone
   Port: 27017
   Ready State: Connected

🎉 Your MongoDB is ready to use!
```

### Method 2: Start Server
```bash
cd backend
npm run dev
```

**Success Output:**
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

### Method 3: Test API
```bash
curl http://localhost:5000
```

**Success Output:**
```json
{
  "message": "MK ShoppingZone API",
  "version": "1.0.0"
}
```

---

## 🐛 Common Issues & Solutions

### Issue 1: "ECONNREFUSED"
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

### Issue 2: "Authentication failed"
**Problem:** Wrong credentials

**Solution:**
- Check username/password in `.env`
- For Atlas: Verify database user exists
- Make sure you replaced `<password>` with actual password

### Issue 3: "Cannot connect to Atlas"
**Problem:** Network or configuration issue

**Solution:**
1. Check internet connection
2. Verify IP is whitelisted (0.0.0.0/0 for development)
3. Check connection string format
4. Ensure password doesn't contain special characters (or URL encode them)

### Issue 4: MongoDB not installed
**Problem:** MongoDB not found

**Solution:**
- **Windows:** Download from mongodb.com and install
- **macOS:** `brew install mongodb-community`
- **Linux:** `sudo apt-get install mongodb-org`
- **Or use MongoDB Atlas** (no installation needed)

---

## 📊 Connection Status Check

Run this command to check everything:
```bash
cd backend
npm run test-db
```

**What it checks:**
- ✅ Environment variables loaded
- ✅ Connection string format
- ✅ MongoDB reachable
- ✅ Database accessible
- ✅ Connection stable

---

## 🎓 Understanding the Connection

### Local MongoDB
```
mongodb://localhost:27017/mk-shopping-zone
```
- `mongodb://` - Protocol
- `localhost` - Your computer
- `27017` - Default MongoDB port
- `mk-shopping-zone` - Database name

### MongoDB Atlas
```
mongodb+srv://username:password@cluster.mongodb.net/mk-shopping-zone
```
- `mongodb+srv://` - Protocol with DNS seedlist
- `username:password` - Your credentials
- `cluster.mongodb.net` - Atlas cluster address
- `mk-shopping-zone` - Database name

---

## 📚 Documentation Reference

| Document | Purpose |
|----------|---------|
| **CONNECT_MONGODB.md** | Quick connection guide |
| **MONGODB_SETUP.md** | Detailed installation steps |
| **README.md** | Complete backend documentation |
| **QUICK_START.md** | 5-minute setup guide |

---

## ✅ Checklist

Before starting development, ensure:

- [ ] MongoDB is installed (Local) OR Atlas account created (Cloud)
- [ ] MongoDB service is running
- [ ] `.env` file has correct MONGO_URI
- [ ] Test connection passes: `npm run test-db`
- [ ] Backend server starts: `npm run dev`
- [ ] API responds: `curl http://localhost:5000`

---

## 🚀 Next Steps

Once MongoDB is connected:

1. ✅ Start backend server
   ```bash
   npm run dev
   ```

2. 🧪 Test user registration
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

3. 🔗 Connect frontend to backend

4. 🎉 Start building features!

---

## 💡 Pro Tips

1. **Use Local MongoDB for development** - Faster and easier to debug
2. **Use MongoDB Atlas for production** - Managed, scalable, and secure
3. **Keep .env file secure** - Never commit to git
4. **Test connection before coding** - Run `npm run test-db` first
5. **Use MongoDB Compass** - GUI tool for viewing data

---

## 🆘 Still Having Issues?

### Quick Diagnostics
```bash
# 1. Check if MongoDB is installed
mongod --version

# 2. Check if MongoDB is running
# Windows
sc query MongoDB

# macOS
brew services list

# Linux
sudo systemctl status mongod

# 3. Test connection
cd backend
npm run test-db

# 4. Check logs
npm run dev
```

### Get Help
- Read: [MONGODB_SETUP.md](./MONGODB_SETUP.md)
- Read: [CONNECT_MONGODB.md](./CONNECT_MONGODB.md)
- MongoDB Docs: https://docs.mongodb.com/
- Community: https://www.mongodb.com/community/forums/

---

**Status:** Ready to connect MongoDB
**Options:** Local or Atlas
**Test Command:** `npm run test-db`
**Start Server:** `npm run dev`

🎉 **You're all set! Choose your method and connect MongoDB!**

# 🚀 Quick Start - Full Stack Application

## Start Your Application in 3 Steps!

### Step 1: Start Backend Server

Open Terminal 1:
```bash
cd backend
npm run dev
```

✅ You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

### Step 2: Start Frontend Application

Open Terminal 2:
```bash
cd frontend
npm run dev
```

✅ You should see:
```
VITE ready in XXX ms
➜  Local:   http://localhost:5173/
```

### Step 3: Open Browser

Go to: **http://localhost:5173**

---

## 🧪 Test Your Application

### Test 1: Register a New User
1. Click "Sign Up" button
2. Fill in the form:
   - First Name: Test
   - Last Name: User
   - Email: test@example.com
   - Password: password123
3. Click "Create Account"
4. ✅ You should be logged in automatically!

### Test 2: Logout and Login
1. Click your name in the navbar
2. Click "Logout"
3. Click "Sign In"
4. Enter your credentials
5. ✅ You should be logged in!

### Test 3: Refresh Page
1. While logged in, refresh the page (F5)
2. ✅ You should stay logged in!

---

## 🎯 What's Running

| Service | URL | Status |
|---------|-----|--------|
| Backend API | http://localhost:5000 | ✅ Running |
| Frontend App | http://localhost:5173 | ✅ Running |
| MongoDB | localhost:27017 | ✅ Connected |

---

## 🐛 Quick Troubleshooting

### Backend won't start?
```bash
# Check if MongoDB is running
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Frontend won't start?
```bash
# Clear cache and restart
cd frontend
rm -rf node_modules/.vite
npm run dev
```

### Can't login?
1. Check backend terminal for errors
2. Open browser console (F12)
3. Look for error messages
4. Verify MongoDB is running

---

## 📚 Full Documentation

- **Frontend-Backend Connection**: See [FRONTEND_BACKEND_CONNECTION.md](./FRONTEND_BACKEND_CONNECTION.md)
- **Backend Setup**: See [backend/README.md](./backend/README.md)
- **MongoDB Setup**: See [backend/MONGODB_SETUP.md](./backend/MONGODB_SETUP.md)

---

## ✨ Features Available

✅ User Registration
✅ User Login
✅ Auto-login on Refresh
✅ Logout
✅ JWT Authentication
✅ Password Hashing
✅ MongoDB Storage
✅ Product Browsing
✅ Shopping Cart
✅ Product Search
✅ Category Filtering

---

**Status**: ✅ Ready to Use!
**Backend**: Running on port 5000
**Frontend**: Running on port 5173
**Database**: MongoDB Connected

🎉 **Your full-stack e-commerce app is live!**

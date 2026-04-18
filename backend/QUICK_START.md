# Backend Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install MongoDB

**Windows:**
1. Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Run installer
3. Start MongoDB service:
   ```bash
   net start MongoDB
   ```

**macOS (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install mongodb
sudo systemctl start mongod
```

### Step 2: Install Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment

The `.env` file is already created with default settings:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/mk-shopping-zone
JWT_SECRET=your_jwt_secret_key_change_this_in_production_12345
CLIENT_URL=http://localhost:5173
```

**For production, change JWT_SECRET to a secure random string!**

### Step 4: Start the Server

```bash
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

### Step 5: Test the API

Open your browser or use cURL:

```bash
# Test root endpoint
curl http://localhost:5000

# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

## ✅ Success!

Your backend is now running at `http://localhost:5000`

## 📡 Available Endpoints

- `GET /` - API info
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

## 🔧 Common Commands

```bash
# Start development server (with auto-reload)
npm run dev

# Start production server
npm start

# Check MongoDB status
# Windows
net start MongoDB

# macOS/Linux
brew services list  # or
sudo systemctl status mongod
```

## 🐛 Troubleshooting

### MongoDB not connecting?
1. Check if MongoDB is running
2. Verify MONGO_URI in `.env`
3. Check MongoDB logs

### Port 5000 already in use?
Change PORT in `.env` to another port (e.g., 5001)

### Dependencies not installing?
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## 📚 Next Steps

1. Read full [README.md](./README.md) for detailed documentation
2. Test all API endpoints
3. Connect frontend to backend
4. Add more features (products, orders, etc.)

---

**Need Help?** Check the main README.md for detailed documentation.

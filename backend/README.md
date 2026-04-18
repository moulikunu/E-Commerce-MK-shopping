# MK ShoppingZone Backend API

Backend API for the MK ShoppingZone E-commerce Platform built with Node.js, Express, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)

## ✨ Features

- User authentication (Register/Login)
- JWT-based authorization
- Password hashing with bcrypt
- MongoDB database integration
- RESTful API design
- CORS enabled
- Error handling middleware
- Input validation

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** - Package manager

## 🚀 Installation

### Step 1: Clone the repository (if not already done)

```bash
cd backend
```

### Step 2: Install dependencies

```bash
npm install
```

This will install:
- express
- mongoose
- cors
- bcryptjs
- jsonwebtoken
- dotenv
- nodemon (dev dependency)

## ⚙️ Configuration

### Step 1: Create environment file

Copy the example environment file:

```bash
cp .env.example .env
```

### Step 2: Configure MongoDB

**Option A: Local MongoDB**

1. Install MongoDB on your system
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```
3. Use the default connection string in `.env`:
   ```
   MONGO_URI=mongodb://localhost:27017/mk-shopping-zone
   ```

**Option B: MongoDB Atlas (Cloud)**

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `.env`:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mk-shopping-zone
   ```

### Step 3: Configure JWT Secret

Generate a secure random string for JWT_SECRET:

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Update in `.env`:
```
JWT_SECRET=your_generated_secret_here
```

## 🏃 Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Authentication Routes

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "role": "user",
    "token": "jwt_token_here"
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "role": "user",
    "token": "jwt_token_here"
  }
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "role": "user",
    "createdAt": "2026-04-06T...",
    "updatedAt": "2026-04-06T..."
  }
}
```

## 📁 Project Structure

```
backend/
│
├── config/
│   └── db.js              # MongoDB connection
│
├── models/
│   └── User.js            # User model schema
│
├── routes/
│   └── authRoutes.js      # Authentication routes
│
├── .env                   # Environment variables (not in git)
├── .env.example           # Example environment file
├── .gitignore            # Git ignore file
├── package.json          # Dependencies and scripts
├── server.js             # Main server file
└── README.md             # This file
```

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` or `production` |
| `PORT` | Server port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/mk-shopping-zone` |
| `JWT_SECRET` | Secret key for JWT | `your_secret_key` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5173` |

## 🧪 Testing the API

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Using Postman

1. Import the API endpoints
2. Set base URL: `http://localhost:5000`
3. Test each endpoint with sample data

## 🔧 Troubleshooting

### MongoDB Connection Issues

**Error: "MongoNetworkError: failed to connect"**
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network connectivity

**Error: "Authentication failed"**
- Check MongoDB username/password
- Verify database user permissions

### Port Already in Use

**Error: "EADDRINUSE: address already in use"**
```bash
# Find process using port 5000
# Windows
netstat -ano | findstr :5000

# macOS/Linux
lsof -i :5000

# Kill the process or change PORT in .env
```

## 📝 Next Steps

1. ✅ Backend setup complete
2. 🔄 Connect frontend to backend API
3. 📦 Add product management routes
4. 🛒 Implement cart functionality
5. 💳 Add payment integration
6. 📧 Email notifications
7. 🔍 Search and filtering
8. 📊 Admin dashboard

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

ISC

---

**Status**: ✅ Backend API Ready
**Version**: 1.0.0
**Last Updated**: April 6, 2026

# MK Shopping Zone - E-commerce Platform

A full-stack e-commerce application built with React, Node.js, Express, and MongoDB.

## 🚀 Features

- User authentication and authorization
- Product browsing and filtering
- Shopping cart functionality
- Responsive design with modern UI
- MongoDB database integration
- RESTful API backend

## 📁 Project Structure

```
├── frontend/          # React + Vite frontend application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context providers
│   │   ├── services/     # API services
│   │   └── data/         # Static data
│   └── public/           # Static assets
│
└── backend/           # Node.js + Express backend
    ├── models/        # MongoDB models
    ├── routes/        # API routes
    ├── config/        # Configuration files
    └── server.js      # Entry point
```

## 🛠️ Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- Shadcn/ui components
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn or bun

## 🔧 Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd E-commerece-Mk-shopping-zone
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB connection string
```

### 3. Frontend Setup
```bash
cd frontend
npm install

# Create .env file if needed
```

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

### Start Frontend Development Server
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

## 📝 Environment Variables

### Backend (.env)
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Cart
- `GET /api/cart/:userId` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/:userId/:productId` - Remove item from cart

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**moulikunu**
- Email: moulikunu33@gmail.com
- GitHub: [@moulikunu](https://github.com/moulikunu)

## 🙏 Acknowledgments

- Shadcn/ui for the beautiful UI components
- React community for excellent documentation
- MongoDB for the database solution

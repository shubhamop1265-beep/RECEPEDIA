# 🚀 Complete MERN Stack Setup Guide for Recipedia

## 📋 Overview

This guide will help you set up a complete MERN (MongoDB, Express.js, React, Node.js) stack application with authentication, recipe management, and database integration.

## 🎯 What We've Built

### Backend Features:
- ✅ **User Authentication** - JWT-based login/signup
- ✅ **Recipe Management** - Full CRUD operations
- ✅ **Contact Form** - Handle user inquiries
- ✅ **Feedback System** - Collect user feedback
- ✅ **Database Models** - User, Recipe, Contact, Feedback
- ✅ **Security** - Password hashing, validation, CORS
- ✅ **Admin Panel** - Manage all data

### Frontend Features:
- ✅ **Authentication UI** - Login/Signup forms
- ✅ **User Dashboard** - Personal account management
- ✅ **Recipe Management** - Add, view, delete recipes
- ✅ **Access Control** - Must be logged in to add recipes
- ✅ **Responsive Design** - Mobile-friendly interface

## 🛠️ Step-by-Step Setup Instructions

### Prerequisites Installation

#### 1. Install Node.js
- Download from: https://nodejs.org/
- Choose LTS version (recommended)
- Verify installation:
```bash
node --version
npm --version
```

#### 2. Install MongoDB

**Option A: MongoDB Community Server (Local)**
- Download from: https://www.mongodb.com/try/download/community
- Install and start MongoDB service

**Option B: MongoDB Atlas (Cloud) - Recommended**
- Sign up at: https://www.mongodb.com/atlas
- Create a free cluster
- Get connection string

#### 3. Install Git (if not already installed)
- Download from: https://git-scm.com/

### Backend Setup

#### Step 1: Navigate to Backend Directory
```bash
cd backend
```

#### Step 2: Install Dependencies
```bash
npm install
```

#### Step 3: Create Environment File
Create a `.env` file in the backend directory:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/recipedia
# For MongoDB Atlas, use: mongodb+srv://username:password@cluster.mongodb.net/recipedia

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production_12345
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CLIENT_URL=http://localhost:5173
```

#### Step 4: Start MongoDB

**For Local MongoDB:**
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**For MongoDB Atlas:**
- No local installation needed
- Use the connection string from Atlas dashboard

#### Step 5: Start Backend Server
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The backend will start on `http://localhost:5000`

### Frontend Setup

#### Step 1: Navigate to Root Directory
```bash
cd ..  # Go back to project root
```

#### Step 2: Install Frontend Dependencies
```bash
npm install
```

#### Step 3: Start Frontend Development Server
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🔧 Configuration Details

### Database Configuration

#### MongoDB Connection Options:

**1. Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/recipedia
```

**2. MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recipedia?retryWrites=true&w=majority
```

### Authentication Flow

#### User Registration:
1. User fills signup form
2. Frontend sends POST request to `/api/users/register`
3. Backend validates data, hashes password
4. User created in MongoDB
5. JWT token returned to frontend
6. Frontend stores token and updates UI

#### User Login:
1. User fills login form
2. Frontend sends POST request to `/api/users/login`
3. Backend validates credentials
4. JWT token returned if valid
5. Frontend stores token and redirects to dashboard

#### Recipe Access Control:
1. User clicks "Add Recipe"
2. Frontend checks if user is authenticated
3. If not authenticated: Show login form
4. If authenticated: Show recipe form
5. Recipe saved with user ID in MongoDB

## 📊 Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: "John Doe",
  email: "john@example.com",
  password: "hashed_password",
  role: "user", // or "admin"
  isActive: true,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Recipe Collection
```javascript
{
  _id: ObjectId,
  title: "Spicy Tandoori Chicken",
  description: "Delicious Indian chicken recipe...",
  category: "Indian",
  timeRequired: "45 mins",
  rating: 4.5,
  imageUrl: "https://example.com/image.jpg",
  ingredients: [
    { name: "Chicken", amount: "1 kg" },
    { name: "Yogurt", amount: "1 cup" }
  ],
  instructions: [
    { step: 1, description: "Marinate chicken..." },
    { step: 2, description: "Cook in oven..." }
  ],
  servings: 4,
  difficulty: "Medium",
  author: ObjectId, // Reference to User
  isPublic: true,
  likes: [ObjectId], // Array of User IDs
  views: 0,
  createdAt: Date,
  updatedAt: Date
}
```

### Contact Collection
```javascript
{
  _id: ObjectId,
  name: "Jane Smith",
  email: "jane@example.com",
  subject: "Question about recipes",
  message: "How do I save my favorite recipes?",
  status: "new", // new, read, replied, closed
  priority: "medium", // low, medium, high
  user: ObjectId, // Optional - if user is logged in
  createdAt: Date,
  updatedAt: Date
}
```

### Feedback Collection
```javascript
{
  _id: ObjectId,
  name: "Mike Johnson",
  email: "mike@example.com",
  rating: 5,
  message: "Great app! Love the recipe collection.",
  category: "compliment", // general, bug_report, feature_request, complaint, compliment
  status: "new", // new, reviewed, in_progress, resolved
  user: ObjectId, // Optional - if user is logged in
  recipe: ObjectId, // Optional - if feedback is about specific recipe
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Security Features

### Password Security:
- Passwords hashed with bcrypt
- Minimum 6 characters required
- Must contain uppercase, lowercase, and number

### JWT Authentication:
- Tokens expire after 7 days
- Secure secret key required
- Token included in Authorization header

### Input Validation:
- All inputs validated and sanitized
- Email format validation
- Required field validation
- Length limits on all text fields

### CORS Protection:
- Only allows requests from frontend URL
- Credentials included for authentication

## 🚀 Running the Application

### Development Mode:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Production Mode:

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
npm run build
npm run preview
```

## 🧪 Testing the Application

### 1. Test User Registration:
- Go to `http://localhost:5173`
- Click "Sign Up"
- Fill form with valid data
- Check MongoDB for new user

### 2. Test User Login:
- Use registered credentials
- Click "Login"
- Verify dashboard access
- Check JWT token in browser storage

### 3. Test Recipe Management:
- Login to account
- Click "Add Recipe"
- Fill recipe form
- Verify recipe appears in list
- Test delete functionality

### 4. Test Access Control:
- Logout from account
- Try to click "Add Recipe"
- Verify login form appears
- Login and verify recipe form appears

### 5. Test Contact/Feedback:
- Fill contact form
- Submit feedback
- Check MongoDB for new entries

## 🔍 API Testing

### Using Postman or curl:

**Register User:**
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"Test123"}'
```

**Login User:**
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'
```

**Get Recipes (with token):**
```bash
curl -X GET http://localhost:5000/api/recipes \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🐛 Troubleshooting

### Common Issues:

**1. MongoDB Connection Error:**
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB port (default: 27017)

**2. JWT Token Error:**
- Check JWT_SECRET in `.env`
- Ensure token is included in Authorization header
- Verify token hasn't expired

**3. CORS Error:**
- Check CLIENT_URL in `.env`
- Ensure frontend URL matches CORS configuration

**4. Port Already in Use:**
- Change PORT in `.env` file
- Kill process using the port

**5. Frontend Not Connecting to Backend:**
- Check if backend is running on port 5000
- Verify API calls are pointing to correct URL
- Check browser console for errors

## 📱 Frontend Integration

The frontend needs to be updated to use the backend API. Here's what needs to be changed:

### 1. API Base URL:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### 2. Authentication Requests:
```javascript
// Login
const response = await fetch(`${API_BASE_URL}/users/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});

// Register
const response = await fetch(`${API_BASE_URL}/users/register`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, password })
});
```

### 3. Recipe Management:
```javascript
// Get recipes
const response = await fetch(`${API_BASE_URL}/recipes`, {
  headers: { 'Authorization': `Bearer ${token}` }
});

// Add recipe
const response = await fetch(`${API_BASE_URL}/recipes`, {
  method: 'POST',
  headers: { 
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(recipeData)
});
```

## 🎉 Success Checklist

- [ ] MongoDB running and connected
- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 5173
- [ ] User registration working
- [ ] User login working
- [ ] JWT tokens being generated and stored
- [ ] Recipe creation working (authenticated users only)
- [ ] Recipe deletion working
- [ ] Contact form submission working
- [ ] Feedback submission working
- [ ] Access control working (login required for recipes)
- [ ] Database storing all data correctly

## 🚀 Next Steps

1. **Deploy to Production:**
   - Use MongoDB Atlas for database
   - Deploy backend to Heroku/Railway/DigitalOcean
   - Deploy frontend to Vercel/Netlify

2. **Add More Features:**
   - Recipe search functionality
   - User profile pictures
   - Recipe categories management
   - Email notifications
   - Recipe sharing

3. **Enhance Security:**
   - Rate limiting
   - Input sanitization
   - HTTPS enforcement
   - Security headers

4. **Add Testing:**
   - Unit tests for controllers
   - Integration tests for API
   - Frontend component tests

## 📞 Support

If you encounter any issues:
1. Check the console logs for errors
2. Verify all environment variables are set
3. Ensure MongoDB is running
4. Check network connectivity
5. Review the API documentation in `/api/health`

Happy coding! 🎉

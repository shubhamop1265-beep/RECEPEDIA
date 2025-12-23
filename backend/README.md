# Recipedia Backend API

A complete MERN stack backend for the Recipedia recipe management application with MongoDB database integration.

## Features

- 🔐 **User Authentication** - JWT-based login/signup system
- 🍳 **Recipe Management** - CRUD operations for recipes
- 📝 **Contact Form** - Handle user inquiries
- 💬 **Feedback System** - Collect user feedback and ratings
- 🛡️ **Security** - Password hashing, input validation, CORS protection
- 📊 **Admin Panel** - Manage contacts, feedback, and users
- 🔍 **Search & Filter** - Recipe search and category filtering

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

## Installation & Setup

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Environment Configuration

Create a `.env` file in the backend directory:

```bash
# Copy the example file
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/recipedia

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CLIENT_URL=http://localhost:5173
```

### Step 3: Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# Start MongoDB service
net start MongoDB

# Or start MongoDB manually
mongod
```

**macOS (with Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### Step 4: Run the Application

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/me` - Get current user (Protected)
- `PUT /api/users/profile` - Update profile (Protected)
- `PUT /api/users/change-password` - Change password (Protected)

### Recipes
- `GET /api/recipes` - Get all recipes (Public/Private)
- `GET /api/recipes/:id` - Get single recipe (Public/Private)
- `POST /api/recipes` - Create recipe (Protected)
- `PUT /api/recipes/:id` - Update recipe (Protected)
- `DELETE /api/recipes/:id` - Delete recipe (Protected)
- `PUT /api/recipes/:id/like` - Like/Unlike recipe (Protected)
- `GET /api/recipes/my-recipes` - Get user's recipes (Protected)

### Contact
- `POST /api/contact` - Submit contact form (Public)
- `GET /api/contact` - Get all contacts (Admin)
- `GET /api/contact/:id` - Get single contact (Admin)
- `PUT /api/contact/:id` - Update contact (Admin)
- `DELETE /api/contact/:id` - Delete contact (Admin)

### Feedback
- `POST /api/feedback` - Submit feedback (Public)
- `GET /api/feedback` - Get all feedback (Admin)
- `GET /api/feedback/:id` - Get single feedback (Admin)
- `PUT /api/feedback/:id` - Update feedback (Admin)
- `DELETE /api/feedback/:id` - Delete feedback (Admin)
- `GET /api/feedback/stats` - Get feedback statistics (Admin)

## Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: 'user', 'admin'),
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Recipe Model
```javascript
{
  title: String (required),
  description: String (required),
  category: String (required, enum),
  timeRequired: String (required),
  rating: Number (required, 1-5),
  imageUrl: String,
  ingredients: Array,
  instructions: Array,
  servings: Number,
  difficulty: String (enum: 'Easy', 'Medium', 'Hard'),
  author: ObjectId (ref: User),
  isPublic: Boolean,
  likes: Array (ref: User),
  views: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Contact Model
```javascript
{
  name: String (required),
  email: String (required),
  subject: String (required),
  message: String (required),
  status: String (enum: 'new', 'read', 'replied', 'closed'),
  priority: String (enum: 'low', 'medium', 'high'),
  user: ObjectId (ref: User, optional),
  createdAt: Date,
  updatedAt: Date
}
```

### Feedback Model
```javascript
{
  name: String (required),
  email: String (required),
  rating: Number (required, 1-5),
  message: String (required),
  category: String (enum: 'general', 'bug_report', 'feature_request', 'complaint', 'compliment'),
  status: String (enum: 'new', 'reviewed', 'in_progress', 'resolved'),
  user: ObjectId (ref: User, optional),
  recipe: ObjectId (ref: Recipe, optional),
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Error Handling

All API responses follow this format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ ... ] // Validation errors if any
}
```

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS protection
- Rate limiting (can be added)
- SQL injection protection (MongoDB)
- XSS protection

## Development

### Project Structure
```
backend/
├── config/
│   └── database.js
├── controllers/
│   ├── userController.js
│   ├── recipeController.js
│   ├── contactController.js
│   └── feedbackController.js
├── middleware/
│   ├── auth.js
│   └── validation.js
├── models/
│   ├── User.js
│   ├── Recipe.js
│   ├── Contact.js
│   └── Feedback.js
├── routes/
│   ├── userRoutes.js
│   ├── recipeRoutes.js
│   ├── contactRoutes.js
│   └── feedbackRoutes.js
├── .env
├── package.json
└── server.js
```

### Adding New Features

1. Create model in `models/` directory
2. Create controller in `controllers/` directory
3. Create routes in `routes/` directory
4. Add validation rules in `middleware/validation.js`
5. Update main server file to include new routes

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify MongoDB port (default: 27017)

2. **JWT Token Error**
   - Check JWT_SECRET in `.env`
   - Ensure token is included in Authorization header
   - Verify token hasn't expired

3. **CORS Error**
   - Check CLIENT_URL in `.env`
   - Ensure frontend URL matches CORS configuration

4. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill process using the port: `lsof -ti:5000 | xargs kill -9`

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use a strong JWT_SECRET
3. Use MongoDB Atlas or production MongoDB instance
4. Set up proper CORS origins
5. Add rate limiting
6. Use HTTPS
7. Set up monitoring and logging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

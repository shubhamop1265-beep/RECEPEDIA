import React, { useState } from 'react';
import {
  Menu, X, Search, User, BookOpen, Utensils, Mail, Info, Feather, PlusCircle, MessageCircle, MapPin, Star,
  Facebook, Instagram, Twitter, ChevronRight, Clock, ChefHat, Trash2, LogIn, UserPlus, LogOut, Settings
} from 'lucide-react';
import './App.css';
import About from './About';
import Contact from './Contact';

// --- Initial Recipe Data ---
const INITIAL_RECIPES = [
  {
    id: 1,
    title: "Spicy Tandoori",
    description: "Authentic Indian tandoori flavors marinated perfectly and grilled to smoky perfection.",
    imageUrl: "https://placehold.co/400x300/e53935/ffffff?text=Tandoori",
    rating: 4.8,
    timeRequired: "45 mins",
    category: "Indian"
  },
  {
    id: 2,
    title: "Creamy Pesto Pasta",
    description: "A quick and delicious creamy pasta dish with fresh basil pesto and sun-dried tomatoes.",
    imageUrl: "https://placehold.co/400x300/ff7043/ffffff?text=Pesto+Pasta",
    rating: 4.5,
    timeRequired: "25 mins",
    category: "Italian"
  },
  {
    id: 3,
    title: "Vegan Chocolate Cake",
    description: "Rich, moist, and utterly decadent chocolate cake, 100% plant-based and dairy-free.",
    imageUrl: "https://placehold.co/400x300/1e1e1e/ffffff?text=Chocolate+Cake",
    rating: 4.9,
    timeRequired: "60 mins",
    category: "Dessert"
  },
  {
    id: 4,
    title: "Classic Ramen Bowl",
    description: "Slurpable noodles in a rich, savory broth, topped with soft egg and tender pork belly.",
    imageUrl: "https://placehold.co/400x300/f57c00/ffffff?text=Ramen+Bowl",
    rating: 4.7,
    timeRequired: "30 mins",
    category: "Japanese"
  },
];

const FEATURES = [
  { icon: Feather, title: "Curated Collections", description: "Discover unique recipes grouped by theme, cuisine, or dietary needs." },
  { icon: Utensils, title: "Cooking Guides", description: "Step-by-step instructions and video tips for beginners and experts alike." },
  { icon: MessageCircle, title: "Community Feedback", description: "Read and share reviews, tips, and personal twists on every recipe." },
  { icon: PlusCircle, title: "Share Your Dishes", description: "Easily upload and publish your own culinary creations with the world." },
];

// Helper Component for Star Rating (using Lucide icons)
const RatingStars = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const stars = [];
  for (let i = 0; i < 5; i++) {
    const isFilled = i < fullStars;
    stars.push(
      <Star
        key={i}
        className="icon"
        style={{ width: '16px', height: '16px' }}
        fill={isFilled ? 'var(--recipedia-orange)' : 'none'}
      />
    );
  }
  return <div className="rating-stars-container">{stars}</div>;
};

// Main App Component
const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [recipes, setRecipes] = useState(INITIAL_RECIPES);
  const [showRecipeForm, setShowRecipeForm] = useState(false);
  const [activeTab, setActiveTab] = useState('view'); // 'view' or 'manage'
  
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState(false);

  // Recipe form handler
  const handleRecipeSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const imageUrl = formData.get('imageUrl');
    
    const newRecipe = {
      id: Date.now(), // Simple ID generation
      title: formData.get('title'),
      description: formData.get('description'),
      imageUrl: imageUrl && imageUrl.trim() !== '' ? imageUrl : 'https://placehold.co/400x300/FF7043/ffffff?text=Recipe+Image',
      rating: parseFloat(formData.get('rating')),
      timeRequired: formData.get('timeRequired'),
      category: formData.get('category')
    };
    
    setRecipes([newRecipe, ...recipes]);
    setShowRecipeForm(false);
    e.target.reset();
    console.log('Recipe added:', newRecipe);
  };

  // Delete recipe handler
  const handleDeleteRecipe = (recipeId) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      setRecipes(recipes.filter(recipe => recipe.id !== recipeId));
      console.log('Recipe deleted:', recipeId);
    }
  };

  // Authentication handlers
  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simple validation (in real app, this would be API call)
    if (email && password) {
      const user = {
        id: Date.now(),
        email: email,
        name: email.split('@')[0], // Simple name extraction
        joinDate: new Date().toLocaleDateString()
      };
      
      setIsAuthenticated(true);
      setCurrentUser(user);
      setShowLoginForm(false);
      console.log('User logged in:', user);
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validation
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    if (name && email && password) {
      const user = {
        id: Date.now(),
        name: name,
        email: email,
        joinDate: new Date().toLocaleDateString()
      };
      
      setIsAuthenticated(true);
      setCurrentUser(user);
      setShowSignupForm(false);
      console.log('User signed up:', user);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentPage('home');
    console.log('User logged out');
  };

  const handleAddRecipeClick = () => {
    if (!isAuthenticated) {
      setShowLoginForm(true);
      return;
    }
    setShowRecipeForm(true);
  };

  // Navigation handler function
  const handleNavigation = (page, target) => {
    setCurrentPage(page);
    setIsMenuOpen(false); // Close mobile menu after navigation
    
    // Allow home page section scroll after state change
    if (page === 'home') {
      setTimeout(() => {
        const section = document.getElementById(target);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50); 
    }
  };

  // Reusable Nav Item component
  const NavItem = ({ Icon, label, className = "nav-link" }) => {
    const target = label.toLowerCase().replace(/\s/g, '-');
    
    // Determine the page slug for routing
    const page = {
      'About Us': 'about',
      'Contact Us': 'contact',
      'Recipes': 'recipes',
      'Features': 'home',
      'Dashboard': 'dashboard',
    }[label] || 'home';

    const handleClick = (e) => {
      e.preventDefault();
      handleNavigation(page, target);
    };

    return (
      <a 
        href={page === 'home' ? `#${target}` : '#'} 
        className={className}
        onClick={handleClick}
      >
      {Icon && <Icon size={20} className="icon" style={{ marginRight: '5px' }} />}
      {label}
    </a>
  );
  };

  // Recipe Form Component
  const RecipeForm = () => (
    <div className="recipe-form-overlay">
      <div className="recipe-form-container">
        <div className="recipe-form-header">
          <h2>Add Your Recipe</h2>
          <button 
            className="close-form-btn"
            onClick={() => setShowRecipeForm(false)}
          >
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleRecipeSubmit} className="recipe-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">Recipe Name *</label>
              <input 
                type="text" 
                id="title" 
                name="title" 
                required 
                placeholder="e.g., Spicy Tandoori Chicken"
              />
            </div>
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select id="category" name="category" required>
                <option value="">Select Category</option>
                <option value="Indian">Indian</option>
                <option value="Italian">Italian</option>
                <option value="Chinese">Chinese</option>
                <option value="Japanese">Japanese</option>
                <option value="Mexican">Mexican</option>
                <option value="American">American</option>
                <option value="Dessert">Dessert</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="timeRequired">Cooking Time *</label>
              <input 
                type="text" 
                id="timeRequired" 
                name="timeRequired" 
                required 
                placeholder="e.g., 45 mins, 1 hour 30 mins"
              />
            </div>
            <div className="form-group">
              <label htmlFor="rating">Rating (1-5) *</label>
              <input 
                type="number" 
                id="rating" 
                name="rating" 
                min="1" 
                max="5" 
                step="0.1"
                required 
                placeholder="4.5"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="imageUrl">Recipe Image</label>
            <input 
              type="url" 
              id="imageUrl" 
              name="imageUrl" 
              placeholder="https://example.com/recipe-image.jpg"
            />
            <small className="form-help-text">
              Enter a direct image URL (optional). If left empty, a placeholder image will be used.
            </small>
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Recipe Description *</label>
            <textarea 
              id="description" 
              name="description" 
              rows="4" 
              required 
              placeholder="Describe your delicious recipe..."
            ></textarea>
          </div>
          
          <div className="form-actions">
            <button type="button" onClick={() => setShowRecipeForm(false)} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-submit-recipe">
              <ChefHat size={20} style={{ marginRight: '8px' }} />
              Add Recipe
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // Login Form Component
  const LoginForm = () => (
    <div className="auth-form-overlay">
      <div className="auth-form-container">
        <div className="auth-form-header">
          <h2>Welcome Back!</h2>
          <button 
            className="close-form-btn"
            onClick={() => setShowLoginForm(false)}
          >
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label htmlFor="login-email">Email Address *</label>
            <input 
              type="email" 
              id="login-email" 
              name="email" 
              required 
              placeholder="your.email@example.com"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="login-password">Password *</label>
            <input 
              type="password" 
              id="login-password" 
              name="password" 
              required 
              placeholder="Enter your password"
            />
          </div>
          
          <div className="form-actions">
            <button type="button" onClick={() => setShowLoginForm(false)} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-login">
              <LogIn size={20} style={{ marginRight: '8px' }} />
              Login
            </button>
          </div>
          
          <div className="auth-switch">
            <p>Don't have an account? 
              <button 
                type="button" 
                className="switch-link"
                onClick={() => {
                  setShowLoginForm(false);
                  setShowSignupForm(true);
                }}
              >
                Sign up here
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );

  // Signup Form Component
  const SignupForm = () => (
    <div className="auth-form-overlay">
      <div className="auth-form-container">
        <div className="auth-form-header">
          <h2>Join Recipedia!</h2>
          <button 
            className="close-form-btn"
            onClick={() => setShowSignupForm(false)}
          >
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSignup} className="auth-form">
          <div className="form-group">
            <label htmlFor="signup-name">Full Name *</label>
            <input 
              type="text" 
              id="signup-name" 
              name="name" 
              required 
              placeholder="John Doe"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="signup-email">Email Address *</label>
            <input 
              type="email" 
              id="signup-email" 
              name="email" 
              required 
              placeholder="your.email@example.com"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="signup-password">Password *</label>
            <input 
              type="password" 
              id="signup-password" 
              name="password" 
              required 
              placeholder="Create a strong password"
              minLength="6"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="signup-confirm-password">Confirm Password *</label>
            <input 
              type="password" 
              id="signup-confirm-password" 
              name="confirmPassword" 
              required 
              placeholder="Confirm your password"
              minLength="6"
            />
          </div>
          
          <div className="form-actions">
            <button type="button" onClick={() => setShowSignupForm(false)} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-signup">
              <UserPlus size={20} style={{ marginRight: '8px' }} />
              Sign Up
            </button>
          </div>
          
          <div className="auth-switch">
            <p>Already have an account? 
              <button 
                type="button" 
                className="switch-link"
                onClick={() => {
                  setShowSignupForm(false);
                  setShowLoginForm(true);
                }}
              >
                Login here
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );

  // User Dashboard Component
  const UserDashboard = () => (
    <section className="dashboard-section">
      <div className="container">
        <div className="dashboard-header">
          <h1 className="section-header">
            Welcome, <span>{currentUser?.name}</span>!
          </h1>
          <button className="btn-logout" onClick={handleLogout}>
            <LogOut size={20} style={{ marginRight: '8px' }} />
            Logout
          </button>
        </div>
        
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-icon">
              <User size={40} />
            </div>
            <h3>Profile Information</h3>
            <div className="profile-info">
              <p><strong>Name:</strong> {currentUser?.name}</p>
              <p><strong>Email:</strong> {currentUser?.email}</p>
              <p><strong>Member Since:</strong> {currentUser?.joinDate}</p>
            </div>
          </div>
          
          <div className="dashboard-card">
            <div className="card-icon">
              <ChefHat size={40} />
            </div>
            <h3>My Recipes</h3>
            <p>You have contributed to our recipe collection!</p>
            <button 
              className="btn-dashboard-action"
              onClick={() => setCurrentPage('recipes')}
            >
              View My Recipes
            </button>
          </div>
          
          <div className="dashboard-card">
            <div className="card-icon">
              <PlusCircle size={40} />
            </div>
            <h3>Add New Recipe</h3>
            <p>Share your culinary creations with the community.</p>
            <button 
              className="btn-dashboard-action"
              onClick={() => setShowRecipeForm(true)}
            >
              Add Recipe
            </button>
          </div>
          
          <div className="dashboard-card">
            <div className="card-icon">
              <Settings size={40} />
            </div>
            <h3>Account Settings</h3>
            <p>Manage your account preferences and settings.</p>
            <button className="btn-dashboard-action">
              Settings
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="app-container">

      {/* --- 1. Navbar --- */}
      <nav className="navbar">
        <div className="container nav-content">
          {/* Logo */}
          <a 
            href="#" 
            className="logo" 
            onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}
          >
            RECIPEDIA
          </a>

          {/* Desktop Navigation */}
          <div className="nav-links">
            <NavItem label="Recipes" />
            <NavItem label="Features" />
            <NavItem label="About Us" />
            <NavItem label="Contact Us" />
            
            {/* Search Bar */}
            <div className="search-container">
              <input type="text" placeholder="Search recipes..." />
              <Search size={20} className="icon" />
            </div>

            {/* Auth/Account Group (Rightmost side) */}
            <div className="auth-group">
              {isAuthenticated ? (
                <>
                  <span className="user-welcome">Welcome, {currentUser?.name}</span>
                  <a 
                    href="#" 
                    className="btn-account"
                    onClick={(e) => { e.preventDefault(); setCurrentPage('dashboard'); }}
                  >
                    Dashboard
                  </a>
                  <button className="btn-logout-nav" onClick={handleLogout}>
                    <LogOut size={16} />
                  </button>
                </>
              ) : (
                <>
                  <button 
                    className="btn-auth-outline"
                    onClick={() => setShowLoginForm(true)}
                  >
                    Login
                  </button>
                  <button 
                    className="btn-account"
                    onClick={() => setShowSignupForm(true)}
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} color={isMenuOpen ? "var(--recipedia-red)" : "var(--text-dark)"} /> : <Menu size={28} />}
          </button>
        </div>
        
        {/* Mobile Menu Panel */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <NavItem label="Recipes" className="mobile-menu-link" />
          <NavItem label="Features" className="mobile-menu-link" />
          <NavItem label="About Us" className="mobile-menu-link" />
          <NavItem label="Contact Us" className="mobile-menu-link" />
          <NavItem label="Login/Signup" className="mobile-menu-link" />
          <NavItem label="Account" className="mobile-menu-link" />
        </div>
      </nav>

      <main>
        {/* Conditional rendering based on current page */}
        {currentPage === 'home' && (
          <>
        {/* --- 2. & 3. Hero Section (Background Image, Content, and Buttons) --- */}
        <section id="hero" className="hero-section">
          <div className="hero-overlay"></div>
          
          <div className="hero-content">
            <h1>Your Daily Dose of Deliciousness</h1>
            <p>
              Recipedia is where food lovers discover, create, and share the best recipes from around the world.
            </p>
            
            <div className="hero-buttons">
                  <button 
                    className="btn-primary"
                    onClick={handleAddRecipeClick}
                  >
                <PlusCircle size={20} className="icon" />
                Add Recipe
              </button>
              <button className="btn-secondary">
                <Utensils size={20} className="icon" />
                Start Cooking
              </button>
            </div>
          </div>
        </section>

        {/* --- 4. Features Section --- */}
        <section id="features" className="section-padding">
          <div className="container">
            <h2 className="section-header">
              Why Foodies <span>Choose Us</span>
            </h2>
            <div className="features-grid">
              {FEATURES.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="icon-container">
                    <feature.icon size={40} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- 5. Recipe Cards Section --- */}
        <section id="recipes" className="section-padding recipes-section">
          <div className="container">
            <h2 className="section-header">
              Must-Try <span>Recipes</span>
            </h2>
            <div className="recipes-grid">
                  {recipes.slice(0, 4).map((recipe) => (
                <div key={recipe.id} className="recipe-card">
                  <img src={recipe.imageUrl} alt={recipe.title} />
                  <div className="recipe-card-content">
                        <div className="recipe-header">
                    <h3>{recipe.title}</h3>
                          <span className="recipe-category">{recipe.category}</span>
                        </div>
                        <div className="recipe-meta">
                    <div className="rating-stars-container">
                      <RatingStars rating={recipe.rating} />
                      <span className="rating-text">({recipe.rating})</span>
                          </div>
                          <div className="cooking-time">
                            <Clock size={16} className="icon" />
                            <span>{recipe.timeRequired}</span>
                          </div>
                    </div>
                    <p>{recipe.description}</p>
                        <button className="btn-start-cooking">
                          <ChefHat size={18} style={{ marginRight: '8px' }} />
                          Start Cooking
                    </button>
                  </div>
                </div>
              ))}
            </div>
                <div className="view-all-recipes">
                  <button 
                    className="btn-view-all"
                    onClick={() => setCurrentPage('recipes')}
                  >
                    View All Recipes <ChevronRight size={18} style={{ marginLeft: '8px' }} />
                  </button>
            </div>
          </div>
        </section>

        {/* --- 6. Feedback Form --- */}
        <section id="feedback" className="section-padding feedback-section">
          <div className="container">
            <h2 className="section-header">
              Share Your <span>Feedback</span>
            </h2>
            <div className="feedback-form-container">
              <form onSubmit={(e) => { e.preventDefault(); console.log('Feedback submitted!'); }}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" required placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required placeholder="your.email@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Your Feedback</label>
                  <textarea id="message" name="message" rows="4" required placeholder="What can we do better?"></textarea>
                </div>
                <button type="submit" className="btn-submit">Send Feedback</button>
              </form>
            </div>
          </div>
        </section>
          </>
        )}

        {/* Render About page */}
        {currentPage === 'about' && <About />}

        {/* Render Contact page */}
        {currentPage === 'contact' && <Contact setCurrentPage={setCurrentPage} />}

        {/* Render Recipes page */}
        {currentPage === 'recipes' && (
          <section className="recipes-page-section">
            <div className="container">
              <div className="recipes-page-header">
                <h1 className="section-header">
                  All <span>Recipes</span>
                </h1>
                <button 
                  className="btn-add-recipe"
                  onClick={handleAddRecipeClick}
                >
                  <PlusCircle size={20} style={{ marginRight: '8px' }} />
                  Add New Recipe
                </button>
              </div>
              
              {/* Recipe Tabs */}
              <div className="recipe-tabs">
                <button 
                  className={`tab-button ${activeTab === 'view' ? 'active' : ''}`}
                  onClick={() => setActiveTab('view')}
                >
                  <BookOpen size={18} style={{ marginRight: '8px' }} />
                  View Recipes
                </button>
                <button 
                  className={`tab-button ${activeTab === 'manage' ? 'active' : ''}`}
                  onClick={() => setActiveTab('manage')}
                >
                  <Trash2 size={18} style={{ marginRight: '8px' }} />
                  Manage Recipes
                </button>
              </div>
              
              {/* View Recipes Tab */}
              {activeTab === 'view' && (
                <div className="recipes-grid-full">
                  {recipes.map((recipe) => (
                    <div key={recipe.id} className="recipe-card-full">
                      <img src={recipe.imageUrl} alt={recipe.title} />
                      <div className="recipe-card-content">
                        <div className="recipe-header">
                          <h3>{recipe.title}</h3>
                          <span className="recipe-category">{recipe.category}</span>
                        </div>
                        <div className="recipe-meta">
                          <div className="rating-stars-container">
                            <RatingStars rating={recipe.rating} />
                            <span className="rating-text">({recipe.rating})</span>
                          </div>
                          <div className="cooking-time">
                            <Clock size={16} className="icon" />
                            <span>{recipe.timeRequired}</span>
                          </div>
                        </div>
                        <p>{recipe.description}</p>
                        <button className="btn-start-cooking">
                          <ChefHat size={18} style={{ marginRight: '8px' }} />
                          Start Cooking
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Manage Recipes Tab */}
              {activeTab === 'manage' && (
                <div className="manage-recipes-section">
                  <div className="manage-header">
                    <h3>Manage Your Recipes</h3>
                    <p>Click the delete button to remove recipes from your collection.</p>
                  </div>
                  <div className="recipes-grid-full">
                    {recipes.map((recipe) => (
                      <div key={recipe.id} className="recipe-card-manage">
                        <img src={recipe.imageUrl} alt={recipe.title} />
                        <div className="recipe-card-content">
                          <div className="recipe-header">
                            <h3>{recipe.title}</h3>
                            <span className="recipe-category">{recipe.category}</span>
                          </div>
                          <div className="recipe-meta">
                            <div className="rating-stars-container">
                              <RatingStars rating={recipe.rating} />
                              <span className="rating-text">({recipe.rating})</span>
                            </div>
                            <div className="cooking-time">
                              <Clock size={16} className="icon" />
                              <span>{recipe.timeRequired}</span>
                            </div>
                          </div>
                          <p>{recipe.description}</p>
                          <div className="manage-actions">
                            <button className="btn-start-cooking">
                              <ChefHat size={18} style={{ marginRight: '8px' }} />
                              Start Cooking
                            </button>
                            <button 
                              className="btn-delete-recipe"
                              onClick={() => handleDeleteRecipe(recipe.id)}
                            >
                              <Trash2 size={18} style={{ marginRight: '8px' }} />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Render Dashboard page */}
        {currentPage === 'dashboard' && isAuthenticated && <UserDashboard />}

        {/* Recipe Form Overlay */}
        {showRecipeForm && <RecipeForm />}

        {/* Auth Form Overlays */}
        {showLoginForm && <LoginForm />}
        {showSignupForm && <SignupForm />}
      </main>

      {/* --- 7. Footer --- */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            
            <div className="footer-column">
              <h4 style={{ color: 'var(--recipedia-red)' }}>RECIPEDIA</h4>
              <p>The ultimate destination for food inspiration and culinary creation.</p>
              <div className="social-icons">
                <a href="#"><Facebook size={20} /></a>
                <a href="#"><Instagram size={20} /></a>
                <a href="#"><Twitter size={20} /></a>
              </div>
            </div>
            
            <div className="footer-column">
              <h4>Navigation</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('home', 'recipes'); }}>All Recipes</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('home', 'features'); }}>Features</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('about', ''); }}>About Us</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('contact', ''); }}>Contact Us</a>
            </div>
            
            <div className="footer-column">
              <h4>Account</h4>
              <a href="#">Login / Register</a>
              <a href="#">My Profile</a>
              <a href="#">Submit Recipe</a>
              <a href="#">Order History</a>
            </div>

            <div className="footer-column contact-info">
              <h4>Contact & Address</h4>
              <p><MapPin size={16} className="icon" /> 123 Food Street, Culinary City, 54321</p>
              <p><Mail size={16} className="icon" /> support@recipedia.com</p>
            </div>
          </div>

          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Recipedia. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

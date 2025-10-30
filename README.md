# 🩺 MediMitra - Medicine Finder Application

**MediMitra - सेहत, एक क्लिक पर** (Health at One Click) is a comprehensive web application that helps users find medicines and locate nearby pharmacies with real-time inventory information.

## 🌟 Features

### 👥 For Users
- **🔍 Medicine Search**: Search for medicines across multiple pharmacies
- **📍 Store Locator**: Find nearby pharmacies with Google Maps integration
- **🛒 Shopping Cart**: Add medicines to cart and manage quantities
- **👤 User Dashboard**: Manage profile and view saved items
- **🌙 Dark/Light Theme**: Toggle between themes with persistent preferences
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### 🏪 For Pharmacy Owners
- **🏥 Pharmacy Registration**: Easy registration with location coordinates
- **📦 Inventory Management**: Add, update, and manage medicine inventory
- **📊 Pharmacy Dashboard**: Monitor stock levels and manage medicines
- **🔐 Secure Authentication**: JWT-based authentication system

## 🏗️ Project Structure

```
medicine-finder/
├── backend/                 # Node.js + Express API
│   ├── config/
│   │   └── db.js           # MongoDB connection configuration
│   ├── controllers/        # API route handlers
│   │   ├── locationController.js
│   │   ├── medicineController.js
│   │   ├── storeController.js
│   │   └── userController.js
│   ├── data/              # Sample data files
│   │   ├── medicines.js
│   │   └── stores.js
│   ├── middlewares/       # Authentication middleware
│   │   └── authMiddleware.js
│   ├── models/           # MongoDB schemas
│   │   ├── Medicine.js
│   │   ├── Store.js
│   │   └── User.js
│   ├── routes/           # API routes
│   │   ├── medicineRoutes.js
│   │   ├── storeRoutes.js
│   │   └── userRoutes.js
│   ├── seeder.js         # Database seeding script
│   ├── server.js         # Main server file
│   ├── package.json
│   └── package-lock.json
└── frontend/             # HTML + CSS + JavaScript
    ├── css/
    │   └── style.css     # Complete styling with dark/light themes
    ├── js/               # Frontend JavaScript logic
    │   ├── auth.js       # Authentication logic
    │   ├── cart-handler.js # Cart management
    │   ├── cart.js       # Cart page functionality
    │   ├── dashboard.js  # User dashboard
    │   ├── main.js       # Theme toggle & search
    │   ├── store-dashboard.js # Pharmacy dashboard
    │   ├── store.js      # Store search logic
    │   └── stores.js     # Store locator functionality
    ├── auth.html         # Login/Register page
    ├── cart.html         # Shopping cart page
    ├── index.html        # Homepage
    ├── medicines.html    # All medicines page
    ├── store-dashboard.html # Pharmacy dashboard
    ├── store-register.html  # Pharmacy registration
    ├── stores.html       # Store locator page
    └── user-dashboard.html # User dashboard
```

## 🚀 Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (MongoDB Atlas)
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Google Maps API** - Location services

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with CSS Variables
- **JavaScript (ES6+)** - Client-side logic
- **Bootstrap 5** - Responsive framework
- **Font Awesome** - Icons
- **Google Maps API** - Interactive maps

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB Atlas** account
- **Google Maps API** key
- **Modern web browser**

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd medicine-finder
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Environment Configuration
Create a `.env` file in the backend directory:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/medicine-finder?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 4. Database Setup
```bash
# Seed the database with sample data
node seeder.js
```

### 5. Start the Backend Server
```bash
npm start
# or for development
npm run dev
```

### 6. Frontend Setup
The frontend is static HTML/CSS/JS. Simply open `index.html` in a web browser or serve it using a local server.

## 🎯 API Endpoints

### User Routes (`/api/users`)
- `POST /register` - User registration
- `POST /login` - User login
- `GET /profile` - Get user profile (protected)

### Store Routes (`/api/stores`)
- `POST /register` - Pharmacy registration
- `POST /login` - Pharmacy login
- `GET /` - Get all stores
- `GET /nearby` - Find nearby stores
- `GET /:id` - Get store details

### Medicine Routes (`/api/medicines`)
- `GET /` - Get all medicines
- `GET /search` - Search medicines
- `POST /` - Add medicine (pharmacy only)
- `PUT /:id` - Update medicine (pharmacy only)
- `DELETE /:id` - Delete medicine (pharmacy only)

## 🎨 Key Features Explained

### 🌙 Theme System
- **CSS Variables**: Dynamic color switching
- **Local Storage**: Persistent theme preferences
- **Smooth Transitions**: Animated theme changes

### 🗺️ Location Services
- **Geospatial Queries**: MongoDB 2dsphere indexing
- **Google Maps Integration**: Interactive map display
- **Distance Calculations**: Find nearest pharmacies

### 🛒 Shopping Cart
- **Local Storage**: Persistent cart data
- **Real-time Updates**: Dynamic price calculations
- **Quantity Management**: Add/remove/update items

### 🔐 Authentication
- **JWT Tokens**: Secure session management
- **Password Hashing**: bcrypt encryption
- **Role-based Access**: User vs Pharmacy permissions

## 🎭 Team Structure

### Team Member 1: Frontend (UI/HTML & Core Structure)
- **Responsibility**: Visual design, HTML structure, CSS styling
- **Files**: All HTML files, `style.css`
- **Skills**: HTML5, CSS3, Bootstrap, Responsive Design

### Team Member 2: Frontend (Application Logic & User Experience)
- **Responsibility**: JavaScript logic, state management, cart functionality
- **Files**: All JavaScript files in `/js/` directory
- **Skills**: JavaScript ES6+, DOM manipulation, API integration

### Team Member 3: Backend (Server, Database & Core Logic)
- **Responsibility**: Server setup, authentication, API development
- **Files**: `server.js`, authentication controllers, middleware
- **Skills**: Node.js, Express.js, JWT, Security

### Team Member 4: Backend (Inventory, Geo-Search & Store Management)
- **Responsibility**: Inventory management, location services, store operations
- **Files**: Store/Medicine controllers, geospatial queries, data models
- **Skills**: MongoDB, Geospatial queries, Inventory systems

## 🚀 Usage

### For Users
1. **Browse Medicines**: Visit the homepage to search for medicines
2. **Find Stores**: Use the store locator to find nearby pharmacies
3. **Add to Cart**: Select medicines and add them to your cart
4. **Checkout**: Review your cart and proceed with the order

### For Pharmacy Owners
1. **Register**: Create a pharmacy account with location details
2. **Login**: Access your pharmacy dashboard
3. **Manage Inventory**: Add, update, or remove medicines
4. **Monitor Stock**: Track inventory levels and availability

## 🔧 Development

### Adding New Features
1. **Backend**: Add routes in `/routes/`, controllers in `/controllers/`
2. **Frontend**: Update HTML structure and add JavaScript logic
3. **Styling**: Modify CSS variables for consistent theming

### Database Operations
- **Seeding**: Run `node seeder.js` to populate sample data
- **Models**: Modify schemas in `/models/` directory
- **Queries**: Use Mongoose for database operations

## 🐛 Troubleshooting

### Common Issues
1. **MongoDB Connection**: Check Atlas cluster status and IP whitelist
2. **CORS Errors**: Ensure backend CORS is properly configured
3. **Theme Issues**: Clear localStorage and refresh the page
4. **Map Loading**: Verify Google Maps API key is valid

### Debug Mode
- Backend: Set `NODE_ENV=development` for detailed error logs
- Frontend: Use browser developer tools for debugging

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions, please contact the development team or create an issue in the repository.

---

**MediMitra - Making healthcare accessible and affordable for everyone through smart medicine discovery.** 🏥💊# medimitra

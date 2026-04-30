# RecipeNest – Chef Portal 🍛

**RecipeNest** is a full-stack web application for Nepali chefs to showcase their authentic recipes and culinary heritage. Built with React, Node.js/Express, and SQLite.

---

## 🚀 Features

### Public Features
- **Chef Listing** — Browse all approved Nepali chefs with profiles
- **Chef Profile Pages** — Detailed chef information with recipe portfolios
- **Recipe Portfolio** — Search, filter, and sort recipes by category, difficulty, and more
- **Recipe Detail Pages** — Full recipe with ingredients, instructions, and social sharing
- **Responsive Design** — Mobile-first, works on all devices

### Chef Dashboard (Authentication Required)
- **Secure Login/Registration** — JWT-based authentication
- **Add/Edit/Delete Recipes** — Full CRUD operations
- **Profile Management** — Update bio, specialty, location, and profile image
- **Recipe Management** — View all your recipes with quick edit/delete actions

### Admin Dashboard (Authentication Required)
- **Admin Login** — Separate admin authentication
- **Chef Management** — Approve, suspend, or delete chef accounts
- **Recipe Management** — Edit or delete any recipe
- **Reported Content** — Review and manage reported recipes
- **Dashboard Overview** — Total chefs, recipes, and activity summary

---

## 📦 Tech Stack

**Frontend:**
- React 18
- React Router v6
- Axios
- CSS3 (custom styling, no frameworks)

**Backend:**
- Node.js
- Express.js
- sql.js (pure JavaScript SQLite — no native compilation needed)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- CORS, Multer

**Database:**
- SQLite (via sql.js)
- File-backed persistence (`recipenest.db`)

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

```bash
cd recipenest/backend
npm install
node seed.js        # Seed database with demo data
node server.js      # Start backend on http://localhost:5000
```

### Frontend Setup

```bash
cd recipenest/frontend
npm install
npm start           # Start React dev server on http://localhost:3000
```

---

## 👥 Login Credentials

### 🔐 Admin Account
- **Username:** `admin`
- **Password:** `admin123`
- **Login URL:** http://localhost:3000/admin/login

### 👨‍🍳 Chef Accounts (All use password: `chef123`)

| # | Name | Email | Specialty | Location | Recipes |
|---|------|-------|-----------|----------|---------|
| 1 | **Ramesh Shrestha** | ramesh@recipenest.com | Newari Cuisine | Kathmandu, Nepal | 2 |
| 2 | **Sunita Tamang** | sunita@recipenest.com | Himalayan Cuisine | Pokhara, Nepal | 2 |
| 3 | **Bikash Gurung** | bikash@recipenest.com | Gurung Fusion | Pokhara, Nepal | 2 |
| 4 | **Anita Rai** | anita@recipenest.com | Eastern Nepali Cuisine | Dharan, Nepal | 2 |
| 5 | **Deepak Thapa** | deepak@recipenest.com | Traditional Nepali | Lalitpur, Nepal | 2 |
| 6 | **Priya Maharjan** | priya@recipenest.com | Newari Feast | Bhaktapur, Nepal | 1 |
| 7 | **Sanjay Poudel** | sanjay@recipenest.com | Modern Nepali | Kathmandu, Nepal | 1 |
| 8 | **Kamala Limbu** | kamala@recipenest.com | Limbu Cuisine | Taplejung, Nepal | 1 |

**Quick Login:** Visit http://localhost:3000/login — all chefs are listed on the right side with a "Use →" button to auto-fill their email.

---

## 📂 Project Structure

```
recipenest/
├── backend/
│   ├── database.js           # SQLite database wrapper (sql.js)
│   ├── server.js             # Express server entry point
│   ├── seed.js               # Database seeding script
│   ├── add_more_chefs.js     # Script to add additional chefs
│   ├── middleware/
│   │   └── auth.js           # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js           # Chef login/register/profile
│   │   ├── chefs.js          # Public chef endpoints
│   │   ├── recipes.js        # Recipe CRUD + search/filter
│   │   └── admin.js          # Admin dashboard endpoints
│   ├── recipenest.db         # SQLite database file (auto-generated)
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── index.js
    │   ├── App.js            # Main app with routing
    │   ├── index.css         # Global styles
    │   ├── components/
    │   │   ├── Navbar.js     # Navigation bar
    │   │   ├── Footer.js     # Footer
    │   │   ├── ChefCard.js   # Chef card component
    │   │   └── RecipeCard.js # Recipe card with social share
    │   ├── context/
    │   │   ├── AuthContext.js      # Chef authentication context
    │   │   └── AdminAuthContext.js # Admin authentication context
    │   ├── pages/
    │   │   ├── Home.js             # Landing page
    │   │   ├── Chefs.js            # Chef listing
    │   │   ├── ChefProfile.js      # Chef profile page
    │   │   ├── Recipes.js          # Recipe portfolio with filters
    │   │   ├── RecipeDetail.js     # Recipe detail page
    │   │   ├── Login.js            # Chef login (with user list)
    │   │   ├── Register.js         # Chef registration
    │   │   ├── chef/
    │   │   │   ├── ChefDashboard.js  # Chef dashboard overview
    │   │   │   ├── MyRecipes.js      # Chef's recipe management
    │   │   │   ├── AddRecipe.js      # Add new recipe
    │   │   │   ├── EditRecipe.js     # Edit recipe
    │   │   │   └── ChefProfileEdit.js # Edit chef profile
    │   │   └── admin/
    │   │       ├── AdminLogin.js     # Admin login
    │   │       ├── AdminDashboard.js # Admin overview
    │   │       ├── AdminChefs.js     # Manage chefs
    │   │       ├── AdminRecipes.js   # Manage recipes
    │   │       └── AdminReported.js  # Reported content
    │   ├── utils/
    │   │   └── api.js        # Axios instance with JWT interceptor
    │   └── package.json
```

---

## 🍽️ Sample Recipes

The database is pre-seeded with **13 authentic Nepali recipes**:

1. **Yomari** — Traditional Newari sweet dumpling
2. **Bara** — Newari lentil pancake
3. **Thukpa** — Tibetan noodle soup
4. **Sel Roti** — Ring-shaped sweet bread
5. **Momo** — Nepali dumplings
6. **Dal Bhat Tarkari** — Nepal's national dish
7. **Gundruk Ko Achar** — Fermented leafy greens pickle
8. **Dhido** — Buckwheat/millet staple
9. **Kwati** — Nine-bean soup
10. **Aloo Tama** — Potato and bamboo shoot curry
11. **Samay Baji** — Newari feast platter
12. **Chatamari** — Nepali rice crepe ("Nepali Pizza")
13. **Ningro Tarkari** — Fiddlehead fern curry

---

## 🔑 API Endpoints

### Public Endpoints
- `GET /api/health` — Health check
- `GET /api/chefs` — Get all approved chefs
- `GET /api/chefs/all` — Get ALL chefs (for login page)
- `GET /api/chefs/:id` — Get single chef with recipes
- `GET /api/recipes` — Get all recipes (with filters: `?sort=`, `?category=`, `?search=`)
- `GET /api/recipes/:id` — Get single recipe
- `POST /api/recipes/:id/report` — Report a recipe

### Chef Authentication
- `POST /api/auth/register` — Register new chef
- `POST /api/auth/login` — Chef login
- `GET /api/auth/profile` — Get chef profile (protected)
- `PUT /api/auth/profile` — Update chef profile (protected)

### Chef Dashboard (Protected)
- `POST /api/recipes` — Create recipe
- `PUT /api/recipes/:id` — Update recipe (own only)
- `DELETE /api/recipes/:id` — Delete recipe (own only)

### Admin (Protected)
- `POST /api/admin/login` — Admin login
- `GET /api/admin/dashboard` — Dashboard stats
- `GET /api/admin/chefs` — Get all chefs
- `PUT /api/admin/chefs/:id/approve` — Approve chef
- `PUT /api/admin/chefs/:id/toggle` — Suspend/activate chef
- `DELETE /api/admin/chefs/:id` — Delete chef
- `GET /api/admin/recipes` — Get all recipes
- `PUT /api/admin/recipes/:id` — Edit any recipe
- `DELETE /api/admin/recipes/:id` — Delete any recipe
- `GET /api/admin/reported` — Get reported recipes
- `PUT /api/admin/reported/:id/clear` — Clear report

---

## 🎨 Design Features

- **Nepali-themed color palette** — Orange (#e85d04), green (#2d6a4f), warm accents
- **Authentic Nepali content** — All chef names, locations, and recipes are Nepali
- **Real photos** — Verified Unsplash images of South Asian people and food
- **Responsive layout** — Mobile-first design with hamburger menu
- **Social sharing** — Facebook, Twitter/X, WhatsApp integration
- **Read More/Less** — Expandable recipe descriptions
- **Sorting & filtering** — By category, difficulty, date, A-Z
- **Status badges** — Approved, Pending, Suspended indicators
- **Interactive features** — Click-to-fill email on login page

---

## 🧪 Testing

### Manual Testing
1. **Public pages** — Browse chefs and recipes without login
2. **Chef registration** — Register a new chef (pending approval)
3. **Chef login** — Login with any demo chef (password: `chef123`)
4. **Chef dashboard** — Add, edit, delete recipes
5. **Admin login** — Login as admin (username: `admin`, password: `admin123`)
6. **Admin actions** — Approve chefs, manage recipes, handle reports

### Test Scenarios
- ✅ Register new chef → pending approval
- ✅ Admin approves chef → chef can login
- ✅ Chef adds recipe → visible on public pages
- ✅ Chef edits own recipe → changes reflected
- ✅ Chef deletes own recipe → removed from database
- ✅ Admin suspends chef → chef cannot login
- ✅ Report recipe → appears in admin reported list
- ✅ Social share buttons → open share dialogs

---

## 🚢 Deployment Suggestions

### Backend
- **Heroku** — Easy Node.js deployment
- **Railway** — Modern alternative to Heroku
- **DigitalOcean App Platform** — Simple PaaS
- **AWS EC2** — Full control

### Frontend
- **Vercel** — Optimized for React
- **Netlify** — Easy static site hosting
- **GitHub Pages** — Free static hosting

### Database
- For production, consider migrating from SQLite to:
  - **PostgreSQL** (Heroku, Railway, Supabase)
  - **MySQL** (AWS RDS, PlanetScale)
  - **MongoDB** (MongoDB Atlas)

---

## 📝 Code Quality

- ✅ **Clean code** — Well-structured, commented
- ✅ **Modular architecture** — Separation of concerns
- ✅ **RESTful API** — Standard HTTP methods
- ✅ **JWT authentication** — Secure token-based auth
- ✅ **Password hashing** — bcryptjs with salt rounds
- ✅ **Error handling** — Try-catch blocks, proper status codes
- ✅ **CORS enabled** — Cross-origin requests allowed
- ✅ **Foreign keys** — Database referential integrity
- ✅ **Responsive UI** — Mobile-first CSS

---

## 🐛 Known Limitations

- **SQLite** — Not ideal for high-concurrency production use
- **No image upload** — Uses external URLs only (Unsplash)
- **No email verification** — Registration doesn't send emails
- **No password reset** — Users must contact admin
- **No pagination** — All records loaded at once
- **No search autocomplete** — Basic text search only

---

## 🤝 Contributing

This is a demo project for educational purposes. Feel free to fork and extend!

---

## 📄 License

MIT License — Free to use and modify.

---

## 👨‍💻 Author

Built with ❤️ for Nepali cuisine and culinary heritage.

**RecipeNest** — Celebrating authentic Nepali flavours, one recipe at a time. 🇳🇵

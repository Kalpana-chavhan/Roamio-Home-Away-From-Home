#  Roamio : Full Stack MERN Hotel Booking App

A production-ready, full-stack hotel booking platform built with the **MERN stack** (MongoDB, Express.js, React, Node.js). Features a polished luxury travel aesthetic, full user authentication, hotel search & filtering, room selection, and booking management.

## Built by
Kalpana Chavhan : kalpanachavhan347@gmail.com

---

##  Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, date-fns |
| Backend | Node.js, Express.js, JWT, bcryptjs |
| Database | MongoDB, Mongoose |
| Styling | Vanilla CSS with CSS variables |
| State | React Context API + useReducer |

---

##  Features

### Frontend (React)
- **Home Page** — Hero section with search, featured hotels, destinations, property types
- **Hotel Listing** — Filter by city, type, price range with pagination
- **Hotel Detail** — Photo gallery, room selection, booking sidebar
- **Booking Flow** — Guest details form, price breakdown, confirmation screen
- **My Bookings** — View all bookings with status badges, cancel option
- **Profile Page** — Update personal info, account stats
- **Auth Pages** — Sign in / Register with demo account buttons
- **Fully Responsive** — Mobile-first design across all breakpoints

### Backend (Node.js + Express)
- **JWT Authentication** — Secure token-based auth with bcrypt password hashing
- **Hotel CRUD** — Full hotel management with filtering, pagination, city/type search
- **Room Management** — Rooms linked to hotels with availability tracking
- **Booking System** — Create, view, and cancel bookings with confirmation codes
- **User Management** — Profile updates, admin role support
- **Admin Routes** — Protected admin-only endpoints for hotel/room creation

### Database (MongoDB + Mongoose)
- **4 Models** — User, Hotel, Room, Booking with full relational structure
- **Seed Script** — Pre-populated with 8 world-class hotels and demo users

---

##  set up

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **npm** or **yarn**

---

### 1. Clone & Install

```bash
# Navigate to the project root
cd roamio

# Install all dependencies (backend + frontend)
npm run install-all
```

Or manually:
```bash
cd backend && npm install
cd ../frontend && npm install
```

---

### 2. Configure Environment

```bash
# In the backend folder, copy the example env file
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/roamio
JWT_SECRET=your_super_secret_key_here_make_it_long
JWT_EXPIRE=30d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

> **MongoDB Atlas (cloud):** Replace `MONGODB_URI` with your Atlas connection string.

---

### 3. Seed the Database

```bash
npm run seed
```

This creates:
- **8 world-class hotels** (Maldives, Santorini, Tokyo, Tuscany, NYC, Bali, Dubai, Paris)
- **24 rooms** (3 room types per hotel: Deluxe, Superior Suite, Presidential Suite)
- **2 demo users**

```
Admin:     admin@roamio.com  /  admin123
Demo User: john@demo.com     /  demo123
```

---

### 4. Run the Application

**Option A — Run both together:**
```bash
npm install          # installs concurrently
npm run dev
```

**Option B — Run separately:**
```bash
# Terminal 1 — Backend (port 5000)
npm run dev-backend

# Terminal 2 — Frontend (port 3000)
npm run dev-frontend
```

Open **http://localhost:3000** in your browser.

---

## 📁 Project Structure

```
roamio/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema with bcrypt
│   │   ├── Hotel.js         # Hotel schema
│   │   ├── Room.js          # Room schema with availability
│   │   └── Booking.js       # Booking schema with confirmation codes
│   ├── routes/
│   │   ├── auth.js          # /api/auth — login, register, me
│   │   ├── hotels.js        # /api/hotels — CRUD + filters
│   │   ├── rooms.js         # /api/rooms — room management
│   │   ├── bookings.js      # /api/bookings — booking CRUD
│   │   └── users.js         # /api/users — profile management
│   ├── middleware/
│   │   └── auth.js          # JWT protect + adminOnly middleware
│   ├── server.js            # Express app entry point
│   ├── seed.js              # Database seeder
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Navbar.js / .css
│       │   ├── Footer.js / .css
│       │   ├── HotelCard.js / .css
│       │   ├── SearchBar.js / .css    # Custom date picker + guest selector
│       │   └── PrivateRoute.js
│       ├── context/
│       │   ├── AuthContext.js         # Global auth state
│       │   └── SearchContext.js       # Search state
│       ├── pages/
│       │   ├── Home.js / .css
│       │   ├── Hotels.js / .css
│       │   ├── HotelDetail.js / .css
│       │   ├── Booking.js / .css
│       │   ├── MyBookings.js / .css
│       │   ├── Login.js
│       │   ├── Register.js
│       │   ├── Auth.css
│       │   └── Profile.js / .css
│       ├── styles/
│       │   └── global.css
│       ├── App.js
│       └── index.js
│
├── package.json             # Root — runs both with concurrently
└── README.md
```

---

##  API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT token |
| GET | `/api/auth/me` | Get current user (protected) |

### Hotels
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/hotels` | Get all hotels (supports `?city=`, `?type=`, `?min=`, `?max=`, `?featured=`, `?page=`, `?limit=`) |
| GET | `/api/hotels/:id` | Get hotel by ID (populates rooms) |
| POST | `/api/hotels` | Create hotel (admin only) |
| PUT | `/api/hotels/:id` | Update hotel (admin only) |
| DELETE | `/api/hotels/:id` | Delete hotel (admin only) |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bookings/my` | Get my bookings (protected) |
| GET | `/api/bookings/:id` | Get single booking (protected) |
| POST | `/api/bookings` | Create booking (protected) |
| PUT | `/api/bookings/:id/cancel` | Cancel booking (protected) |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get profile (protected) |
| PUT | `/api/users/profile` | Update profile (protected) |

---


##  Security Notes

- Passwords hashed with bcrypt (12 salt rounds)
- JWT tokens expire in 30 days
- Protected routes require `Authorization: Bearer <token>` header
- Admin-only routes checked server-side
- CORS configured for frontend origin only

---

##  Deployment

### Backend (Railway / Render / Heroku)
1. Set environment variables in your platform dashboard
2. Set `MONGODB_URI` to your MongoDB Atlas connection string
3. Set `NODE_ENV=production`
4. Deploy the `backend/` folder

### Frontend (Vercel / Netlify)
1. Set `REACT_APP_API_URL` or configure the `proxy` in `package.json`
2. Run `npm run build` from the `frontend/` folder
3. Deploy the `build/` output

---

## 📝 License

MIT — Free to use for personal and commercial projects.

---

*Built with love by Kalpana!. Happy travels!*

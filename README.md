# FreshToHome — Scalable Web App with Authentication & Dashboard

A full-stack web application connecting local farmers directly with customers. Built with **React + Vite** (frontend) and **Node.js + Express + MongoDB** (backend) featuring JWT authentication, role-based access, and full CRUD operations.

## 🚀 Tech Stack

| Layer      | Technology                                         |
|------------|-----------------------------------------------------|
| Frontend   | React 18, TypeScript, Vite, TailwindCSS, shadcn/ui |
| Backend    | Node.js, Express.js                                 |
| Database   | MongoDB Atlas (Mongoose ODM)                        |
| Auth       | JWT (jsonwebtoken) + bcryptjs password hashing      |
| HTTP       | Axios with token interceptor                        |

## 📁 Project Structure

```
FreshToHome/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register, Login, Profile
│   │   ├── productController.js  # Product CRUD
│   │   ├── orderController.js    # Order CRUD
│   │   ├── userController.js     # Admin user management
│   │   └── paymentController.js  # Payment simulation
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verify + role auth
│   ├── models/
│   │   ├── User.js               # User schema (bcrypt)
│   │   ├── Product.js            # Product schema
│   │   └── Order.js              # Order schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── userRoutes.js
│   │   └── paymentRoutes.js
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── context/AuthContext.tsx
│   │   ├── components/           # Navbar, Footer, ProductCard, ProtectedRoute, ui/
│   │   ├── pages/
│   │   │   ├── auth/             # Login, Register
│   │   │   ├── customer/         # Dashboard, Cart, Orders
│   │   │   ├── farmer/           # Dashboard, AddProduct, Orders
│   │   │   └── admin/            # Dashboard, ManageUsers/Products/Orders
│   │   ├── lib/api.ts            # Axios instance with JWT interceptor
│   │   └── types/index.ts
│   └── package.json
└── README.md
```

## ⚙️ Setup & Run

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (connection string in `.env`)

### Backend
```bash
cd backend
npm install
npm run dev
```
Server runs on **http://localhost:5000**

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on **http://localhost:5173**

### Environment Variables (backend/.env)
```
PORT=5000
MONGO_URI=mongodb+srv://<your-connection-string>
JWT_SECRET=<your-secret-key>
```

## 🔐 Authentication Flow

1. **Register** — `POST /api/auth/register` → password hashed with bcrypt → JWT returned
2. **Login** — `POST /api/auth/login` → credentials validated → JWT returned
3. **Protected Routes** — JWT sent in `Authorization: Bearer <token>` header
4. **Role-Based Access** — Middleware checks user role (customer/farmer/admin)

## 📡 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint    | Auth | Description         |
|--------|-------------|------|---------------------|
| POST   | /register   | No   | Register new user   |
| POST   | /login      | No   | Login user          |
| GET    | /profile    | Yes  | Get user profile    |
| PUT    | /profile    | Yes  | Update profile      |

### Products (`/api/products`)
| Method | Endpoint      | Auth    | Description              |
|--------|---------------|---------|--------------------------|
| GET    | /             | No      | List all (search/filter) |
| GET    | /my-products  | Farmer  | Farmer's products        |
| GET    | /:id          | No      | Single product           |
| POST   | /             | Farmer  | Create product           |
| PUT    | /:id          | Farmer  | Update product           |
| DELETE | /:id          | Farmer  | Delete product           |

### Orders (`/api/orders`)
| Method | Endpoint        | Auth     | Description          |
|--------|-----------------|----------|----------------------|
| POST   | /               | Customer | Place order          |
| GET    | /my-orders      | Customer | Customer's orders    |
| GET    | /farmer-orders  | Farmer   | Farmer's orders      |
| GET    | /               | Admin    | All orders           |
| PUT    | /:id/status     | Farmer   | Update order status  |

### Users (`/api/users`)
| Method | Endpoint | Auth  | Description    |
|--------|----------|-------|----------------|
| GET    | /        | Admin | List all users |
| DELETE | /:id     | Admin | Delete user    |

## 🏗️ Scaling Notes

**How I would scale for production:**

1. **Frontend**: Deploy on Vercel/Netlify with CDN caching, code splitting, and lazy loading for route-level components.
2. **Backend**: Containerize with Docker, deploy on AWS ECS or Railway. Add rate limiting (`express-rate-limit`), request logging (`morgan`), and input sanitization (`express-mongo-sanitize`).
3. **Database**: Add MongoDB indexes on frequent query fields (`email`, `farmerId`, `category`). Use connection pooling. Consider Redis for session caching.
4. **Auth**: Move to HTTP-only cookies for token storage (XSS protection). Add refresh token rotation.
5. **Architecture**: Extract services (auth, products, orders) into microservices behind an API gateway as traffic grows.

## 👤 Roles

| Role     | Access                                            |
|----------|---------------------------------------------------|
| Customer | Browse products, add to cart, place orders         |
| Farmer   | Add/edit/delete own products, view customer orders |
| Admin    | Manage all users, products, and orders             |

## 🛠️ Create Admin User

To create an admin user, use the seed script:
```bash
cd backend
node seedAdmin.js
```
Or register normally and update the role in MongoDB directly.

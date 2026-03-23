# Fertilizer Shop

Modern MERN e-commerce platform tailored for agriculture inputs and fertilizer sales.

## ✨ Highlights

- 🛍️ Full shopping flow: browse -> cart -> shipping -> payment -> place order
- 🔐 Secure auth with JWT HTTP-only cookies
- 📦 Backend order lifecycle (create, pay, deliver, user/admin views)
- 🧑‍💼 Admin panel foundations (dashboard, users, products, orders)
- 🌾 Fertilizer-aware product schema (crop type, NPK, usage, safety)
- 📱 Mobile-friendly UI with responsive header, badges, and empty states
- 🧪 Tests added for backend API flow + frontend app shell
- 🛡️ Production hardening with Helmet, rate limiting, request validation, sanitization

## 🧱 Tech Stack

### Backend
- Node.js + Express 5
- MongoDB + Mongoose
- JWT + cookie-parser
- express-validator
- helmet
- express-rate-limit
- express-mongo-sanitize
- Jest + Supertest + mongodb-memory-server

### Frontend
- React 19 + Vite
- React Router
- Redux Toolkit + RTK Query
- Tailwind CSS
- Vitest + React Testing Library

## 📂 Project Structure

```text
fertilizer-shop/
|- backend/
|  |- config/
|  |- controllers/
|  |- data/
|  |- middleware/
|  |- models/
|  |- routes/
|  |- tests/
|  |- utils/
|  |- .env.example
|  |- Dockerfile
|  |- seeder.js
|  `- server.js
|- frontend/
|  |- src/
|  |  |- components/
|  |  |- pages/
|  |  |  `- admin/
|  |  |- slices/
|  |  |- test/
|  |  `- utils/
|  |- Dockerfile
|  `- vite.config.js
|- test_auth.js
`- README.md
```

## ✅ Implemented Features

### Auth + User Experience
- Login/Register pages connected to backend APIs
- Auth state persisted in Redux + localStorage
- Toast notifications for success/error flows
- Header with:
  - Mobile menu toggle
  - Cart count badge
  - Logged-in user dropdown (Profile, My Orders, Logout)

### Checkout Flow
- `/shipping`
- `/payment` (Razorpay or PayPal placeholder)
- `/placeorder`
- `/order/:id` with payment simulation and admin delivery action
- Cart pricing persisted (items, shipping, tax, total)

### Backend Orders
- `POST /api/orders`
- `GET /api/orders/myorders`
- `GET /api/orders/:id`
- `PUT /api/orders/:id/pay`
- `PUT /api/orders/:id/verify-payment`
- `PUT /api/orders/:id/deliver` (admin)
- `GET /api/orders` (admin list with pagination)

### Admin Foundations
- `/admin` dashboard
- `/admin/products` with search, pagination, create sample, delete
- `/admin/orders` with paginated order table
- `/admin/users` with search, pagination, delete user

### Fertilizer-Specific Product Data
Products now include:
- `cropType`
- `fertilizerType` (organic, chemical, bio, mixed)
- `nutrients` (`n`, `p`, `k`)
- `usageInstructions`
- `safetyInfo`
- `stock` (plus backward-compatible `countInStock`)

### Security Hardening
- Helmet security headers
- Rate limiter
- Mongo query sanitization
- Request validation on auth/order endpoints
- Centralized error handling

### Performance + Scalability
- Product API supports pagination + keyword search
- Product text index for search-relevant fields
- Frontend lazy-loaded routes
- Reusable route guards and utility UI components

## 🔧 Environment Setup

### Prerequisites
- Node.js 18+
- npm
- MongoDB (local or Atlas)

### Backend Environment
Create `backend/.env` from `backend/.env.example`.

Example:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/fertilizer-shop
JWT_SECRET=change_this_in_production
CLIENT_URL=http://localhost:5173
PAYPAL_CLIENT_ID=sb
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

## 🚀 Local Development

### 1. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2. Run Backend

```bash
cd backend
npm run dev
```

### 3. Run Frontend

```bash
cd frontend
npm run dev
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:5000`

## 🌱 Seed Data

```bash
cd backend
node seeder.js
```

Destroy seeded data:

```bash
node seeder.js -d
```

## 🔑 Demo Credentials

- Admin: `admin@example.com` / `123456`
- User: `john@example.com` / `123456`
- User: `jane@example.com` / `123456`

## 📘 API Documentation

Base URL: `http://localhost:5000`

### Auth & Users
- `POST /api/users` register
- `POST /api/users/login` login
- `POST /api/users/logout` logout
- `GET /api/users/profile` get profile (private)
- `PUT /api/users/profile` update profile (private)
- `GET /api/users` list users (admin)
- `GET /api/users/:id` get user (admin)
- `PUT /api/users/:id` update user (admin)
- `DELETE /api/users/:id` delete user (admin)

### Products
- `GET /api/products?keyword=&pageNumber=&pageSize=` list products (paginated)
- `GET /api/products/:id` product details
- `POST /api/products` create product (admin)
- `PUT /api/products/:id` update product (admin)
- `DELETE /api/products/:id` delete product (admin)

### Orders
- `POST /api/orders` create order (private)
- `GET /api/orders/myorders` logged-in user orders
- `GET /api/orders/:id` order details (owner/admin)
- `PUT /api/orders/:id/pay` mark paid (owner/admin)
- `PUT /api/orders/:id/verify-payment` verify payment (owner/admin)
- `PUT /api/orders/:id/deliver` mark delivered (admin)
- `GET /api/orders?pageNumber=&pageSize=` list orders (admin)

### Payment Config
- `GET /api/config/paypal` returns PayPal client id

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

Current backend test coverage includes auth + order flow (register/login/profile/create order/my orders).

### Frontend Tests
```bash
cd frontend
npm test
```

Current frontend test coverage includes app shell rendering baseline.

## 🐳 Docker (Optional)

### Backend
```bash
cd backend
docker build -t fertilizer-shop-backend .
```

### Frontend
```bash
cd frontend
docker build -t fertilizer-shop-frontend .
```

## 🌍 Deployment Notes

### Backend (Render/Railway)
- Set all variables from `backend/.env.example`
- Ensure `CLIENT_URL` points to deployed frontend domain
- Use `npm start` as start command

### Frontend (Vercel/Netlify)
- Build command: `npm run build`
- Output directory: `dist`
- Configure API calls through relative `/api` + proxy in production via backend domain / rewrites

## 🖼️ Screenshots

Add screenshots to this section after deployment:
- Home page
- Product details
- Cart and checkout steps
- Order details and payment
- Admin dashboard pages

## ⚠️ Known Next Upgrades

- Real Razorpay signature verification + webhook handling
- Full CRUD edit forms for admin product/user management
- Richer analytics dashboard for admin
- CI pipeline and automated deployment workflow

<div align="center">

# CUET Trade Portal

**A campus-exclusive MERN marketplace and auction platform for CUET students.**

Buy and sell new arrivals, bid on pre-owned items, manage orders, and upload product listings — restricted to verified CUET email addresses.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.8-764ABC?style=flat-square&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Media-3448C5?style=flat-square&logo=cloudinary&logoColor=white)](https://cloudinary.com/)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Demo & Screenshots](#demo--screenshots)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Author](#author)

---

## Overview

CUET Trade Portal is a full-stack marketplace built for the Chittagong University of Engineering & Technology (CUET) campus community. Students sign up with their official `@student.cuet.ac.bd` / `@cuet.ac.bd` email address to browse new products, list items across multiple categories, bid on auction-style pre-owned listings, and track orders through a unified dashboard.

---

## Features

- **CUET Email Authentication:** Registration and login enforce CUET email validation, issuing JWTs stored in `httpOnly` cookies (`secure` and `sameSite: "none"` in production, `sameSite: "lax"` locally).
- **New Arrivals & Categories:** Browse and post Fashion, Electronics, Digital Subscriptions, and Miscellaneous items.
- **Pre-Owned Auctions & Bidding:** Time-bound pre-owned listings where buyers can place or remove bids and sellers can select or remove the winning bid.
- **Shopping Cart & Orders:** Persistent cart backed by MongoDB, delivery option selection (pickup / home delivery), order confirmation, and separate buyer & seller order views with ownership-checked status updates.
- **Seller Dashboard:** Create, edit, and delete listings, upload product/profile images directly to Cloudinary, and manage incoming bids and orders.
- **Admin Controls:** Protected endpoints and pages (`verifyToken` + `verifyAdmin`) to view platform stats, manage users/roles, and moderate product listings.
- **Responsive UI:** Mobile-first layout with a responsive navigation drawer and accessible modal dialogs.

---

## Demo & Screenshots

> **Live Demo:** _Coming soon — add your deployed Vercel URL here._

> **Video Walkthrough:** _Add your demo video link or screenshots here._

---

## Tech Stack

### Frontend (`mern/frontend`)

| Technology      | Version | Purpose                           |
| --------------- | ------- | --------------------------------- |
| React           | 19.1    | UI rendering                      |
| Vite            | 7.0     | Build tool & dev server           |
| Redux Toolkit   | 2.8     | State management & RTK Query APIs |
| React Router    | 7.6     | Client-side routing               |
| Tailwind CSS    | v4      | Utility-first styling             |
| Swiper          | 11.2    | Hero & product carousels          |

### Backend (`mern/backend`)

| Technology   | Version | Purpose                           |
| ------------ | ------- | --------------------------------- |
| Node.js      | 18+     | Runtime environment               |
| Express      | 5.1     | REST API framework                |
| MongoDB      | —       | Document database                 |
| Mongoose     | 8.16    | ODM & schema modeling             |
| JWT & bcrypt | —       | Auth cookies & password hashing   |
| Multer       | 2.0     | Multipart file uploads            |
| Cloudinary   | 2.7     | Cloud image storage               |

---

## Project Structure

```text
CUET-Trade-Lost-Found-Portal/
├── mern/
│   ├── package.json              # Convenience scripts (concurrently)
│   ├── backend/
│   │   ├── index.js              # Express app, CORS, health check, MongoDB connect
│   │   ├── .env.example          # Backend environment variable template
│   │   ├── package.json
│   │   └── src/
│   │       ├── carts/            # Cart model & routes
│   │       ├── middleware/       # generateToken, verifyToken, verifyAdmin, multer
│   │       ├── orders/           # Order model & routes
│   │       ├── products/         # Product model, CRUD & bidding routes
│   │       ├── stats/            # Admin statistics route
│   │       ├── uploads/          # Authenticated Cloudinary image upload route
│   │       ├── users/            # User model, auth & admin user routes
│   │       └── utils/            # Cloudinary helper
│   └── frontend/
│       ├── index.html
│       ├── vercel.json           # SPA rewrite rules for Vercel
│       ├── .env.example          # Frontend environment variable template
│       ├── package.json
│       └── src/
│           ├── App.jsx           # Layout shell & session hydration
│           ├── components/       # Navbar, Footer, AuthModal, CartModal, cards
│           ├── pages/            # Marketplace, posting, bidding, orders & admin pages
│           ├── redux/            # Store, auth/cart slices, RTK Query APIs
│           ├── routers/          # React Router configuration
│           └── utils/            # baseURL, authUtils, cloudinary upload helper
└── README.md
```

---

## API Reference

Base URL: `http://localhost:5000` (all protected routes require the `httpOnly` JWT `token` cookie)

### Health
- `GET /` — Backend status message
- `GET /api/health` — Returns `{ status: "ok", db: "connected" | "disconnected" }`

### Auth & Users — `/api/auth`
- `POST /api/auth/signup` — Register with CUET email (sets `token` cookie)
- `POST /api/auth/signin` — Sign in (sets `token` cookie)
- `POST /api/auth/signout` — Clear `token` cookie
- `GET /api/auth/me` — Get current user profile _(auth)_
- `PATCH /api/auth/edit-profile` — Update current user profile _(auth)_
- `GET /api/auth/my-bids/:id` — Get current user's bids _(auth, self only)_
- `GET /api/auth/stats` — Platform counts _(auth, admin)_
- `GET /api/auth/users` — List all users _(auth, admin)_
- `GET /api/auth/users/:id` — Get user by ID
- `PUT /api/auth/users/:id` — Update user role _(auth, admin)_
- `DELETE /api/auth/users/:id` — Delete user _(auth, admin)_

### Products & Bidding — `/api/products`
- `GET /api/products` — List products (supports `?category=` and `?postedBy=`)
- `GET /api/products/:id` — Get single product details
- `POST /api/products/create-product` — Create listing _(auth)_
- `PATCH /api/products/update-product/:id` — Update listing _(auth, owner)_
- `DELETE /api/products/:id` — Delete listing _(auth, owner or admin)_
- `POST /api/products/place-bid/:id` — Place or update bid on pre-owned item _(auth)_
- `POST /api/products/remove-bid/:id` — Remove own bid before expiration _(auth)_
- `PATCH /api/products/select-winner/:id` — Select winning bid _(auth, owner)_
- `PATCH /api/products/remove-winner/:id` — Remove winning bid _(auth, owner)_

### Cart — `/api/cart`
- `GET /api/cart` — Get current user's cart _(auth)_
- `POST /api/cart/add` — Add item to cart _(auth)_
- `PATCH /api/cart/update` — Update item quantity _(auth)_
- `DELETE /api/cart/remove/:productId` — Remove item _(auth)_
- `DELETE /api/cart/clear` — Empty cart _(auth)_

### Orders — `/api/orders`
- `POST /api/orders/create-order` — Place an order _(auth)_
- `GET /api/orders/user-orders` — Buyer's orders _(auth)_
- `GET /api/orders/seller-orders` — Seller's incoming orders _(auth)_
- `PATCH /api/orders/update-order/:orderId` — Update order status _(auth, buyer/seller/admin)_

### Uploads — `/api/upload`
- `POST /api/upload/image` — Upload product or profile image to Cloudinary _(auth)_

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas cluster (or local MongoDB instance)
- [Cloudinary](https://cloudinary.com/) account for image uploads

### 1. Clone the Repository
```bash
git clone https://github.com/YeaishTurj/CUET-Trade-Portal.git
cd CUET-Trade-Portal
```

### 2. Configure Backend (`mern/backend`)
```bash
cd mern/backend
npm install
cp .env.example .env
```
Update `mern/backend/.env` with your credentials:
```env
PORT=5000
NODE_ENV=development
DB_URL=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<db>
JWT_SECRET_KEY=your_long_random_secret
CORS_ORIGIN=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
Start the backend:
```bash
npm run start:dev
```

### 3. Configure Frontend (`mern/frontend`)
```bash
cd ../frontend
npm install
cp .env.example .env
```
`mern/frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
```
Start the frontend:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (backend runs on [http://localhost:5000](http://localhost:5000)).

---

## Deployment

### Backend (`mern/backend`) — Render / Railway
- **Root Directory:** `mern/backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start` (`node index.js`)
- **Health Check Path:** `/api/health`
- **Environment Variables:** `NODE_ENV=production`, `DB_URL`, `JWT_SECRET_KEY`, `CORS_ORIGIN=https://<your-frontend>.vercel.app` (comma-separated origins supported), `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.

### Frontend (`mern/frontend`) — Vercel
- **Root Directory:** `mern/frontend` (includes `vercel.json` for SPA route rewrites)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:** `VITE_API_URL=https://<your-backend>.onrender.com` (no trailing slash)

---

## Author

**Yeaish Turj**

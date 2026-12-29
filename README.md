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

- [What Problem It Solves](#what-problem-it-solves)
- [Main Workflow](#main-workflow)
- [Key Features & Roles](#key-features--roles)
- [Demo & Screenshots](#demo--screenshots)
- [Architecture & Tech Stack](#architecture--tech-stack)
- [Repository Structure](#repository-structure)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Available Scripts & Verification](#available-scripts--verification)
- [Deployment](#deployment)
- [Security Notes](#security-notes)
- [Author](#author)

---

## What Problem It Solves

Campus buying and selling over scattered social media groups lacks trust, structured listings, and fair bidding. CUET Trade Portal replaces ad-hoc posts with a single campus-verified marketplace built on three pillars:

1. **Verified Campus Access**: Account registration restricts access to official `@student.cuet.ac.bd` and `@cuet.ac.bd` email addresses.
2. **Structured Auctions & Carts**: Supports both direct-purchase new arrivals and time-bound pre-owned bidding with winner selection.
3. **Ownership-Checked Backend**: Listings, bids, uploads, and order status updates are enforced through authenticated Express routes and JWT cookies.

---

## Main Workflow

```text
CUET Student
 ↓
Register / Sign In (@student.cuet.ac.bd)
 ↓
Browse New Arrivals or Pre-Owned Auctions
 ↓
Add to Cart / Checkout  OR  Place Bid on Pre-Owned Item
 ↓
Seller Manages Listings, Bids & Winning Bidder
 ↓
Buyer & Seller Track Orders to Completion
```

---

## Key Features & Roles

### Roles
- **`USER` (Buyer & Seller)**: Browses listings, manages a persistent MongoDB cart, places orders, bids on pre-owned items, posts products, and handles incoming bids and seller orders.
- **`ADMIN`**: Views platform statistics, manages user roles and accounts, and moderates product listings via protected admin routes.

### Core Features
- **CUET Email Auth**: Registration enforces CUET email domains and issues JWTs inside `httpOnly` cookies
- **Categories & Search**: Fashion, Electronics, Digital Subscriptions, and Miscellaneous listings
- **Pre-Owned Bidding**: Place/remove bids before expiration; sellers select or remove winning bidders
- **Cart & Order Tracking**: Persistent cart, pickup/delivery options, and buyer/seller order dashboards
- **Cloudinary Media Uploads**: Authenticated image uploads for product listings and user profiles
- **Responsive UI**: Mobile-first interface with a collapsible navigation drawer and accessible modal dialogs

---

## Demo & Screenshots

Click the preview below to watch the full **1080p HD walkthrough (`51s`)** covering browsing, CUET email sign-in, cart management, pre-owned auctions, and the seller dashboard.

<div align="center">
  <a href="cuet_trade_portal_walkthrough.mp4">
    <img src="docs/demo.gif" alt="CUET Trade Portal End-to-End Product Walkthrough Preview" width="900" />
  </a>
  <p>
    <a href="cuet_trade_portal_walkthrough.mp4"><strong>▶️ Watch Full 1080p HD Walkthrough (51s MP4)</strong></a>
  </p>
</div>

<details>
<summary><strong>📸 View Key Screenshots</strong></summary>

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/screen-home.png" alt="CUET Trade Portal Landing Page and Hero" />
      <br />
      <strong>01. Campus Marketplace Home</strong><br />
      <sub>Hero showcase with quick navigation to New Arrivals & Pre-Owned deals</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/screen-cart.png" alt="Product Details and Persistent Cart Drawer" />
      <br />
      <strong>02. Product Details & Cart</strong><br />
      <sub>Size selection, seller details & persistent MongoDB cart drawer</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/screen-auction.png" alt="Pre-Owned Auction Listing Details" />
      <br />
      <strong>03. Pre-Owned Auctions</strong><br />
      <sub>Auction-enabled second-hand listings with live bidding support</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/screen-dashboard.png" alt="Seller Dashboard Product Management Table" />
      <br />
      <strong>04. Seller Product Management</strong><br />
      <sub>Manage uploaded listings, categories, bid counts & actions</sub>
    </td>
  </tr>
</table>

</details>

---

## Architecture & Tech Stack

- **Frontend**: React 19 + Vite 7 SPA using Redux Toolkit / RTK Query for state and API caching, React Router 7, and Tailwind CSS v4.
- **Backend**: Express 5 REST API with Mongoose ODM connecting to MongoDB and Multer + Cloudinary for media storage.
- **Auth & Cookies**: Cross-domain `httpOnly` JWT cookies (`sameSite: "none"` + `secure` in production; `sameSite: "lax"` in development) with `trust proxy` enabled.

### Frontend (`mern/frontend`)

| Technology    | Version | Purpose                           |
| ------------- | ------- | --------------------------------- |
| React         | 19.1    | UI rendering                      |
| Vite          | 7.0     | Build tool & dev server           |
| Redux Toolkit | 2.8     | State management & RTK Query APIs |
| React Router  | 7.6     | Client-side routing               |
| Tailwind CSS  | v4      | Utility-first styling             |
| Swiper        | 11.2    | Hero & product carousels          |

### Backend (`mern/backend`)

| Technology   | Version | Purpose                         |
| ------------ | ------- | ------------------------------- |
| Node.js      | 18+     | Runtime environment             |
| Express      | 5.1     | REST API framework              |
| MongoDB      | —       | Document database               |
| Mongoose     | 8.16    | ODM & schema modeling           |
| JWT & bcrypt | —       | Auth cookies & password hashing |
| Multer       | 2.0     | Multipart file uploads          |
| Cloudinary   | 2.7     | Cloud image storage             |

---

## Repository Structure

```text
CUET-Trade-Lost-Found-Portal/
├── mern/
│   ├── package.json                  # Convenience scripts (concurrently)
│   ├── backend/
│   │   ├── index.js                  # Express app, CORS, health check, MongoDB connect
│   │   ├── .env.example              # Backend environment variable template
│   │   ├── package.json
│   │   └── src/
│   │       ├── carts/                # Cart model & routes
│   │       ├── middleware/           # generateToken, verifyToken, verifyAdmin, multer
│   │       ├── orders/               # Order model & routes
│   │       ├── products/             # Product model, CRUD & bidding routes
│   │       ├── stats/                # Admin statistics route
│   │       ├── uploads/              # Authenticated Cloudinary upload route
│   │       ├── users/                # User model, auth & admin user routes
│   │       └── utils/                # Cloudinary helper
│   └── frontend/
│       ├── index.html
│       ├── vercel.json               # SPA rewrite rules for Vercel
│       ├── .env.example              # Frontend environment variable template
│       ├── package.json
│       └── src/
│           ├── App.jsx               # Layout shell & session hydration
│           ├── components/           # Navbar, Footer, AuthModal, CartModal, cards
│           ├── pages/                # Marketplace, posting, bidding, orders & admin pages
│           ├── redux/                # Store, auth/cart slices, RTK Query APIs
│           ├── routers/              # React Router configuration
│           └── utils/                # baseURL, authUtils, cloudinary upload helper
└── README.md
```

---

## API Reference

Base URL: `http://localhost:5000` (protected routes require the `httpOnly` JWT `token` cookie)

### Health
- `GET /` — Backend status message
- `GET /api/health` — Returns `{ status: "ok", db: "connected" | "disconnected" }`

### Auth & Users — `/api/auth`
- `POST /api/auth/signup` — Register with CUET email (sets `token` cookie)
- `POST /api/auth/signin` · `POST /api/auth/signout`
- `GET /api/auth/me` · `PATCH /api/auth/edit-profile` _(auth)_
- `GET /api/auth/my-bids/:id` _(auth, self only)_
- `GET /api/auth/stats` · `GET /api/auth/users` · `PUT /api/auth/users/:id` · `DELETE /api/auth/users/:id` _(auth, admin)_
- `GET /api/auth/users/:id`

### Products & Bidding — `/api/products`
- `GET /api/products` (supports `?category=` and `?postedBy=`) · `GET /api/products/:id`
- `POST /api/products/create-product` _(auth)_
- `PATCH /api/products/update-product/:id` _(auth, owner)_ · `DELETE /api/products/:id` _(auth, owner or admin)_
- `POST /api/products/place-bid/:id` · `POST /api/products/remove-bid/:id` _(auth)_
- `PATCH /api/products/select-winner/:id` · `PATCH /api/products/remove-winner/:id` _(auth, owner)_

### Cart — `/api/cart`
- `GET /api/cart` · `POST /api/cart/add` · `PATCH /api/cart/update` · `DELETE /api/cart/remove/:productId` · `DELETE /api/cart/clear` _(auth)_

### Orders — `/api/orders`
- `POST /api/orders/create-order` · `GET /api/orders/user-orders` · `GET /api/orders/seller-orders` _(auth)_
- `PATCH /api/orders/update-order/:orderId` _(auth, buyer/seller/admin)_

### Uploads — `/api/upload`
- `POST /api/upload/image` — Upload image to Cloudinary _(auth)_

---

## Getting Started

### Prerequisites
- **Node.js** 18+
- **MongoDB Atlas** cluster (or local MongoDB instance)
- A [Cloudinary](https://cloudinary.com/) account for image uploads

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

Update `mern/backend/.env`:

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

Set `mern/frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (backend runs on [http://localhost:5000](http://localhost:5000)).

---

## Available Scripts & Verification

| Command                                | Description                                         |
| -------------------------------------- | --------------------------------------------------- |
| `cd mern/backend && npm run start:dev` | Start backend API with hot reload                   |
| `cd mern/backend && npm start`         | Start production backend server (`node index.js`)   |
| `cd mern/frontend && npm run dev`      | Start frontend Vite dev server                      |
| `cd mern/frontend && npm run lint`     | Run ESLint across frontend source files             |
| `cd mern/frontend && npm run build`    | Build production frontend bundle (`dist`)           |

---

## Deployment

### Backend (`mern/backend`) — Render / Railway
- **Root Directory:** `mern/backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start` (`node index.js`)
- **Health Check Path:** `/api/health`
- **Environment Variables:** `NODE_ENV=production`, `DB_URL`, `JWT_SECRET_KEY`, `CORS_ORIGIN=https://<your-frontend>.vercel.app`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.

### Frontend (`mern/frontend`) — Vercel
- **Root Directory:** `mern/frontend` (includes `vercel.json` for SPA route rewrites)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:** `VITE_API_URL=https://<your-backend>.onrender.com` (no trailing slash)

---

## Security Notes

- **Secret Protection**: Never commit `.env` files, MongoDB URIs, `JWT_SECRET_KEY`, or Cloudinary secrets.
- **Role & Ownership Enforcement**: Admin endpoints require both `verifyToken` and `verifyAdmin`; product edits/deletes, bid winner selection, image uploads, and order status updates enforce authentication and ownership checks server-side.
- **CORS & Cookie Boundaries**: Origins are validated against `CORS_ORIGIN`/`CLIENT_URL` allowlists with `httpOnly` cookie authentication.

---

## Author

**Yeaish Turj**

---

<div align="center">

Built with React · Redux Toolkit · Express · MongoDB · Tailwind CSS

</div>

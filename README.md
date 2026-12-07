<div align="center">

# 🛒 MOHALLA EXPRESS

### *Your Neighbourhood Kirana, Just a Click Away.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**A hyperlocal grocery delivery platform that digitizes existing neighbourhood kirana stores — no dark stores, no warehouses, no inventory investment.**

[🚀 Live Demo](#getting-started) · [📖 Business Model](#business-model) · [🔑 Demo Credentials](#demo-credentials) · [🗂 Project Structure](#project-structure)

---

</div>

## What is Mohalla Express?

Mohalla Express connects three groups of people in one platform:

- **Customers** who want daily groceries delivered from a store they already trust
- **Kirana shopkeepers** who want to go digital without changing anything about how they run their store
- **Local delivery partners** who earn by fulfilling hyperlocal orders in their neighbourhood

The model is asset-light by design. We do not own inventory, rent dark stores, or build warehouses. We plug into infrastructure that already exists in every Indian mohalla.

> **Demo project** — The app runs entirely in the browser using `localStorage`. There is no backend, no real payment processing, and no server-side authentication. It is built for investor demos and product presentations.

---

## Screenshots

| Customer Homepage | Shop Page | Kirana Dashboard |
|:-:|:-:|:-:|
| Browse stores & products | Add to cart & checkout | Manage orders & products |

| Delivery Dashboard | Admin Panel | Order Tracking |
|:-:|:-:|:-:|
| Accept & complete deliveries | Monitor platform activity | Live status timeline |

---

## Features

### For Customers
- Browse 50+ products across 8 grocery categories
- Search and filter by category or store
- Add to cart, adjust quantities, apply coupons
- Checkout with Cash on Delivery or Online payment
- WhatsApp ordering with pre-filled order message
- Order history with live status tracking timeline

### For Kirana Partners
- Dashboard with daily revenue, order count, and store stats
- Accept or reject incoming orders with one tap
- Update order status: Accepted → Preparing → Ready for Pickup
- Add, edit, and delete products with stock management
- Toggle store open/closed status
- Subscription plan overview

### For Delivery Partners
- View available delivery assignments
- Accept a delivery and see pickup + drop details
- Mark order as Picked Up → Out for Delivery → Delivered
- Delivery history with earnings overview

### For Admins
- Platform overview: customers, kirana partners, orders, revenue
- Manage and activate/deactivate users
- Approve or reject kirana store registrations
- Monitor all orders across the platform with status filters
- Live activity feed

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 (CSS-first config) |
| Icons | Lucide React |
| Charts | Recharts |
| State | React Context API + `localStorage` |
| Auth | Demo auth (localStorage session) |
| Database | None — fully client-side demo |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
# 1. Clone the repository
git clone https://github.com/your-username/mohalla-express.git
cd mohalla-express

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

> No `.env` file, no database setup, no backend required. The app works out of the box.

---

## Demo Credentials

Use these accounts to explore each role-based dashboard. All passwords are `demo123` except Admin.

| Role | Email | Password | Dashboard |
|------|-------|----------|-----------|
| 👤 Customer | `priya@demo.com` | `demo123` | `/shop`, `/cart`, `/orders` |
| 🏪 Kirana Partner | `ramesh@demo.com` | `demo123` | `/kirana` |
| 🚴 Delivery Partner | `arjun@demo.com` | `demo123` | `/delivery` |
| 🔧 Admin | `admin@mohalla.in` | `admin123` | `/admin` |

**Other demo customer accounts:**

| Name | Email | Password |
|------|-------|----------|
| Raj Malhotra | `raj@demo.com` | `demo123` |
| Sunita Verma | `sunita@demo.com` | `demo123` |
| Vikram Nair | `vikram@demo.com` | `demo123` |
| Meena Pillai | `meena@demo.com` | `demo123` |

**Other kirana accounts:**

| Store | Email | Password |
|-------|-------|----------|
| Agarwal Fresh Mart | `suresh@demo.com` | `demo123` |
| Joshi Kirana Corner | `kavita@demo.com` | `demo123` |
| Yadav Super Bazar | `mohan@demo.com` | `demo123` |
| Iyer Daily Needs | `lakshmi@demo.com` | `demo123` |

---

## Demo Data

The app is pre-seeded with realistic Indian grocery data:

- **5 kirana stores** across Delhi, Mumbai, and Bengaluru localities
- **50 products** across 8 categories (Atta, Rice, Dal, Milk, Eggs, Fruits, Vegetables, Snacks, etc.)
- **5 customers**, **4 delivery partners**, **1 admin**
- **8 sample orders** at various stages (Placed → Accepted → Preparing → Delivered)
- **4 discount coupons**: `WELCOME10`, `FLAT50`, `SAVE20`, `NEW100`
- **Reviews**, **support tickets**, and **activity feed** pre-populated

All INR prices. All names are Indian. All localities are real Indian neighbourhoods.

> Data is stored in `localStorage`. Clearing browser storage resets everything to the original seed data.

---

## End-to-End Demo Workflows

### Customer Flow
1. Login as `priya@demo.com`
2. Go to `/shop` → browse or search products
3. Add items to cart → go to `/cart`
4. Apply coupon `FLAT50` → proceed to checkout
5. Place order → track status at `/orders`

### Kirana Flow
1. Login as `ramesh@demo.com`
2. Go to `/kirana/orders` → accept the new order
3. Update status to Preparing → Ready for Pickup
4. Watch the customer's order page update live

### Delivery Flow
1. Login as `arjun@demo.com`
2. Go to `/delivery` → accept an available assignment
3. Mark as Picked Up → Out for Delivery → Delivered

### WhatsApp Ordering
1. Add items to cart as a customer
2. At checkout → select **WhatsApp** option
3. A pre-filled `wa.me` message opens with the full order summary

---

## Available Scripts

```bash
npm run dev       # Start development server (localhost:5173)
npm run build     # Type-check + production build → dist/
npm run preview   # Preview the production build locally
npm run lint      # Run Oxlint
```

---

## Project Structure

```
mohalla-express/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/           # Static images
│   ├── components/       # Shared UI components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   ├── OrderCard.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── Toast.tsx
│   ├── contexts/
│   │   └── CartContext.tsx
│   ├── data/
│   │   └── seed.ts       # All demo data (users, stores, products, orders)
│   ├── hooks/
│   │   ├── useCart.ts
│   │   ├── useSession.ts
│   │   └── useToast.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── ShopPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── OrdersPage.tsx
│   │   ├── OrderDetailPage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── BusinessModelPage.tsx
│   │   ├── admin/        # Admin dashboard pages
│   │   ├── delivery/     # Delivery partner pages
│   │   └── kirana/       # Kirana partner pages
│   ├── store/
│   │   └── useStore.ts   # Global state + localStorage persistence
│   ├── types/
│   │   └── index.ts      # All TypeScript types & interfaces
│   ├── utils/
│   │   ├── currency.ts   # INR formatter
│   │   └── date.ts       # Date utilities
│   ├── App.tsx           # Routes & providers
│   ├── main.tsx
│   └── index.css         # Tailwind v4 + brand tokens
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## Business Model

Mohalla Express earns revenue through:

1. **Monthly subscription** from kirana partner stores (Basic / Standard / Premium tiers)
2. **Per-order service fee** charged at checkout
3. **Premium store visibility** — featured placement in search results
4. **Promotional listings** — sponsored product slots

**Why this model works:**
- Zero inventory risk
- Zero warehouse rental
- Existing kirana infrastructure absorbed as supply
- Shared local delivery network
- Scales with density, not capital

---

## Competitive Advantage

| Factor | Quick Commerce (Blinkit, Zepto) | Mohalla Express |
|--------|--------------------------------|-----------------|
| Infrastructure | Owned dark stores | Existing kirana stores |
| Inventory | Platform-owned | Store-owned |
| Delivery promise | 10 min | 45–60 min |
| Local shopkeeper | Replaced | Empowered |
| Capex required | Very high | Near zero |
| Tier-2/3 viability | Limited | Core focus |
| Seller commission | High | Subscription-based |

---

## Important Notes

- This is a **demo MVP** built for investor presentations and product demos
- No real money moves. No real orders are placed. No real WhatsApp messages are sent
- The WhatsApp number `+91 9876500000` is a placeholder
- Passwords are stored in plain text in demo seed data — this is intentional for demo purposes only
- Do not deploy this to production without adding a real backend, authentication, and payment gateway

---

<div align="center">

**Built with ❤️ for Indian kiranas**

*Mohalla Express — Empowering local stores, one delivery at a time.*

</div>

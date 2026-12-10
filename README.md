# E-Commerce Platform (Go Backend)

A full-featured E-Commerce backend API built with **Go**, **Gin**, **PostgreSQL**, and **sqlc**, paired with a **Next.js** frontend in `/client`. It provides type-safe database access, **PASETO** token authentication with session management, role-based access control, and complete REST APIs for catalog management, shopping carts, orders, payments, reviews, and coupons.

## Tech Stack

- **Backend (`/server`)**: Go 1.22, Gin (`gin-gonic/gin`), `gin-contrib/cors`, Viper, `golang.org/x/crypto` (bcrypt)
- **Database & Queries**: PostgreSQL, `sqlc`, `golang-migrate`, `lib/pq`
- **Authentication**: PASETO (`o1egl/paseto`) with access & refresh tokens and PostgreSQL-backed sessions
- **Frontend (`/client`)**: Next.js 14 (App Router), React 18, TypeScript, Redux Toolkit, Material UI (`@mui/material`, `@mui/x-data-grid`), Tailwind CSS, Framer Motion, Formik, Yup, Lucide React

## Key Features

- **PASETO Authentication & Session Management**: Secure user registration and login with bcrypt password hashing, PASETO access/refresh tokens, token renewal, and session revocation on logout.
- **Role-Based Access Control**: Protected routes distinguishing authenticated customers (own addresses, carts, orders, payment methods, reviews) from administrators (catalog, variations, shipping methods, order statuses, and coupons).
- **Product Catalog & Variations**: Full CRUD for products, product items (SKUs, stock, pricing), variations, variation options, and product configurations, with category filtering and pagination.
- **Shopping Cart & Order Processing**: User shopping carts and cart items, order creation, order line items, shipping address/method updates, and order status tracking (`pending`, `confirmed`, `shipped`, `delivered`, `canceled`, `returned`, `refunded`).
- **Payment Methods & Reviews**: Customer payment method management with default card selection, plus product reviews with 1–5 ratings.
- **Coupons & Promotions**: Active coupon lookup, discount rates, date-range validity, and category-level coupon associations.

## Quick Start

1. Navigate to the backend directory:
   ```bash
   cd server
   ```
2. Create the Docker network, start PostgreSQL, and run database migrations:
   ```bash
   sudo docker network create ecommerce-network
   make postgres
   make createdb
   make migrateup
   ```
3. Review the environment configuration in `server/app.env` (database connection, server address, and token settings).
4. Start the Go API server:
   ```bash
   make server
   ```
5. Start the frontend in `/client`:
   ```bash
   cd client
   npm install
   npm run dev
   ```

## Access URLs

-- **Backend API**: `http://localhost:8080`
- **Frontend Web Application (`/client`)**: `http://localhost:3000`

# E-Commerce Web Application (Task 3 – Thiranex Internship)

A full-stack online store with product management, cart & checkout, user authentication and role-based access (Admin / User).

## Features

- **Product catalog** – browse, search by name, filter by category
- **Cart & checkout** – add to cart, change quantities, place order with shipping address
- **User login & role-based access** – JWT authentication, passwords hashed with bcrypt, `admin` and `user` roles
- **Backend REST APIs** – products and orders management
- **Database integration** – MongoDB (via Mongoose)
- **Admin panel** – add / edit / delete products, view all orders, update order status (order tracking)
- Stock is checked and deducted atomically at checkout; prices are always taken from the database (never trusted from the client)

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | HTML, CSS, Vanilla JavaScript (SPA) |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB + Mongoose                  |
| Auth     | JSON Web Tokens, bcryptjs           |

## Project Structure

```
ecommerce-app/
├── config/db.js            # MongoDB connection
├── middleware/auth.js      # protect (JWT) + adminOnly (role check)
├── models/                 # User, Product, Order schemas
├── routes/                 # auth, products, orders APIs
├── public/                 # frontend (index.html, css/, js/)
├── seed.js                 # sample data + admin/user accounts
├── server.js               # app entry point
├── package.json
└── .env.example
```

## Setup & Run

**Prerequisites:** Node.js 18+ and MongoDB (local) or a free MongoDB Atlas connection string.

```bash
# 1. install dependencies
npm install

# 2. create your env file and edit values
cp .env.example .env

# 3. (optional) load sample products + demo accounts
npm run seed

# 4. start the server
npm start
```

Open **http://localhost:5000**

### Demo accounts (created by `npm run seed`)

| Role  | Email           | Password   |
|-------|-----------------|------------|
| Admin | admin@shop.com  | Admin@123  |
| User  | user@shop.com   | User@123   |

## API Endpoints

| Method | Endpoint                  | Access  | Description                |
|--------|---------------------------|---------|----------------------------|
| POST   | /api/auth/register        | Public  | Register a new user        |
| POST   | /api/auth/login           | Public  | Login, returns JWT         |
| GET    | /api/auth/me              | User    | Current user               |
| GET    | /api/products             | Public  | List products (`?q=&category=`) |
| GET    | /api/products/:id         | Public  | Single product             |
| POST   | /api/products             | Admin   | Create product             |
| PUT    | /api/products/:id         | Admin   | Update product             |
| DELETE | /api/products/:id         | Admin   | Delete product             |
| POST   | /api/orders               | User    | Place order (checkout)     |
| GET    | /api/orders/my            | User    | My orders                  |
| GET    | /api/orders               | Admin   | All orders                 |
| PUT    | /api/orders/:id/status    | Admin   | Update order status        |

Send the token as `Authorization: Bearer <token>`.

## Expected Outcome

Hands-on experience building a complex full-stack application: REST API design, authentication & authorization, database modelling, and a real-world shopping flow.

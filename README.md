# E-Commerce Web Application

## About the Project

This is a full-stack E-Commerce Web Application developed as part of my internship project. The main idea behind this project is to create a simple online shopping platform where users can browse products, add items to their cart and place orders.

The application also includes an admin section that allows the administrator to manage products and track customer orders.

I built this project using HTML, CSS, JavaScript, Node.js, Express.js and MongoDB.

## Features

- User registration and login.
- Browse and search for products.
- Filter products based on categories.
- Add products to the shopping cart.
- Update product quantities and place orders.
- View personal order details.
- Separate access for Admin and User.
- Admin can add, edit and delete products.
- Admin can view orders and update order status.
- Secure login using JWT authentication.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication**
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
ECOMMERCE-APP/
│
├── config/
├── middleware/
├── models/
├── routes/
├── public/
│   ├── css/
│   ├── js/
│   └── index.html
│
├── server.js
├── seed.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## How to Run the Project

Follow these steps to run the application on your computer.

**1. Clone the repository**

```bash
git clone https://github.com/Sugunaa-S/ECOMMERCE-APP.git
```

**2. Open the project folder**

```bash
cd ECOMMERCE-APP
```

**3. Install the required packages**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file using `.env.example` as a reference and add your MongoDB connection string and required configuration values.

**5. Add sample data (optional)**

```bash
npm run seed
```

**6. Start the application**

```bash
npm start
```

Open your browser and visit:

`http://localhost:5000`

## What I Learned

While working on this project, I got practical experience in building a full-stack web application. I learned how the frontend communicates with the backend, how to connect MongoDB with Node.js, how user authentication works and how to manage product and order information.

This project also helped me improve my understanding of JavaScript, REST APIs and database operations.

## Author

**Suguna S**

GitHub: https://github.com/Sugunaa-S

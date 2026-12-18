// Run once:  npm run seed
// Creates sample products plus an admin and a normal user.
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

const img = (seed) => `https://picsum.photos/seed/${seed}/400/300`;

const products = [
  { name: 'Wireless Headphones', description: 'Over-ear Bluetooth headphones with 30h battery.', price: 2499, category: 'Electronics', stock: 25, image: img('headphones') },
  { name: 'Smart Watch', description: 'Fitness tracking, heart-rate and notifications.', price: 3999, category: 'Electronics', stock: 15, image: img('smartwatch') },
  { name: 'Mechanical Keyboard', description: 'RGB backlit mechanical keyboard, blue switches.', price: 1999, category: 'Electronics', stock: 30, image: img('keyboard') },
  { name: 'Running Shoes', description: 'Lightweight breathable running shoes.', price: 1799, category: 'Fashion', stock: 40, image: img('shoes') },
  { name: 'Cotton T-Shirt', description: '100% cotton regular-fit t-shirt.', price: 499, category: 'Fashion', stock: 100, image: img('tshirt') },
  { name: 'Backpack', description: 'Water-resistant 25L laptop backpack.', price: 1299, category: 'Accessories', stock: 50, image: img('backpack') },
  { name: 'Stainless Steel Bottle', description: 'Insulated 750ml bottle, keeps drinks cold for 24h.', price: 699, category: 'Home', stock: 60, image: img('bottle') },
  { name: 'Desk Lamp', description: 'LED desk lamp with 3 brightness levels.', price: 899, category: 'Home', stock: 35, image: img('lamp') },
];

(async () => {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Inserted ${products.length} products`);

  const accounts = [
    { name: 'Admin', email: 'admin@shop.com', password: 'Admin@123', role: 'admin' },
    { name: 'Demo User', email: 'user@shop.com', password: 'User@123', role: 'user' },
  ];
  for (const acc of accounts) {
    if (!(await User.findOne({ email: acc.email }))) {
      await User.create(acc); // password is hashed by the model hook
      console.log(`Created ${acc.role}: ${acc.email} / ${acc.password}`);
    }
  }
  await mongoose.disconnect();
  console.log('Seeding done');
})();

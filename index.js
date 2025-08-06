const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware: CORS must be set once, before routes
app.use(cors({
  origin: ['http://localhost:5173','https://book-store-frontend-sage.vercel.app'], // no trailing slash here
  credentials: true,
}));

app.use(express.json());

// Routes
const bookRoutes = require('./src/books/book.route');
const orderRoutes = require('./src/orders/order.route');
const userRoutes = require("./src/users/user.route");
const adminRoutes = require("./src/stats/admin.stats")

app.use('/api/books', bookRoutes);
app.use('/api/orders', orderRoutes);
app.use("/api/auth", userRoutes)
app.use("/api/admin", adminRoutes)

// Test route
app.get('/', (req, res) => {
  res.send("Book store server is running!");
});

// Connect to MongoDB and start server
async function main() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("MongoDB connected successfully!");

    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }
}

main();
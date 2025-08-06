// src/orders/order.route.js

const express = require("express");
const router = express.Router();
const { createAOrder, getOrderByEmail } = require("./order.controller");

// Route: POST /api/orders
router.post("/", createAOrder);

// get Order by user email
router.get("/email/:email", getOrderByEmail);

module.exports = router;

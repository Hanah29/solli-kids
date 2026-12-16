
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrderById,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");

// All order routes require customer login

// POST: Place a new order
router.post("/", authMiddleware, createOrder);

// GET: Get all orders belonging to logged-in customer
router.get("/my-orders", authMiddleware, getMyOrders);

// GET: Get one specific order belonging to logged-in customer
router.get("/:id", authMiddleware, getOrderById);

module.exports = router;

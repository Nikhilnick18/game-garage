import express from "express";

import {
  createOrder,
  getMyOrders,
} from "../controllers/orderController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Create order
router.post(
  "/",
  authMiddleware,
  createOrder
);

// Get logged-in user's orders
router.get(
  "/my-orders",
  authMiddleware,
  getMyOrders
);

export default router;
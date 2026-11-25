const express = require("express");
const router = express.Router();

const adminMiddleware = require("../middleware/admin.middleware")
const authMiddleware = require("../middleware/auth.middleware");
const {
  createOrder,
  getMyOrders,
  getSingleOrder,
    cancelOrder,
  getAllOrders,
  updateOrderStatus,
    updatePaymentStatus,
} = require("../controllers/order.controllers");

router.post("/create", authMiddleware, createOrder);
router.get("/my-orders", authMiddleware, getMyOrders);
// Cancel Order
router.patch("/cancel/:orderId", authMiddleware, cancelOrder);

// // User Only - Get Single Order
router.get("/my-orders/:orderId", authMiddleware, getSingleOrder);

// // Admin Routes
router.get("/all-orders", authMiddleware, adminMiddleware, getAllOrders);

router.patch(
  "/update-status/:orderId",
  authMiddleware,
  adminMiddleware,
  updateOrderStatus,
);

// paymentstatus update
router.patch(
  "/update-payment-status/:orderId",
  updatePaymentStatus
);
module.exports = router;

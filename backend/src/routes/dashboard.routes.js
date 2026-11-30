const express = require("express");
const router = express.Router();

// Dashboard Controller
const {
  getDashboardStats,
  getMonthlyRevenue,
  getMonthlyOrders,
  getOrderStatus,
} = require("../controllers/dashboard.controller");

// GET ADMIN DASHBOARD STATISTICS
router.get("/stats", getDashboardStats);

router.get("/monthly-revenue", getMonthlyRevenue);

router.get("/monthly-orders", getMonthlyOrders);

router.get("/order-status", getOrderStatus);
module.exports = router;

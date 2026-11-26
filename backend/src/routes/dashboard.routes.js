const express = require("express");
const router = express.Router();

// Dashboard Controller
const { getDashboardStats } = require("../controllers/dashboard.controller");

// GET ADMIN DASHBOARD STATISTICS
router.get("/stats", getDashboardStats);

module.exports = router;

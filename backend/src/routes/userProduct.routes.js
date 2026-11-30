const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
} = require("../controllers/userProduct.controller");

// USER: GET ALL ACTIVE PRODUCTS
router.get("/products", getProducts);

// USER: GET SINGLE PRODUCT BY ID
router.get("/products/:id", getProductById);

module.exports = router;
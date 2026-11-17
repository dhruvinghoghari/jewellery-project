
const express = require("express");
const router = express.Router();

const { getProducts } = require("../controllers/userProduct.controller");

// USER: GET ALL ACTIVE PRODUCTS WITHOUT LIMIT
router.get("/products", getProducts);

module.exports = router;

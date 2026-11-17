const express = require("express");
const router = express.Router();

const image = require("../services/storage");

const {
  addproduct,
  getAllProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/addproduct.controllers");

const adminMiddleware = require("../middleware/admin.middleware");
const authMiddleware = require("../middleware/auth.middleware");

// ADMIN: ADD PRODUCT
router.post(
  "/addproduct",
  authMiddleware,
  adminMiddleware,
  image.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "images", maxCount: 3 },
  ]),
  addproduct,
);

// ADMIN: GET ALL PRODUCTS WITH PAGINATION
router.get("/products", getAllProduct);

// ADMIN: UPDATE PRODUCT
router.patch(
  "/products/:id",
  authMiddleware,
  adminMiddleware,
  image.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "images", maxCount: 3 },
  ]),
  updateProduct,
);

// ADMIN: DELETE PRODUCT
router.delete("/products/:id", authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;

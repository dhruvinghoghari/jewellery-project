
const express = require("express");
const router = express.Router();
const {
  addCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
  updateCategoryStatus,
} = require("../controllers/category.controllers");

// Add Category
router.post("/add", addCategory);

// Get All Categories
router.get("/all", getAllCategories);

// Update Category
router.put("/update/:id", updateCategory);

// Delete Category
router.delete("/delete/:id", deleteCategory);

// Update Category Status
router.patch("/status/:id", updateCategoryStatus);

module.exports = router;

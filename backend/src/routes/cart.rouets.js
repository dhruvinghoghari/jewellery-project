
const express = require("express");
const router = express.Router();

const {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} = require("../controllers/cart.controllers");

const authMiddleware = require("../middleware/auth.middleware");

// All cart APIs require login
router.use(authMiddleware);

router.get("/", getCart);
router.post("/add", addToCart);

// Update quantity: PUT /api/cart/update
router.put("/update", updateCartQuantity);

// Remove product: DELETE /api/cart/remove/:productId
router.delete("/remove/:productId", removeFromCart);

// Clear cart
router.delete("/clear", clearCart);

module.exports = router;

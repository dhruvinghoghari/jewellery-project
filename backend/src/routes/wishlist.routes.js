
const express = require("express");

const {
  AddWishlist,
  GetWishlist,
  RemoveWishlist,
} = require("../controllers/wishlist.controllers");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/add", authMiddleware, AddWishlist);
router.get("/", authMiddleware, GetWishlist);
router.delete("/remove", authMiddleware, RemoveWishlist);

module.exports = router;

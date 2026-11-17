
const mongoose = require("mongoose");

const WishlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "addProduct",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Same user cannot add the same product twice
WishlistSchema.index(
  { user: 1, product: 1 },
  { unique: true }
);

const WishlistModel = mongoose.model("Wishlist", WishlistSchema);

module.exports = WishlistModel;

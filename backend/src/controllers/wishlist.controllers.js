
const mongoose = require("mongoose");
const WishlistModel = require("../models/wishlist");
const ProductModel = require("../models/addproduct");

// ADD PRODUCT TO WISHLIST
async function AddWishlist(req, res) {
  try {
    const userId = req.user?._id || req.user?.id;
    const { productId } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Valid Product ID is required",
      });
    }

    const product = await ProductModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Check whether product already exists
    const alreadyAdded = await WishlistModel.findOne({
      user: userId,
      product: productId,
    });

    if (alreadyAdded) {
      return res.status(200).json({
        success: true,
        alreadyExists: true,
        message: "Product is already in wishlist",
        wishlist: alreadyAdded,
      });
    }

    // Add product as a separate wishlist document
    const wishlist = await WishlistModel.create({
      user: userId,
      product: productId,
    });

    return res.status(201).json({
      success: true,
      message: "Product added to wishlist successfully",
      wishlist,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({
        success: true,
        alreadyExists: true,
        message: "Product is already in wishlist",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to add product to wishlist",
    });
  }
}


// GET USER WISHLIST
async function GetWishlist(req, res) {
  try {
    const userId = req.user?._id || req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    const wishlist = await WishlistModel.find({
      user: userId,
    })
      .populate("product")
      .sort({ createdAt: -1 });

    // Remove deleted products
    const validWishlist = wishlist.filter(
      (item) => item.product
    );

    return res.status(200).json({
      success: true,
      message: "Wishlist fetched successfully",
      totalWishlist: validWishlist.length,
      wishlist: validWishlist,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch wishlist",
    });
  }
}


// REMOVE PRODUCT FROM WISHLIST
async function RemoveWishlist(req, res) {
  try {
    const userId = req.user?._id || req.user?.id;
    const { productId } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Valid Product ID is required",
      });
    }

    const wishlist = await WishlistModel.findOneAndDelete({
      user: userId,
      product: productId,
    });

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: "Product not found in wishlist",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product removed from wishlist successfully",
      removedProduct: wishlist.product,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to remove product from wishlist",
    });
  }
}


module.exports = {
  AddWishlist,
  GetWishlist,
  RemoveWishlist,
};

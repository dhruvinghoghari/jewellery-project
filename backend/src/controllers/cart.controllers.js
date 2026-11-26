const mongoose = require("mongoose");
const Cart = require("../models/cart");
const Product = require("../models/addproduct");

// Get logged-in user ID
const getUserId = (req) => req.user?._id || req.user?.id;

// Format cart response for frontend
const formatCart = (cart) => {
  const items = (cart?.items || [])
    .filter((item) => item.product)
    .map((item) => {
      const product =
        typeof item.product.toObject === "function"
          ? item.product.toObject()
          : item.product;

      return {
        ...product,
        _id: product._id,
        product: product._id,
        productname: item.productname || product.productname,
        price: item.price ?? product.price,
        quantity: item.quantity,
        stock: product.stock ?? item.stock,
      };
    });

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return {
    success: true,
    items,
    cartCount,
    cartTotal,
  };
};

// GET /api/cart
exports.getCart = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    let cart = await Cart.findOne({ user: userId }).populate("items.product");

    if (!cart) {
      cart = await Cart.create({
        user: userId,
        items: [],
      });
    }

    return res.status(200).json(formatCart(cart));
  } catch (error) {
    console.error("GET CART ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch cart",
      error: error.message,
    });
  }
};

// POST /api/cart/add
exports.addToCart = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { productId, quantity = 1 } = req.body;

    const addQuantity = Number(quantity);

    if (!Number.isInteger(addQuantity) || addQuantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID is required",
      });
    }

    const product = await Product.findById(productId);

    if (!product || product.status !== "Active") {
      return res.status(404).json({
        success: false,
        message: "Product not found or inactive",
      });
    }

    if (product.stock < 1) {
      return res.status(400).json({
        success: false,
        message: "Product is out of stock",
      });
    }

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId,
    );

    if (existingItem) {
      const totalQuantity = existingItem.quantity + addQuantity;

      if (totalQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} items are available`,
        });
      }

      existingItem.quantity = totalQuantity;
      existingItem.productname = product.productname;
      existingItem.price = product.price;
      existingItem.stock = product.stock;
    } else {
      if (addQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} items are available`,
        });
      }

      cart.items.push({
        product: product._id,
        productname: product.productname,
        price: product.price,
        quantity: addQuantity,
        stock: product.stock,
      });
    }

    await cart.save();
    await cart.populate("items.product");

    return res.status(200).json({
      ...formatCart(cart),
      message: "Product added to cart successfully",
    });
  } catch (error) {
    console.error("ADD TO CART ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add product to cart",
      error: error.message,
    });
  }
};

// PUT /api/cart/update
// Body: { productId, quantity }
exports.updateCartQuantity = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { productId, quantity } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID is required",
      });
    }

    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId,
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    const product = await Product.findById(productId);

    if (!product || product.status !== "Active") {
      return res.status(404).json({
        success: false,
        message: "Product not found or inactive",
      });
    }

    if (newQuantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} items are available`,
      });
    }

    item.quantity = newQuantity;
    item.productname = product.productname;
    item.price = product.price;
    item.stock = product.stock;

    await cart.save();
    await cart.populate("items.product");

    return res.status(200).json({
      ...formatCart(cart),
      message: "Cart quantity updated successfully",
    });
  } catch (error) {
    console.error("UPDATE CART ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update cart",
      error: error.message,
    });
  }
};

// DELETE /api/cart/remove/:productId
exports.removeFromCart = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { productId } = req.params;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID is required",
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId,
    );

    await cart.save();
    await cart.populate("items.product");

    return res.status(200).json({
      ...formatCart(cart),
      message: "Product removed from cart",
    });
  } catch (error) {
    console.error("REMOVE FROM CART ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove product",
      error: error.message,
    });
  }
};

// DELETE /api/cart/clear
exports.clearCart = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(200).json({
        success: true,
        items: [],
        cartCount: 0,
        cartTotal: 0,
        message: "Cart is already empty",
      });
    }

    cart.items = [];
    await cart.save();

    return res.status(200).json({
      success: true,
      items: [],
      cartCount: 0,
      cartTotal: 0,
      message: "Cart cleared successfully",
    });
  } catch (error) {
    console.error("CLEAR CART ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to clear cart",
      error: error.message,
    });
  }
};

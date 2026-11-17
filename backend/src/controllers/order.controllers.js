const Order = require("../models/order");
const Cart = require("../models/cart");
const Product = require("../models/addproduct");
const authModel = require("../models/auth");
const mongoose = require("mongoose");

const getUserId = (req) => {
  return req.user?.id;
};

const createOrder = async (req, res) => {
  try {
    const userId = getUserId(req);

    // Get Checkout Details
    const { fullname, phone, address, city, state, country, pincode, notes } =
      req.body;

    // Validate Required Fields
    if (
      !fullname ||
      !phone ||
      !address ||
      !city ||
      !state ||
      !country ||
      !pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required checkout details",
      });
    }

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    const user = await authModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not found",
      });
    }

    // Get user email from database
    const userEmail = user.email;

    // Get user's cart
    const cart = await Cart.findOne({
      user: userId,
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty",
      });
    }

    // Create order items
    const orderItems = [];

    let subtotal = 0;
    let gstAmount = 0;

    // Check each cart product
    for (const item of cart.items) {
      const product = item.product;

      // Product not found
      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      // Check product status
      if (product.status !== "Active") {
        return res.status(400).json({
          success: false,
          message: `${product.productname} is not available`,
        });
      }

      // Check product stock
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} quantity available for ${product.productname}`,
        });
      }

      // Product Price and GST

      const price = product.price;
      const quantity = item.quantity;
      const gst = product.gst || 0;

      // calcaulate Amount

      const itemTotal = price * quantity;
      const itemGst = (itemTotal * gst) / 100;

      // Update Subtotal and GST

      subtotal += itemTotal;
      gstAmount += itemGst;

      // Add Product to Order Items
      orderItems.push({
        product: product._id,
        productname: product.productname,
        thumbnail: product.thumbnail,
        price,
        quantity,
        gst,
        itemTotal,
        gstAmount: itemGst,
      });
    }

    // Shipping Calculation
    const shipping = 0;

    // Final Order Total
    const total = subtotal + gstAmount + shipping;

    // Generate Order ID
    const randomNumber = Math.floor(100000 + Math.random() * 900000);

    const orderId = `ORD-${randomNumber}`;

    // Create New Order
    const newOrder = await Order.create({
      orderId,
      user: userId,
      orderItems,

      customer: {
        fullname,
        email: userEmail,
        phone,
      },

      shippingAddress: {
        address,
        city,
        state,
        country,
        pincode,
      },

      notes: notes || "",
      subtotal,
      gstAmount,
      shipping,
      total,

      paymentMethod: "COD",
      paymentStatus: "Pending",
      orderStatus: "Processing",
    });

    // Update Product Stock
    for (const item of orderItems) {
      const updatedProduct = await Product.findOneAndUpdate(
        {
          _id: item.product,
          stock: { $gte: item.quantity },
          status: "Active",
        },
        {
          $inc: {
            stock: -item.quantity,
          },
        },
        { new: true },
      );

      if (!updatedProduct) {
        await Order.findByIdAndDelete(newOrder._id);

        return res.status(400).json({
          success: false,
          message: `${item.productname} is out of stock`,
        });
      }
    }

    // Clear User Cart
    cart.items = [];
    await cart.save();

    // Success Response
    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    console.log("Create Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating order",
    });
  }
};

// Get My Orders
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({ user: userId })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "My orders fetched successfully",
      totalOrders: orders.length,
      orders,
    });

  } catch (error) {
    console.log("Get My Orders Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch my orders",
    });
  }
};

// Get Single Order Details
const getSingleOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { orderId } = req.params;

    const order = await Order.findOne({
      orderId,
      user: userId,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order details fetched successfully",
      order,
    });

  } catch (error) {
    console.log("Get Single Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch order details",
    });
  }
};


// Admin - Get All Orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "All orders fetched successfully",
      totalOrders: orders.length,
      orders,
    });

  } catch (error) {
    console.log("Get All Orders Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch all orders",
    });
  }
};


// Admin - Update Order Status
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    const allowedStatus = [
      "Processing",
      "Confirmed",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatus.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findOneAndUpdate(
      { orderId },
      { orderStatus },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });

  } catch (error) {
    console.log("Update Order Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update order status",
    });
  }
};

module.exports = { createOrder,getMyOrders,getSingleOrder,getAllOrders,updateOrderStatus}
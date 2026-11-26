const addProductModel = require("../models/addproduct");
const Order = require("../models/order");
const mongoose = require("mongoose");

const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      fullname,
      email,
      phone,
      address,
      city,
      state,
      country,
      pincode,
      items,
      paymentMethod,
    } = req.body;

    // Required Fields Validation
    if (
      !fullname ||
      !email ||
      !phone ||
      !address ||
      !city ||
      !state ||
      !country ||
      !pincode ||
      !items ||
      !paymentMethod
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required order details",
      });
    }

    // Payment Method Validation
    if (paymentMethod !== "cod") {
      return res.status(400).json({
        success: false,
        message: "Only Cash on Delivery payment is available",
      });
    }

    // Items Validation
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid products data",
      });
    }

    const orderItems = [];

    let subtotal = 0;
    let gstAmount = 0;

    // Loop Through Products
    for (const item of items) {
      const productId = item.product;

      const product = await addProductModel.findById(productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      if (product.status !== "Active") {
        return res.status(400).json({
          success: false,
          message: `${product.productname} is currently unavailable`,
        });
      }

      // Quantity Validation
      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        return res.status(400).json({
          success: false,
          message: "Invalid product quantity",
        });
      }

      // Stock Validation
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} quantity available for ${product.productname}`,
        });
      }

      const price = product.price;
      const gst = product.gst || 0;

      const itemSubtotal = price * item.quantity;
      const itemGstAmount = (itemSubtotal * gst) / 100;

      subtotal += itemSubtotal;
      gstAmount += itemGstAmount;

      // Store Product Details
      orderItems.push({
        product: product._id,
        productname: product.productname,
        thumbnail: product.thumbnail,
        price: price,
        quantity: item.quantity,
        gst: gst,
        gstAmount: itemGstAmount,
        subtotal: itemSubtotal,
      });
    }

    const shipping = 0;

    const total = subtotal + gstAmount + shipping;

    const orderId = `JWL-${Date.now()}`;

    const newOrder = new Order({
      user: userId,

      fullname,
      email,
      phone,

      address,
      city,
      state,
      country,
      pincode,

      items: orderItems,

      subtotal,
      gstAmount,
      shipping,
      total,

      paymentMethod,
      paymentStatus: "Pending",

      orderId,
      orderStatus: "Pending",
    });

    await newOrder.save();

    // Update Product Stock 10 che 1 order karo to 9 batave
    for (const item of orderItems) {
      await addProductModel.findByIdAndUpdate(item.product, {
        $inc: {
          stock: -item.quantity,
        },
      });
    }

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

    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      message: "My Orders Fetch Successfully",
      totalOrders: orders.length,
      orders,
    });
  } catch (error) {
    console.log("Get My Orders Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching orders",
    });
  }
};

// Get Single Order
const getSingleOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const orderId = req.params.orderId;

    const order = await Order.findOne({
      orderId: orderId,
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
      message: "Order fetched successfully",
      order,
    });
  } catch (error) {
    console.log("Get Single Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching order",
    });
  }
};

// cancelorder

const cancelOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    const orderId = req.params.orderId;
    const order = await Order.findOne({
      orderId: orderId,
      user: userId,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.orderStatus !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending orders can be cancelled",
      });
    }

    order.orderStatus = "Cancelled";

    await order.save();

    for (const item of order.items) {
      await addProductModel.findByIdAndUpdate(item.product, {
        $inc: {
          stock: item.quantity,
        },
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    console.log("Cancel Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while cancelling order",
    });
  }
};

// Admin Order Management

// Admin - Get All Orders
const getAllOrders = async (req, res) => {
  try {
    // Search & Status Filter
    const { search, status } = req.query;
    let query = {};

    // Pagination
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);

    const requestedLimit = Number(req.query.limit ?? 10);

    const allowedLimits = [10, 20, 30, 50, 70, 100];

    const limit = allowedLimits.includes(requestedLimit) ? requestedLimit : 10;

    const skip = (page - 1) * limit;

    // Status Filter
    if (status && status !== "All") {
      query.orderStatus = status;
    }

    // Search Filter
    if (search) {
      const searchValue = search.trim();

      query.$or = [
        { orderId: { $regex: searchValue, $options: "i" } },
        { "items.productname": { $regex: searchValue, $options: "i" } },
      ];
    }

    const [
      orders,
      totalOrders,
      pendingOrders,
      deliveredOrders,
      cancelledOrders,
    ] = await Promise.all([
      Order.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),

      Order.countDocuments(query),

      Order.countDocuments({ orderStatus: "Pending" }),

      Order.countDocuments({ orderStatus: "Delivered" }),

      Order.countDocuments({ orderStatus: "Cancelled" }),
    ]);

    return res.status(200).json({
      success: true,
      message: "All Orders Fetched Successfully",

      totalOrders,
      pendingOrders,
      deliveredOrders,
      cancelledOrders,

      currentPage: page,
      totalPages: Math.ceil(totalOrders / limit),
      limit,
      orders,
    });
  } catch (error) {
    console.log("Get All Orders Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching all orders",
    });
  }
};

// Admin - Update Order Status
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    // Allowed Order Status
    const allowedStatus = [
      "Pending",
      "Confirmed",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    // Validate Order Status
    if (!allowedStatus.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Order Status",
      });
    }

    // Validate MongoDB Order ID
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Order ID",
      });
    }

    // Find Order By MongoDB ID
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order Not Found",
      });
    }

    // Already Cancelled Order Check
    if (order.orderStatus === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "This order is already cancelled",
      });
    }

    // Update Order Status
    order.orderStatus = orderStatus;

    await order.save();

    // Restore Product Stock When Admin Cancels Order
    if (orderStatus === "Cancelled") {
      for (const item of order.items) {
        await addProductModel.findByIdAndUpdate(item.product, {
          $inc: {
            stock: item.quantity,
          },
        });
      }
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
      message: "Something went wrong while updating order status",
    });
  }
};

// Admin - Update Payment Status
const updatePaymentStatus = async (req, res) => {
  try {

    const { orderId } = req.params;
const { paymentStatus } = req.body;

const allowedPaymentStatus = ["Pending", "Paid", "Failed"];

if (!allowedPaymentStatus.includes(paymentStatus)) {
  return res.status(400).json({
    success: false,
    message: "Invalid Payment Status",
  });
}

if (!mongoose.Types.ObjectId.isValid(orderId)) {
  return res.status(400).json({
    success: false,
    message: "Invalid Order ID",
  });
}

const order = await Order.findById(orderId);

if (!order) {
  return res.status(404).json({
    success: false,
    message: "Order Not Found",
  });
}

// COD Payment Validation
if (paymentStatus === "Paid") {
  if (order.paymentMethod === "cod" && order.orderStatus !== "Delivered") {
    return res.status(400).json({
      success: false,
      message: "COD payment can only be marked as Paid after delivery",
    });
  }

  if (order.orderStatus === "Cancelled") {
    return res.status(400).json({
      success: false,
      message: "Cancelled order payment cannot be marked as Paid",
    });
  }
}

order.paymentStatus = paymentStatus;

await order.save();

return res.status(200).json({
  success: true,
  message: "Payment status updated successfully",
  order,
});

  } catch (error) {
  console.log("Update Payment Status Error:", error);

  return res.status(500).json({
    success: false,
    message: "Something went wrong while updating payment status",
  });
}
};

module.exports = {
  createOrder,
  getMyOrders,
  getSingleOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
   updatePaymentStatus,
};

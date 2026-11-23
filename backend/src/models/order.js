const mongoose = require("mongoose");

// 1. Order Product Schema
const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "addProduct",
    required: true,
  },

  productname: {
    type: String,
    required: true,
  },

  thumbnail: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
    min: 0,
  },

  quantity: {
    type: Number,
    required: true,
    min: 1,
  },

  gst: {
    type: Number,
    required: true,
    min: 0,
  },

  gstAmount: {
    type: Number,
    required: true,
    min: 0,
  },

  subtotal: {
    type: Number,
    required: true,
    min: 0,
  },
});

// 2. Main Order Schema
const orderSchema = new mongoose.Schema(
  {
    // Customer Information
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },

    fullname: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    // Delivery Address
    address: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    // Ordered Products
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: function (value) {
          return value.length > 0;
        },
        message: "Order must contain at least one product",
      },
    },

    // Price Details
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },

    gstAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    shipping: {
      type: Number,
      default: 0,
      min: 0,
    },

    total: {
      type: Number,
      required: true,
      min: 0,
    },

    // Payment Information
    paymentMethod: {
      type: String,
      enum: ["cod"],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },

    transactionId: {
      type: String,
      default: "",
    },

    // Order Information
    orderId: {
      type: String,
      required: true,
      unique: true,
    },

    orderStatus: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

// 3. Export Model
const Order = mongoose.model("Order", orderSchema);

module.exports = Order;

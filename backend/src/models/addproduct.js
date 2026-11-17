const mongoose = require("mongoose");

const addproductSchema = new mongoose.Schema(
  {
    productname: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: String,
      required: true,
    },

    material: {
      type: String,
      required: true,
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
    },

    size: {
      type: String,
      default: "",
    },

    weight: {
      type: String,
      required: true,
    },

    height: {
      type: String,
      required: true,
    },

    gst: {
      type: Number,
      default: 3,
      min: 0,
    },

    sku: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

    description: {
      type: String,
      required: true,
    },

    thumbnail: {
      type: String,
      required: true,
    },

    images: {
      type: [String],
      default: [],
      validate: {
        validator: function (value) {
          return value.length <= 3;
        },
        message: "Maximum 3 additional images are allowed",
      },
    },
  },
  {
    timestamps: true,
  },
);

const addProductModel = mongoose.model("addProduct", addproductSchema);

module.exports = addProductModel;

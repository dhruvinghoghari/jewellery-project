const addProductModel = require("../models/addproduct");
const Category = require("../models/category");
const mongoose = require("mongoose");

// USER: GET ACTIVE PRODUCTS
const getProducts = async (req, res) => {
  try {
    const search = String(req.query.search ?? "").trim();

    // Only Active products for User Panel
    const filter = {
      status: "Active",
    };

    // Only Active Categories
    const activeCategories = await Category.find({
      status: "Active",
    }).distinct("categoryName");

    filter.category = {
      $in: activeCategories,
    };

    // Search by product name
    if (search) {
      filter.productname = {
        $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i",
      };
    }

// MATERIAL FILTER
const materials = String(req.query.material ?? "")
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean);

if (materials.length > 0) {
  filter.material = {
    $in: materials.map(
      (material) =>
        new RegExp(
          material.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
          "i"
        )
    ),
  };
}

   

// CATEGORY FILTER - Match Category Suffix
const categories = String(req.query.category ?? "")
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean);

if (categories.length > 0) {
  const matchedCategories = activeCategories.filter((item) =>
    categories.some((selected) => {
      const regex = new RegExp(
        `(?:^|\\s)${selected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        "i"
      );

      return regex.test(item);
    })
  );

  filter.category = {
    $in: matchedCategories,
  };
}


// PRICE FILTER
const minPrice = Number(req.query.minPrice);
const maxPrice = Number(req.query.maxPrice);

const hasMinPrice =
  req.query.minPrice !== undefined &&
  req.query.minPrice !== "" &&
  Number.isFinite(minPrice) &&
  minPrice >= 0;

const hasMaxPrice =
  req.query.maxPrice !== undefined &&
  req.query.maxPrice !== "" &&
  Number.isFinite(maxPrice) &&
  maxPrice >= 0;

if (hasMinPrice || hasMaxPrice) {
  filter.price = {};

  if (hasMinPrice) {
    filter.price.$gte = minPrice;
  }

  if (hasMaxPrice) {
    filter.price.$lte = maxPrice;
  }
}



// AVAILABILITY FILTER
const availability = String(req.query.availability ?? "");

if (availability === "inStock") {
  filter.stock = {
    $gt: 0,
  };
} else if (availability === "outOfStock") {
  filter.stock = {
    $lte: 0,
  };
}


    const sortBy = String(req.query.sortBy || "newest");

    const sortOptions = {
      newest: { createdAt: -1 },
      name_asc: { productname: 1 },
      name_desc: { productname: -1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
    };

    const sort = sortOptions[sortBy] || sortOptions.newest;

    // Pagination
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);

    const requestedLimit = Number(req.query.limit ?? 10);

    const allowedLimits = [10, 20, 30, 50, 70, 100];

    const limit = allowedLimits.includes(requestedLimit) ? requestedLimit : 10;

    const skip = (page - 1) * limit;

    const [products, totalProducts] = await Promise.all([
      addProductModel.find(filter).sort(sort).skip(skip).limit(limit).lean(),

      addProductModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      totalProducts,
      currentPage: page,
      totalPages: Math.ceil(totalProducts / limit),
      limit,
      products,
    });
  } catch (error) {
    console.error("Get User Products Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};



// USER: GET SINGLE ACTIVE PRODUCT BY ID
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const activeCategories = await Category.find({
      status: "Active",
    }).distinct("categoryName");

    const product = await addProductModel.findOne({
      _id: id,
      status: "Active",
      category: { $in: activeCategories },
    }).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("Get Product By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch product",
    });
  }
};
module.exports = {
  getProducts,
  getProductById,
};

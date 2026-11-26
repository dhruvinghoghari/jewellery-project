const addProductModel = require("../models/addproduct");
const Category = require("../models/category");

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

    // Selected Category Filter
    const category = String(req.query.category ?? "").trim();

    if (category) {
      filter.$and = [
        {
          category: {
            $in: activeCategories,
          },
        },
        {
          category: {
            $regex: category,
            $options: "i",
          },
        },
      ];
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

module.exports = {
  getProducts,
};

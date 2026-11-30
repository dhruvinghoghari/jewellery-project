
const Category = require("../models/category");

// NORMALIZE CATEGORY NAME
const normalizeCategoryName = (name) => {
  return name
    .replace(/\s+/g, "")
    .toLowerCase();
};

// ADD CATEGORY
const addCategory = async (req, res) => {
  try {
    const { categoryName, status } = req.body;

    // Category Name Validation
    if (!categoryName || !categoryName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    // Status Validation
    if (status && !["Active", "Inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category status",
      });
    }

    // Format Category Name
    const formattedName = categoryName
      .trim()
      .replace(/\s+/g, " ");

    const normalizedName = normalizeCategoryName(formattedName);

    // Duplicate Category Check
    const allCategories = await Category.find({}, "categoryName");

    const existingCategory = allCategories.find(
      (item) =>
        normalizeCategoryName(item.categoryName) === normalizedName
    );

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
      });
    }

    // Create Category
    const newCategory = await Category.create({
      categoryName: formattedName,
      status: status || "Active",
    });

    return res.status(201).json({
      success: true,
      message: "Category added successfully",
      category: newCategory,
    });
  } catch (error) {
    console.log("Add Category Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET ALL CATEGORIES WITH SEARCH AND PAGINATION
const getAllCategories = async (req, res) => {
  try {
    const { search } = req.query;

    // SEARCH FILTER
    let query = {};

    if (search && search.trim()) {
      const searchValue = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      query.categoryName = {
        $regex: searchValue,
        $options: "i",
      };
    }

    // PAGINATION
    let page = Number(req.query.page ?? 1);
    let limit = Number(req.query.limit ?? 10);

    // PAGE VALIDATION
    if (!Number.isSafeInteger(page) || page < 1) {
      page = 1;
    }

    // ALLOWED LIMITS
    const allowedLimits = [10, 20, 30, 50, 70, 100];

    if (!allowedLimits.includes(limit)) {
      limit = 10;
    }

    // TOTAL CATEGORIES
    const totalCategories = await Category.countDocuments(query);

    // TOTAL PAGES
    const totalPages = Math.ceil(totalCategories / limit);

    // PAGE CLAMP
    page = Math.min(page, Math.max(1, totalPages));

    // SKIP
    const skip = (page - 1) * limit;

    // FETCH CATEGORIES
    const categories = await Category.find(query)
      .sort({
        createdAt: -1,
        _id: 1,
      })
      .skip(skip)
      .limit(limit)
      .lean();

    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      categories,
      filters: {
        search: search || "",
      },
      pagination: {
        currentPage: page,
        limit,
        totalCategories,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.log("Get All Categories Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// UPDATE CATEGORY
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { categoryName, status } = req.body;

    // Category Name Validation
    if (!categoryName || !categoryName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    // Status Validation
    if (status && !["Active", "Inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category status",
      });
    }

    // Find Category
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Format Category Name
    const formattedName = categoryName
      .trim()
      .replace(/\s+/g, " ");

    const normalizedName = normalizeCategoryName(formattedName);

    // Duplicate Category Check (Exclude Current Category)
    const allCategories = await Category.find(
      { _id: { $ne: id } },
      "categoryName"
    );

    const existingCategory = allCategories.find(
      (item) =>
        normalizeCategoryName(item.categoryName) === normalizedName
    );

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category name already exists",
      });
    }

    // Update Category
    category.categoryName = formattedName;

    if (status) {
      category.status = status;
    }

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    console.log("Update Category Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// DELETE CATEGORY
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    await Category.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.log("Delete Category Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// UPDATE CATEGORY STATUS
const updateCategoryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Status Validation
    if (!["Active", "Inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category status",
      });
    }

    // Find Category
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Update Status
    category.status = status;

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Category status updated successfully",
      category,
    });
  } catch (error) {
    console.log("Update Category Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// EXPORT CONTROLLERS
module.exports = {
  addCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
  updateCategoryStatus,
};

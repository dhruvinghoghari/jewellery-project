
const Category = require("../models/category");

// Add Category
const addCategory = async (req, res) => {
  try {
    const { categoryName, description, status } = req.body;

    // Check category name
    if (!categoryName || !categoryName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    // Check duplicate category
    const existingCategory = await Category.findOne({
      categoryName: categoryName.trim(),
    });

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
      });
    }

    // Create new category
    const newCategory = await Category.create({
      categoryName: categoryName.trim(),
      description,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Category added successfully",
      category: newCategory,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




// Get All Categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      totalCategories: categories.length,
      categories,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




// Update Category
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { categoryName, description, status } = req.body;

    // Check category exists
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Check empty category name
    if (categoryName !== undefined && !categoryName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name cannot be empty",
      });
    }

    // Check duplicate category name
    if (categoryName !== undefined) {
      const existingCategory = await Category.findOne({
        categoryName: categoryName.trim(),
        _id: { $ne: id },
      });

      if (existingCategory) {
        return res.status(400).json({
          success: false,
          message: "Category name already exists",
        });
      }
    }

    // Update category
    if (categoryName !== undefined) {
      category.categoryName = categoryName.trim();
    }

    if (description !== undefined) {
      category.description = description;
    }

    if (status !== undefined) {
      if (!["Active", "Inactive"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category status",
        });
      }

      category.status = status;
    }

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Category
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    // Find category
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Delete category
    await Category.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  addCategory,
  getAllCategories,
  updateCategory,
  deleteCategory
};

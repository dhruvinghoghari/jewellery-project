const addProductModel = require("../models/addproduct");
const uploadImage = require("../services/cloudinaryUpload");

// ================= ADD PRODUCT =================
const addproduct = async (req, res) => {
  try {
    const {
      productname,
      price,
      category,
      material,
      stock,
      size,
      weight,
      height,
      gst,
      sku,
      status,
      description,
    } = req.body;

    // Check duplicate product
    const existingProduct = await addProductModel.findOne({
      productname,
      price: Number(price),
      category,
      material,
      stock: Number(stock),
      weight,
      height,
      description,
    });

    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product already exists",
      });
    }

    // Thumbnail image
    if (!req.files || !req.files.thumbnail?.length) {
      return res.status(400).json({
        success: false,
        message: "Thumbnail image is required",
      });
    }


const thumbnailResult = await uploadImage(
  req.files.thumbnail[0].buffer,
  "jewelora/products"
);

const thumbnail = thumbnailResult.secure_url;

const uploadedImages = req.files.images || [];

if (uploadedImages.length > 3) {
  return res.status(400).json({
    success: false,
    message: "Maximum 3 additional images allowed",
  });
}

const images = await Promise.all(
  uploadedImages.map(async (file) => {
    const result = await uploadImage(
      file.buffer,
      "jewelora/products"
    );

    return result.secure_url;
  })
);

    const product = await addProductModel.create({
      productname,
      price: Number(price),
      category,
      material,
      stock: Number(stock),

      size,
      weight,
      height,
      gst: gst ? Number(gst) : 3,
      sku: sku?.trim() || undefined,

      status: status || "Active",
      description,
      thumbnail,
      images,
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET ALL PRODUCTS =================

const getAllProduct = async (req, res) => {
  try {
    // Search and status from frontend
    const search = String(req.query.search ?? "").trim();
    const status = String(req.query.status ?? "All");

    const filter = {};
    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        {
          productname: {
            $regex: escapedSearch, //$regex = text matching use
            $options: "i", // $options = uppercase and lowercase je search kare te
          },
        },
        {
          sku: {
            $regex: escapedSearch,
            $options: "i",
          },
        },
      ];
    }

    if (["Active", "Inactive"].includes(status)) {
      filter.status = status;
    }

    // 1. Get page number
    const requestedPage = Number(req.query.page ?? 1);

    let page =
      Number.isSafeInteger(requestedPage) && requestedPage > 0
        ? requestedPage
        : 1;

    //paition limit = ex.10 product and 5 select karu page 1 ma 5 page 2 ma 5 have  10 select karu atle page 1 ma 10 product aavse
    // 2. Get products per page (default 5)
    // Pagination limit for Admin Panel
    const requestedLimit = Number(req.query.limit ?? 10);

    const allowedLimits = [10, 20, 30, 50, 70, 100];

    const limit = allowedLimits.includes(requestedLimit) ? requestedLimit : 10;

    // 3. Count products matching current search/status filter
    const totalProducts = await addProductModel.countDocuments(filter); /// database ma check kare and filter thi.

    // 4. Global Active / Inactive counts
    const [totalActive, totalInactive] = await Promise.all([
      addProductModel.countDocuments({ status: "Active" }),
      addProductModel.countDocuments({ status: "Inactive" }),
    ]);

    // 4. Calculate total pages
    const totalPages = Math.ceil(totalProducts / limit);

    // 5. Validate page number
    page = Math.min(page, Math.max(1, totalPages));

    // 6. Calculate skip
    const skip = (page - 1) * limit;

    //sort by form frontend

    const sortBy = req.query.sortBy || "";

    const sortOptions = {
      productname_asc: { productname: 1 },
      productname_desc: { productname: -1 },

      price_asc: { price: 1 },
      price_desc: { price: -1 },

      category_asc: { category: 1 },
      category_desc: { category: -1 },

      stock_asc: { stock: 1 },
      stock_desc: { stock: -1 },

      sku_asc: { sku: 1 },
      sku_desc: { sku: -1 },
    };

    const sort = sortOptions[sortBy] || { createdAt: -1 };

    // 7. Get products for current page
    const products = await addProductModel
      .find(filter)
      .sort({ ...sort, _id: 1 })
      .skip(skip)
      .limit(limit)
      .lean();

    // 8. Send response
    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      products,
      totalActive,
      totalInactive,
      // Search and status details
      filters: {
        search,
        status,
      },
      pagination: {
        currentPage: page,
        limit,
        totalProducts,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error("Get Products Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

// ================= Update form=================

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await addProductModel.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const {
      productname,
      price,
      category,
      material,
      stock,
      size,
      weight,
      height,
      gst,
      sku,
      status,
      description,
      imageSlots,
    } = req.body;

    // Update normal product fields
    if (productname !== undefined) product.productname = productname;
    if (price !== undefined) product.price = Number(price);
    if (category !== undefined) product.category = category;
    if (material !== undefined) product.material = material;
    if (stock !== undefined) product.stock = Number(stock);
    if (size !== undefined) product.size = size;
    if (weight !== undefined) product.weight = weight;
    if (height !== undefined) product.height = height;
    if (gst !== undefined) product.gst = Number(gst);
    if (sku !== undefined) {
      product.sku = String(sku ?? "").trim() || undefined;
    }
    if (status !== undefined) product.status = status;
    if (description !== undefined) product.description = description;

   // Update main thumbnail using Cloudinary
if (req.files?.thumbnail?.length > 0) {
  const thumbnailResult = await uploadImage(
    req.files.thumbnail[0].buffer,
    "jewelora/products"
  );

  product.thumbnail = thumbnailResult.secure_url;
}

   // Update additional images using Cloudinary
if (req.files?.images?.length > 0) {
  const uploadedImages = req.files.images;

  if (uploadedImages.length > 3) {
    return res.status(400).json({
      success: false,
      message: "Maximum 3 additional images allowed",
    });
  }

  const slots =
    imageSlots === undefined
      ? []
      : Array.isArray(imageSlots)
        ? imageSlots
        : [imageSlots];

  const updatedImages = [...(product.images || [])];

  for (let index = 0; index < uploadedImages.length; index++) {
    const slotIndex = Number(slots[index]);

    if (Number.isInteger(slotIndex) && slotIndex >= 0 && slotIndex <= 2) {
      const result = await uploadImage(
        uploadedImages[index].buffer,
        "jewelora/products"
      );

      updatedImages[slotIndex] = result.secure_url;
    }
  }

  product.images = updatedImages;
}
    const updatedProduct = await product.save();

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DELETE PRODUCT =================

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await addProductModel.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Delete Product Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= EXPORT =================
module.exports = {
  addproduct,
  getAllProduct,
  updateProduct,
  deleteProduct,
};
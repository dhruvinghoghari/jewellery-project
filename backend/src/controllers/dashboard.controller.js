
const Order = require("../models/order");
const User = require("../models/auth");
const Product = require("../models/addproduct");
const Category = require("../models/category");

// ADMIN DASHBOARD STATISTICS
const getDashboardStats = async (req, res) => {
  try {
    // 1. TOTAL USERS
    const totalUsers = await User.countDocuments({
      role: "user",
    });

    // 2. TOTAL PRODUCTS
    const totalProducts = await Product.countDocuments();

    // 3. TOTAL CATEGORIES
    const totalCategories = await Category.countDocuments();

    // 4. TOTAL ORDERS
    const totalOrders = await Order.countDocuments();

    // 5. PENDING ORDERS
    const pendingOrders = await Order.countDocuments({
      orderStatus: "Pending",
    });

    // 6. DELIVERED ORDERS
    const deliveredOrders = await Order.countDocuments({
      orderStatus: "Delivered",
    });

    // 7. TOTAL REVENUE
    // Revenue from Delivered and Paid Orders
    const revenueResult = await Order.aggregate([
      {
        $match: {
          orderStatus: "Delivered",
          paymentStatus: "Paid",
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$total",
          },
        },
      },
    ]);

    const totalRevenue = revenueResult[0]?.totalRevenue || 0;

    // SUCCESS RESPONSE
    return res.status(200).json({
      success: true,
      message: "Dashboard statistics fetched successfully",

      // USER STATISTICS
      users: {
        total: totalUsers,
      },

      // PRODUCT STATISTICS
      products: {
        total: totalProducts,
      },

      // CATEGORY STATISTICS
      categories: {
        total: totalCategories,
      },

      // ORDER STATISTICS
      orders: {
        total: totalOrders,
        pending: pendingOrders,
        delivered: deliveredOrders,
      },

      // REVENUE STATISTICS
      revenue: {
        total: totalRevenue,
      },
    });

  } catch (error) {
    console.error("Dashboard Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
      error: error.message,
    });
  }
};

// ADMIN DASHBOARD MONTHLY REVENUE
const getMonthlyRevenue = async (req, res) => {
  try {
    // 1. CURRENT YEAR
    const currentYear = new Date().getFullYear();

    // 2. MONTHLY REVENUE AGGREGATION
    const revenue = await Order.aggregate([
      // FILTER DELIVERED + PAID ORDERS
      {
        $match: {
          orderStatus: "Delivered",
          paymentStatus: "Paid",

          // CURRENT YEAR FILTER
          createdAt: {
            $gte: new Date(currentYear, 0, 1),
            $lt: new Date(currentYear + 1, 0, 1),
          },
        },
      },

      // GROUP REVENUE BY MONTH
      {
        $group: {
          _id: { $month: "$createdAt" },
          totalRevenue: { $sum: "$total" },
        },
      },

      // SORT MONTHS
      {
        $sort: { _id: 1 },
      },
    ]);

    // SUCCESS RESPONSE
    return res.status(200).json({
      success: true,
      revenue,
    });

  } catch (error) {
    console.error("Monthly Revenue Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch monthly revenue",
      error: error.message,
    });
  }
};


const getMonthlyOrders = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();

 const orders = await Order.aggregate([
  {
    $match: {
      createdAt: {
        $gte: new Date(currentYear, 0, 1),
        $lt: new Date(currentYear + 1, 0, 1),
      },
    },
  },
  {
    $group: {
      _id: { $month: "$createdAt" },
      totalOrders: { $sum: 1 },
    },
  },
  {
    $sort: { _id: 1 },
  },
]);

return res.status(200).json({
  success: true,
  orders,
});

  } catch (error) {
console.error("Monthly Orders Error:", error);

return res.status(500).json({
  success: false,
  message: "Failed to fetch monthly orders",
  error: error.message,
});
  }
};

// ADMIN DASHBOARD ORDER STATUS
const getOrderStatus = async (req, res) => {
  try {
    // ORDER STATUS AGGREGATION
    const orderStatus = await Order.aggregate([
      {
        $group: {
          _id: "$orderStatus",
          totalOrders: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    // SUCCESS RESPONSE
    return res.status(200).json({
      success: true,
      orderStatus,
    });

  } catch (error) {
    console.error("Order Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch order status",
      error: error.message,
    });
  }
};
// EXPORT CONTROLLER
module.exports = {
  getDashboardStats,
   getMonthlyRevenue, 
   getMonthlyOrders,
   getOrderStatus
};

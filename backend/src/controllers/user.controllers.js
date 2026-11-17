const authModel = require("../models/auth");

// ================= GET ALL USERS WITH PAGINATION =================
async function getAllUser(req, res) {
  try {
    // 1. Get page and limit from query params
    const page = Math.max(1, parseInt(req.query.page) || 1);
    // Pagination limit for Admin Users
    const requestedLimit = Number(req.query.limit ?? 10);

    const allowedLimits = [10, 20, 30, 50, 70, 100];

    const limit = allowedLimits.includes(requestedLimit) ? requestedLimit : 10;

    // 2. Calculate skip
    const skip = (page - 1) * limit;
    // 3. Get search and status
    const search = (req.query.search || "").trim();
    const status = (req.query.status || "All").trim().toLowerCase();
    // 4. Base filter
    const filter = {
      role: "user",
    };
    // 5. Search by username or email
    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { username: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    // 6. Filter by status
    if (["active", "inactive"].includes(status)) {
      filter.status = status;
    }

    // sort by

    const sortBy = req.query.sortBy || "";

    const sortOptions = {
      username_asc: { username: 1 },
      username_desc: { username: -1 },
      email_asc: { email: 1 },
      email_desc: { email: -1 },
      lastLogin_asc: { lastLogin: 1 },
      lastLogin_desc: { lastLogin: -1 },
    };

    const sort = sortOptions[sortBy] || { createdAt: -1 };

    const totalUsers = await authModel.countDocuments(filter);

    // Global Active / Inactive user counts
    const [totalActive, totalInactive] = await Promise.all([
      authModel.countDocuments({
        role: "user",
        status: "active",
      }),

      authModel.countDocuments({
        role: "user",
        status: "inactive",
      }),
    ]);

    const user = await authModel
      .find(filter)
      .select("-password")
      .collation({ locale: "en", strength: 2 })
      .sort({ ...sort, _id: -1 })
      .skip(skip)
      .limit(limit);

    // 5. Calculate total pages
    const totalPages = Math.ceil(totalUsers / limit);

    // 6. Send response
    res.status(200).json({
      success: true,
      message: "All User Fetch Successfully",
      user,
      totalActive,
      totalInactive,
      pagination: {
        currentPage: page,
        limit,
        totalUsers,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
      error: error.message,
    });
  }
}

// ================= UPDATE USER STATUS =================
async function updateUserStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const user = await authModel
      .findOneAndUpdate(
        {
          _id: id,
          role: "user",
        },
        {
          status: status,
        },
        {
          new: true,
        },
      )
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User status updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update user status",
      error: error.message,
    });
  }
}

module.exports = { getAllUser, updateUserStatus };

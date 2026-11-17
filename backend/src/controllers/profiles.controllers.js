
const fs = require("fs/promises");
const path = require("path");
const authModel = require("../models/auth");

// Update Profile Details
async function UpdateProfile(req, res) {
  try {
    const allowedFields = [
      "firstName",
      "lastName",
      "phone",
      "country",
      "state",
      "city",
      "pinCode",
      "address",
    ];

    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] =
          typeof req.body[field] === "string"
            ? req.body[field].trim()
            : req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide profile details",
      });
    }

    const user = await authModel.findByIdAndUpdate(
      req.user.id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select("-password -__v");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}


// Upload Profile Image
async function UploadProfileImage(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select profile image",
      });
    }

    const user = await authModel.findById(req.user.id);

    if (!user) {
      await fs.unlink(req.file.path).catch(() => {});

      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const oldImage = user.profileImage;

    user.profileImage = `/profiles/${req.file.filename}`;

    await user.save();

    // Delete old image
    if (oldImage && oldImage.startsWith("/profiles/")) {
      const oldFile = path.join(
        process.cwd(),
        "profiles",
        path.basename(oldImage)
      );

      await fs.unlink(oldFile).catch(() => {});
    }

    const safeUser = user.toObject();
    delete safeUser.password;

    return res.status(200).json({
      success: true,
      message: "Profile image uploaded successfully",
      user: safeUser,
    });

  } catch (error) {
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}


// Remove Profile Image
async function RemoveProfileImage(req, res) {
  try {
    const user = await authModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.profileImage) {
      return res.status(400).json({
        success: false,
        message: "Profile image not found",
      });
    }

    const oldImage = user.profileImage;

    // Remove image path from MongoDB
    user.profileImage = "";

    await user.save();

    // Delete image from folder
    if (oldImage.startsWith("/profiles/")) {
      const oldFile = path.join(
        process.cwd(),
        "profiles",
        path.basename(oldImage)
      );

      await fs.unlink(oldFile).catch(() => {});
    }

    const safeUser = user.toObject();
    delete safeUser.password;

    return res.status(200).json({
      success: true,
      message: "Profile image removed successfully",
      user: safeUser,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}


module.exports = {
  UpdateProfile,
  UploadProfileImage,
  RemoveProfileImage,
};

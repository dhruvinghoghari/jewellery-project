
const authModel = require("../models/auth");
const uploadImage = require("../services/cloudinaryUpload");
const cloudinary = require("../services/cloudinary");

// Delete old Cloudinary image
const deleteCloudinaryImage = async (imageUrl) => {
  if (!imageUrl || !imageUrl.includes("res.cloudinary.com")) return;

  try {
    const url = new URL(imageUrl);
    const uploadPath = url.pathname.split("/upload/")[1];

    if (!uploadPath) return;

    const publicId = uploadPath
      .replace(/^v\d+\//, "")
      .replace(/\.[^/.]+$/, "");

    await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
    });
  } catch (error) {
    console.log("Old Profile Image Delete Error:", error.message);
  }
};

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
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const result = await uploadImage(
      req.file.buffer,
      "jewelora/profiles"
    );

    const oldImage = user.profileImage;

    user.profileImage = result.secure_url;

    await user.save();

    if (oldImage && oldImage !== result.secure_url) {
      await deleteCloudinaryImage(oldImage);
    }

    const safeUser = user.toObject();
    delete safeUser.password;

    return res.status(200).json({
      success: true,
      message: "Profile image uploaded successfully",
      user: safeUser,
    });
  } catch (error) {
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

    user.profileImage = "";
    await user.save();

    await deleteCloudinaryImage(oldImage);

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

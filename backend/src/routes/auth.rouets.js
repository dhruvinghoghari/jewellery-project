const expres = require("express");
const {
  Register,
  Login,
  Logout,
  CurrentUser,
} = require("../controllers/auth.controllers");
const profilesMulter = require("../services/profilesMulter");

const authMiddleware = require("../middleware/auth.middleware");

const { UpdateProfile,UploadProfileImage,  RemoveProfileImage, } = require("../controllers/profiles.controllers");
const router = expres.Router();

router.post("/register", Register);

router.post("/login", Login);

router.post("/logout", authMiddleware, Logout);

// profile routes

router.get("/me", authMiddleware, CurrentUser);

router.patch("/profile", authMiddleware, UpdateProfile);

// Upload Profile Image
router.patch(
  "/upload-image",
  authMiddleware,
  profilesMulter.single("profileImage"),
  UploadProfileImage,
);


// Remove Profile Image
router.delete(
  "/remove-image",
  authMiddleware,
  RemoveProfileImage
);
module.exports = router;

const express = require('express');
const { getAllUser,  updateUserStatus } = require('../controllers/user.controllers');
const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

const router = express.Router()


router.get('/all-user',authMiddleware,adminMiddleware, getAllUser) ;

router.patch(
  "/user-status/:id",
  authMiddleware,
  adminMiddleware,
  updateUserStatus
); 


module.exports = router
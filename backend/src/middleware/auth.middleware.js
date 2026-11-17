const jwt = require("jsonwebtoken");
const authModel = require("../models/auth");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const user = await authModel.findById(decode.id);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    //aa admin inactive kare lgout thay te che .
    if (user.status === "inactive") {
      return res.status(403).json({
        message: "Account is inactive",
      });
    }

    req.user = {
      id: user._id,
      role: user.role,
    };
//
    next();
  } catch (error) {
    return res.status(401).json({
      message: " Invalid or expired token",
    });
  }
};
module.exports = authMiddleware;

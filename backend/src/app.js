const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authroutes = require("./routes/auth.rouets");
const addproductRoutes = require("./routes/addproduct.rouets");
const userRoutes = require("./routes/user.routes");
const userProductRoutes = require("./routes/userProduct.routes");
const cartRoutes = require("./routes/cart.rouets");
const contactRoutes = require("./routes/contact.routes");
const wishlistRoutes = require("./routes/wishlist.routes")
const orderRoutes= require ("./routes/order.rouets")
const categoryRoutes = require("./routes/category.rouets");
const dashboardRoutes = require("./routes/dashboard.routes");
const publicApiMiddleware = require("./middleware/publicApi.middleware");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Serve product images
app.use("/image", express.static(path.join(process.cwd(), "image")));

// profiles img save

app.use("/profiles", express.static(path.join(process.cwd(), "profiles")));

// Admin and authentication routes
app.use("/api/auth", authroutes);
app.use("/api", addproductRoutes);
app.use("/api/user", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/admin/dashboard", dashboardRoutes);

// User Panel: public product routes
app.use("/api/public", publicApiMiddleware, userProductRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/order",orderRoutes);

module.exports = app;

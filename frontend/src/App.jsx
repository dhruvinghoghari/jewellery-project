import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";


import Home from "./pages/Home";
import Product from "./pages/Product";
import UserDashboard from "./pages/UserDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AuthRoute from "./components/AuthRoute";

import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AddProduct from "./admin/AddProduct";

import Users from "./admin/Users";
import Orders from "./admin/Orders";
import Cart from "./pages/Cart";

import image3 from "./assets/image3.png";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./components/Wishlist";
import Profiles from "./pages/Profiles";
import Checkout from "./pages/Checkout";
import Payments from "./pages/Payments"
import OrderSuccess from "./pages/OrderSuccess";
import OrderDetails from "./pages/OrderDetails";
import Chatbot from "./components/Chatbot/Chatbot"
import MyOrders from "./pages/MyOrders";
import Category from "./admin/Category";
import { useEffect } from "react";

// import Category from "./admin/Category";
// Public Layout: Navbar + Page + Footer
function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />

         <Chatbot />
    </>
  );
}

function App() {

    useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }, []);
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC LAYOUT */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/product" element={<Product />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/my-orders/:orderId" element={<OrderDetails />} />
            <Route path="/my-orders" element={<MyOrders />} />
          

          {/* PAGE NOT FOUND */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center">
                <img
                  src={image3}
                  alt="Page Not Found"
                  className="w-270 h-170 object-contain"
                />
              </div>
            }
          />
          {/* <Route path="/profiles" element={<Profiles />} /> */}

          {/* Guest Routes */}
          <Route element={<AuthRoute type="guest" />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* User Route */}
          <Route element={<AuthRoute type="protected" roles={["user"]} />}>
            <Route path="/userdashboard" element={<UserDashboard />} />
          </Route>
        </Route>

        {/* ADMIN LAYOUT */}
        <Route element={<AuthRoute type="protected" roles={["admin"]} />}>
          <Route path="/admindashboard" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            {/* <Route path="category" element={<Category />} /> */}
            <Route path="addproduct" element={<AddProduct />} />
            <Route path="users" element={<Users />} />
            <Route path="orders" element={<Orders />} />
             <Route path="category" element={<Category />} />
          </Route>
        </Route>
      </Routes>

      {/* ToastContainer Routes ni bahar */}

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        toastStyle={{
          background: "#FFFFFF",
          color: "#3D2B1F",
          padding: "16px 18px",
          fontSize: "14px",
          fontWeight: "600",
          border: "1px solid #E8DCCB",
          boxShadow: "0 8px 25px rgba(61, 43, 31, 0.15)",
          minHeight: "60px",
        }}
        progressStyle={{
          background: "#22C55E",
          height: "6px",
          borderRadius: "999px",
        }}
      />
    </BrowserRouter>
  );
}

export default App;

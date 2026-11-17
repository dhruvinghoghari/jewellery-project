
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import image2 from "../assets/image2.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGem } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";

function Login() {
  const { login, setUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState({});

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    let newError = {};

    // Email Validation
    if (!formData.email.trim()) {
      newError.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newError.email = "Enter valid email";
    }

    // Password Validation
    if (!formData.password) {
      newError.password = "Password is required";
    } else if (formData.password.length < 6) {
      newError.password = "Password must be at least 6 characters";
    }

    setError(newError);

    // Login
    if (Object.keys(newError).length === 0) {
      try {
        const response = await login({
          ...formData,
          email: formData.email.trim(),
        });

        toast.success("Login Successful! Welcome to JEWELORA.", {
          autoClose: 2000,
          onClose: () => {
            setUser(response.user);

            navigate(
              response?.user?.role === "admin"
                ? "/admindashboard"
                : "/userdashboard"
            );
          },
        });

        // Reset Form
        setFormData({
          email: "",
          password: "",
        });

        setError({});
      } catch (error) {
        console.error(error);

        toast.error(
          error.response?.data?.message || "Login Failed."
        );
      }
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F6F0] flex items-center justify-center p-3 sm:p-5 lg:p-8">

      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-[#F5F3ED] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">

        {/* Jewellery Image */}
        <div className="w-full md:w-1/2 h-52 sm:h-72 md:h-auto md:min-h-155 shrink-0">
          <img
            src={image2}
            alt="Jewellery"
            className="w-full h-full object-cover object-center block"
          />
        </div>

        {/* Login Form */}
        <div className="w-full md:w-1/2 p-5 sm:p-8 md:p-10 lg:p-14 flex flex-col justify-center">

          <div className="text-center mb-5 sm:mb-7">

            {/* Gem Icon */}
            <div className="flex justify-center mb-2">
              <span className="text-[#B8860B]">
                <FontAwesomeIcon icon={faGem} size="2xl" />
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-serif tracking-[0.2em] font-bold text-gray-800 uppercase">
              JEWELORA
            </h1>

            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mt-2">
              Welcome Back
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Login to continue your journey
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>

            {/* Email */}
            <div className="mt-3">
              <label
                htmlFor="email"
                className="block text-sm sm:text-base font-semibold text-gray-800"
              >
                Email
              </label>

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                className={`mt-2 border-2 rounded-xl w-full p-3 sm:p-3.5 text-sm sm:text-base outline-none focus:ring-[#A88241]/15 focus:ring-4 transition-all duration-200 ${
                  error.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-zinc-200 focus:border-[#daa446]"
                }`}
                placeholder="demo@gmail.com"
              />

              {error.email && (
                <p className="text-red-600 font-medium text-sm mt-2">
                  {error.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="mt-5">
              <label
                htmlFor="password"
                className="block text-sm sm:text-base font-semibold text-gray-800"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                className={`mt-2 border-2 rounded-xl w-full p-3 sm:p-3.5 text-sm sm:text-base outline-none focus:ring-[#A88241]/15 focus:ring-4 transition-all duration-200 ${
                  error.password
                    ? "border-red-500 focus:border-red-500"
                    : "border-zinc-200 focus:border-[#daa446]"
                }`}
                placeholder="Enter your password"
              />

              {error.password && (
                <p className="text-red-600 font-medium text-sm mt-2">
                  {error.password}
                </p>
              )}
            </div>

            {/* Login Button */}
            <div className="mt-6">
              <button
                type="submit"
                className="cursor-pointer bg-[#A88241] hover:bg-[#A67C37] active:scale-[0.98] font-semibold w-full rounded-xl p-3.5 text-white transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Login
              </button>
            </div>

            {/* Register Link */}
            <p className="text-center mt-5 text-sm sm:text-base text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-[#A88241] font-semibold hover:underline"
              >
                Register
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;

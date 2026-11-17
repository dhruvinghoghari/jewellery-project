
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import image1 from "../assets/image1.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGem } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";

function Register() {
  const { register, setUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newError = {};

    // Username Validation
    if (!formData.username.trim()) {
      newError.username = "Username is required";
    }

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

    // Confirm Password Validation
    if (!formData.confirmPassword) {
      newError.confirmPassword = "Confirm Password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newError.confirmPassword = "Passwords do not match";
    }

    setError(newError);

    // Submit if no validation error
    if (Object.keys(newError).length === 0) {
      try {
        const response = await register({
          username: formData.username.trim(),
          email: formData.email.trim(),
          password: formData.password,
        });

        toast.success("Registration Successful! Welcome to JEWELORA.", {
          autoClose: 1500,
        });

        setTimeout(() => {
          setUser(response.user);
          navigate("/");
        }, 1500);

        setFormData({
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
        });

        setError({});
      } catch (error) {
        console.error(error);

        setError({
          server:
            error.response?.data?.message || "Registration Failed.",
        });
      }
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F6F0] flex items-center justify-center p-3 sm:p-5 lg:p-8">

      {/* Main Container */}
      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-[#F5F3ED] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">

        {/* LEFT IMAGE */}
        <div className="w-full md:w-1/2 h-48 sm:h-64 md:h-auto md:min-h-162.5 relative bg-amber-950 shrink-0">
          <img
            src={image1}
            alt="Jewellery"
            className="w-full h-50 md:h-full  object-center block"
          />
        </div>

        {/* RIGHT REGISTER FORM */}
        <div className="w-full md:w-1/2 p-5 sm:p-8 lg:p-10 flex flex-col justify-center">

          {/* Header & Logo */}
          <div className="text-center mb-5">

            <div className="flex justify-center mb-2">
              <span className="text-[#B8860B]">
                <FontAwesomeIcon icon={faGem} size="2xl" />
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-serif tracking-[0.15em] font-bold text-gray-800 uppercase">
              JEWELORA
            </h1>

            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mt-2">
              Create Account
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Sign up to start your journey
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>

            {/* Username */}
            <div className="mt-3">
              <label
                htmlFor="username"
                className="block font-semibold text-sm sm:text-base text-gray-800"
              >
                Username
              </label>

              <input
                id="username"
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                autoComplete="username"
                className={`mt-2 border-2 rounded-xl w-full p-3 sm:p-3.5 outline-none focus:ring-[#A88241]/15 focus:ring-4 transition-all duration-200 ${
                  error.username
                    ? "border-red-500 focus:border-red-500"
                    : "border-zinc-200 focus:border-[#daa446]"
                }`}
                placeholder="Enter your username"
              />

              {error.username && (
                <p className="text-red-600 font-semibold text-sm mt-2">
                  {error.username}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="mt-4">
              <label
                htmlFor="email"
                className="block font-semibold text-sm sm:text-base text-gray-800"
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
                className={`mt-2 border-2 rounded-xl w-full p-3 sm:p-3.5 outline-none focus:ring-[#A88241]/15 focus:ring-4 transition-all duration-200 ${
                  error.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-zinc-200 focus:border-[#daa446]"
                }`}
                placeholder="Enter your email"
              />

              {error.email && (
                <p className="text-red-600 font-semibold text-sm mt-2">
                  {error.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="mt-4">
              <label
                htmlFor="password"
                className="block font-semibold text-sm sm:text-base text-gray-800"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                className={`mt-2 border-2 rounded-xl w-full p-3 sm:p-3.5 outline-none focus:ring-[#A88241]/15 focus:ring-4 transition-all duration-200 ${
                  error.password
                    ? "border-red-500 focus:border-red-500"
                    : "border-zinc-200 focus:border-[#daa446]"
                }`}
                placeholder="Enter your password"
              />

              {error.password && (
                <p className="text-red-600 font-semibold text-sm mt-2">
                  {error.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="mt-4">
              <label
                htmlFor="confirmPassword"
                className="block font-semibold text-sm sm:text-base text-gray-800"
              >
                Confirm Password
              </label>

              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                className={`mt-2 border-2 rounded-xl w-full p-3 sm:p-3.5 outline-none focus:ring-[#A88241]/15 focus:ring-4 transition-all duration-200 ${
                  error.confirmPassword
                    ? "border-red-500 focus:border-red-500"
                    : "border-zinc-200 focus:border-[#daa446]"
                }`}
                placeholder="Confirm your password"
              />

              {error.confirmPassword && (
                <p className="text-red-600 font-semibold text-sm mt-2">
                  {error.confirmPassword}
                </p>
              )}
            </div>

            {/* Server Error */}
            {error.server && (
              <p className="text-red-600 font-semibold text-sm mt-3">
                {error.server}
              </p>
            )}

            {/* Register Button */}
            <div className="mt-6">
              <button
                type="submit"
                className="cursor-pointer bg-[#A88241] hover:bg-[#A67C37] active:scale-[0.98] font-semibold w-full rounded-xl p-3.5 text-white transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Register
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;

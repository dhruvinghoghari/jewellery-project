import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toast } from "react-toastify";

import {
  faHouse,
  faBox,
  faHeart,
  faLocationDot,
  faRightFromBracket,
  faUser,
  faPen,
  faCheck,
  faShieldHalved,
  faGem,
  faCamera,
  faXmark,
  faUpload,
  faTrash,
  faSquareCaretLeft,
  faEnvelope,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";

import axios from "../axios/api";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL?.split("/api")[0] || "";

const Profiles = () => {
  const navigate = useNavigate();
  const { user, setUser, getuser, logout } = useAuth();

  const fileInputRef = useRef(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageLoading, setImageLoading] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [contactMessages, setContactMessages] = useState([]);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState("");

  // My Orders States
  const [orders, setOrders] = useState([]);
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderError, setOrderError] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "India",
    state: "",
    city: "",
    pinCode: "",
    address: "",
  });

  const menuItems = [
    { name: "Dashboard", icon: faHouse },
    { name: "My Orders", icon: faBox },
    { name: "My Wishlist", icon: faHeart },
    { name: "Contact Messages", icon: faEnvelope },
  ];

  const [activeMenu, setActiveMenu] = useState(() => {
    return sessionStorage.getItem("profileActiveMenu") || "Dashboard";
  });

  // Save Active Menu
  useEffect(() => {
    sessionStorage.setItem("profileActiveMenu", activeMenu);
  }, [activeMenu]);
  const inputClass =
    "w-full rounded-xl border border-[#e9e1d7] bg-white px-4 py-3.5 text-sm text-[#3d2b1f] outline-none transition placeholder:text-gray-400 focus:border-[#a47743] focus:ring-4 focus:ring-[#a47743]/10 disabled:bg-[#faf9f7] disabled:text-gray-500";

  const labelClass = "mb-2 block text-sm font-semibold text-[#49382c]";

  // Profile Image URL
  const profileImageUrl = (path) => {
    if (!path) return "";

    if (path.startsWith("http") || path.startsWith("blob:")) {
      return path;
    }

    return `${API_URL}${path}`;
  };

  // User Initial
  const getInitial = () =>
    (
      formData.firstName?.trim()?.charAt(0) ||
      user?.username?.trim()?.charAt(0) ||
      "U"
    ).toUpperCase();

  // Set Profile Data
  const setProfileData = (data) => {
    setFormData({
      firstName: data?.firstName || "",
      lastName: data?.lastName || "",
      email: data?.email || "",
      phone: data?.phone || "",
      country: data?.country || "India",
      state: data?.state || "",
      city: data?.city || "",
      pinCode: data?.pinCode || "",
      address: data?.address || "",
    });
  };

  // Fetch Profile
  useEffect(() => {
    let mounted = true;

    const fetchProfile = async () => {
      try {
        setLoading(true);

        const currentUser = await getuser();

        if (mounted && currentUser) {
          setProfileData(currentUser);
        }
      } catch (err) {
        if (mounted) {
          toast.error(err.response?.data?.message || "Failed to load profile.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    if (user) {
      setProfileData(user);
      setLoading(false);
    } else {
      fetchProfile();
    }

    return () => {
      mounted = false;
    };
  }, [user, getuser]);

  // Fetch Contact Messages
  useEffect(() => {
    if (activeMenu !== "Contact Messages") return;

    let mounted = true;

    const fetchContactMessages = async () => {
      try {
        setContactLoading(true);
        setContactError("");

        const response = await axios.get("/contact/contactmessage", {
          withCredentials: true,
        });

        if (mounted && response.data.success) {
          setContactMessages(response.data.messages || []);
        }
      } catch (err) {
        if (mounted) {
          setContactError(
            err.response?.data?.message || "Failed to load contact messages.",
          );
        }
      } finally {
        if (mounted) {
          setContactLoading(false);
        }
      }
    };

    fetchContactMessages();

    return () => {
      mounted = false;
    };
  }, [activeMenu]);

  // Fetch My Orders
  useEffect(() => {
    if (activeMenu !== "My Orders") return;

    let mounted = true;

    const fetchMyOrders = async () => {
      try {
        setOrderLoading(true);
        setOrderError("");

        const response = await axios.get("/order/my-orders", {
          withCredentials: true,
        });

        if (mounted && response.data.success) {
          setOrders(response.data.orders || []);
        }
      } catch (err) {
        if (mounted) {
          setOrderError(
            err.response?.data?.message || "Failed to load your orders.",
          );
        }
      } finally {
        if (mounted) {
          setOrderLoading(false);
        }
      }
    };

    fetchMyOrders();

    return () => {
      mounted = false;
    };
  }, [activeMenu]);

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Select Image
  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2MB.");
      e.target.value = "";
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));

    toast.success("Photo selected successfully!");
  };

  // Remove Selected Image
  // This does not delete the saved image from the database.
  const cancelImageSelection = () => {
    if (!selectedImage) {
      toast.info("Please select a new photo first.");
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(null);
    setImagePreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    toast.success("Selected photo removed successfully!");
  };

  // Upload Image
  const handleUploadImage = async () => {
    if (!selectedImage) {
      toast.error("Please select an image first.");
      return;
    }

    try {
      setImageLoading(true);

      const uploadData = new FormData();
      uploadData.append("profileImage", selectedImage);

      const response = await axios.patch("/auth/upload-image", uploadData, {
        withCredentials: true,
      });

      if (!response.data?.user) {
        throw new Error("Updated user data was not returned by server.");
      }

      setUser(response.data.user);
      setProfileData(response.data.user);

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      setSelectedImage(null);
      setImagePreview("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      toast.success(
        response.data.message || "Profile image updated successfully!",
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Image upload failed.",
      );
    } finally {
      setImageLoading(false);
    }
  };

  // Edit Profile
  const handleEdit = () => {
    setIsEditing(true);
  };

  // Cancel Editing
  const handleCancel = () => {
    setProfileData(user);
    cancelImageSelection();
    setIsEditing(false);
  };

  // Save Profile
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const response = await axios.patch(
        "/auth/profile",
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone,
          country: formData.country,
          state: formData.state,
          city: formData.city,
          pinCode: formData.pinCode,
          address: formData.address,
        },
        {
          withCredentials: true,
        },
      );

      const updatedUser = response.data.user;

      if (!updatedUser) {
        throw new Error("Updated profile data was not returned.");
      }

      setUser(updatedUser);
      setProfileData(updatedUser);
      setIsEditing(false);

      toast.success(response.data.message || "Profile updated successfully!");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          err.message ||
          "Failed to update profile. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      toast.error("Logout failed. Please try again.");
    }
  };

  // Refresh Contact Messages
  const handleRefreshMessages = async () => {
    try {
      setContactLoading(true);
      setContactError("");

      const response = await axios.get("/contact/contactmessage", {
        withCredentials: true,
      });

      if (response.data.success) {
        setContactMessages(response.data.messages || []);
        toast.success("Messages refreshed successfully!");
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to refresh contact messages.";

      setContactError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setContactLoading(false);
    }
  };

  // Refresh My Orders
  const handleRefreshOrders = async () => {
    try {
      setOrderLoading(true);
      setOrderError("");

      const response = await axios.get("/order/my-orders", {
        withCredentials: true,
      });

      if (response.data.success) {
        setOrders(response.data.orders || []);
        toast.success("Orders refreshed successfully!");
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to refresh orders.";

      setOrderError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setOrderLoading(false);
    }
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f7]">
        <div className="text-center">
          <FontAwesomeIcon
            icon={faGem}
            className="mb-4 text-4xl text-[#a47743]"
          />

          <p className="font-semibold text-[#a47743]">
            Loading Your Profile...
          </p>
        </div>
      </div>
    );
  }

  const currentImage = imagePreview || profileImageUrl(user?.profileImage);

  return (
    <div className="min-h-screen bg-[#f8f6f2] text-[#3d2b1f]">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`fixed left-0 top-0 z-50 flex h-screen w-[280px] flex-col bg-[#302219] p-6 text-white shadow-2xl transition-transform duration-300 lg:sticky lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Logo */}
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-wider text-[#e5bd80]">
                LUXE<span className="text-white">GEMS</span>
              </h2>

              <p className="mt-1 text-[10px] tracking-[3px] text-[#c9ad91]">
                JEWELLERY COLLECTION
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="text-xl text-white lg:hidden"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>

          {/* User Card */}
          <div className="mb-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#d9b77e] bg-[#a47743]">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-xl font-bold text-white">
                  {getInitial()}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-white">
                {formData.firstName || formData.lastName
                  ? `${formData.firstName} ${formData.lastName}`
                  : user?.username || "Your Name"}
              </h3>

              <p className="mt-1 text-xs text-[#c9ad91]">Jewellery Member</p>
            </div>
          </div>

          <p className="mb-4 px-3 text-[10px] font-bold tracking-[2px] text-[#bba18a]">
            ACCOUNT MENU
          </p>

          {/* Menu */}
          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <button
                type="button"
                key={item.name}
                onClick={() => {
                  setActiveMenu(item.name);
                  setSidebarOpen(false);
                  setIsEditing(false);

                  if (selectedImage) {
                    cancelImageSelection();
                  }
                }}
                className={`flex w-full items-center gap-4 rounded-xl px-4 py-4 text-left text-sm font-medium transition ${
                  activeMenu === item.name
                    ? "bg-[#a47743] text-white shadow-lg"
                    : "text-[#d7c7b8] hover:bg-white/10 hover:text-white"
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-5" />

                {item.name}
              </button>
            ))}
          </nav>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 flex items-center gap-4 rounded-xl px-4 py-4 text-sm font-semibold text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
          >
            <FontAwesomeIcon icon={faRightFromBracket} />
            Logout
          </button>

          <p className="mt-8 text-center text-[10px] tracking-widest text-[#a88d76]">
            LUXEGEMS © 2026
          </p>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          {/* Top Header */}
          <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-[#eee7de] bg-white/95 px-5 py-5 backdrop-blur sm:px-8 lg:px-10">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="text-xl text-[#49382c] lg:hidden"
              >
                <FontAwesomeIcon icon={faSquareCaretLeft} />
              </button>

              <div>
                <p className="text-[10px] font-bold tracking-[3px] text-[#a47743]">
                  MY ACCOUNT
                </p>

                <h1 className="mt-1 text-xl font-bold text-[#30231b] sm:text-2xl">
                  {activeMenu === "Dashboard" ? "My Profile" : activeMenu}
                </h1>
              </div>
            </div>

            {activeMenu === "Dashboard" && (
              <div className="flex items-center gap-2">
                {!isEditing ? (
                  <button
                    type="button"
                    onClick={handleEdit}
                    className="flex items-center gap-2 rounded-xl bg-[#a47743] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#a47743]/20 transition hover:bg-[#80572f]"
                  >
                    <FontAwesomeIcon icon={faPen} />
                    Edit Profile
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={saving || imageLoading}
                      className="rounded-xl border border-[#e8e0d6] bg-white px-4 py-3 text-sm font-semibold text-[#49382c] transition hover:bg-[#f7f1e8] disabled:opacity-50"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      form="profile-form"
                      disabled={saving || imageLoading}
                      className="flex items-center gap-2 rounded-xl bg-[#a47743] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#80572f] disabled:opacity-50"
                    >
                      <FontAwesomeIcon icon={faCheck} />
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                  </>
                )}
              </div>
            )}

            {activeMenu === "Contact Messages" && (
              <button
                type="button"
                onClick={handleRefreshMessages}
                disabled={contactLoading}
                className="flex items-center gap-2 rounded-xl bg-[#a47743] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#80572f] disabled:opacity-50"
              >
                <FontAwesomeIcon icon={faRotateRight} spin={contactLoading} />
                Refresh
              </button>
            )}

            {/* My Orders Refresh Button */}
            {activeMenu === "My Orders" && (
              <button
                type="button"
                onClick={handleRefreshOrders}
                disabled={orderLoading}
                className="flex items-center gap-2 rounded-xl bg-[#a47743] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#80572f] disabled:opacity-50"
              >
                <FontAwesomeIcon icon={faRotateRight} spin={orderLoading} />
                Refresh
              </button>
            )}
          </header>

          {/* Page Body */}
          <div className="p-5 sm:p-8 lg:p-10">
            {/* Dashboard */}
            {activeMenu === "Dashboard" && (
              <form id="profile-form" onSubmit={handleSave}>
                {/* Profile Hero Card */}
                <section className="relative mb-8 overflow-hidden rounded-3xl border border-[#eee7de] bg-[#fffaf7] p-6 text-[#3d2b1f] shadow-sm sm:p-9">
                  <div className="relative flex flex-col items-center gap-7 sm:flex-row">
                    {/* Profile Image */}
                    <div className="relative shrink-0">
                      <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-[#d9b77e] bg-[#f7f1e8] shadow-xl sm:h-36 sm:w-36">
                        {currentImage ? (
                          <img
                            src={currentImage}
                            alt="Profile"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="text-5xl font-bold text-[#a47743]">
                            {getInitial()}
                          </span>
                        )}
                      </div>

                      {isEditing && (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="absolute bottom-1 right-1 flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-[#d9b77e] text-[#392a20] shadow-lg transition hover:scale-105"
                          title="Choose profile image"
                        >
                          <FontAwesomeIcon icon={faCamera} />
                        </button>
                      )}

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageSelect}
                        className="hidden"
                      />
                    </div>

                    {/* User Information */}
                    <div className="min-w-0 flex-1 text-center sm:text-left">
                      <p className="text-xs font-bold tracking-[3px] text-[#a47743]">
                        WELCOME TO LUXEGEMS
                      </p>

                      <h2 className="mt-3 text-2xl font-bold text-[#3d2b1f] sm:text-3xl">
                        {formData.firstName || formData.lastName
                          ? `${formData.firstName} ${formData.lastName}`
                          : user?.username || "Your Name"}
                      </h2>

                      <p className="mt-2 text-sm text-gray-500">
                        {formData.email}
                      </p>

                      <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
                        <span className="rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
                          ● Active Account
                        </span>

                        <span className="rounded-full border border-[#d9b77e]/40 bg-[#d9b77e]/10 px-4 py-2 text-xs font-semibold text-[#8a6034]">
                          <FontAwesomeIcon
                            icon={faShieldHalved}
                            className="mr-2"
                          />
                          Jewellery Member
                        </span>
                      </div>

                      {/* Image Upload Controls */}
                      {isEditing && (
                        <div className="mt-6">
                          <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              disabled={imageLoading}
                              className="rounded-xl border border-[#a47743] px-5 py-2.5 text-sm font-semibold text-[#80572f] transition hover:bg-[#f7f1e8] disabled:opacity-50"
                            >
                              <FontAwesomeIcon
                                icon={faCamera}
                                className="mr-2"
                              />
                              Choose Photo
                            </button>

                            <button
                              type="button"
                              onClick={cancelImageSelection}
                              disabled={!selectedImage || imageLoading}
                              className="rounded-xl border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <FontAwesomeIcon
                                icon={faTrash}
                                className="mr-2"
                              />
                              Remove Photo
                            </button>

                            {selectedImage && (
                              <button
                                type="button"
                                onClick={handleUploadImage}
                                disabled={imageLoading}
                                className="rounded-xl bg-[#a47743] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#80572f] disabled:opacity-50"
                              >
                                <FontAwesomeIcon
                                  icon={faUpload}
                                  className="mr-2"
                                />
                                {imageLoading ? "Uploading..." : "Upload Photo"}
                              </button>
                            )}
                          </div>

                          <p className="mt-3 text-xs text-gray-500">
                            JPG, PNG or WEBP · Maximum 2MB
                          </p>

                          {imagePreview && (
                            <p className="mt-2 text-xs font-medium text-[#8a6034]">
                              New image selected. Upload to save it.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </section>

                {/* Personal Information */}
                <section className="mb-8 rounded-2xl border border-[#eee7de] bg-white p-6 shadow-sm sm:p-8">
                  <div className="mb-7 flex items-center gap-4 border-b border-[#f0ebe4] pb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7f1e8] text-lg text-[#a47743]">
                      <FontAwesomeIcon icon={faUser} />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#3d2b1f]">
                        Personal Information
                      </h2>

                      <p className="mt-1 text-xs text-gray-500">
                        Manage your personal details
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Enter first name"
                        disabled={!isEditing}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Enter last name"
                        disabled={!isEditing}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        disabled
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        disabled={!isEditing}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>

                {/* Address Information */}
                <section className="mb-8 rounded-2xl border border-[#eee7de] bg-white p-6 shadow-sm sm:p-8">
                  <div className="mb-7 flex items-center gap-4 border-b border-[#f0ebe4] pb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7f1e8] text-lg text-[#a47743]">
                      <FontAwesomeIcon icon={faLocationDot} />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#3d2b1f]">
                        Address Information
                      </h2>

                      <p className="mt-1 text-xs text-gray-500">
                        Manage your delivery address
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Country</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        placeholder="Enter country"
                        disabled={!isEditing}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="Enter state"
                        disabled={!isEditing}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Enter city"
                        disabled={!isEditing}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Pin Code</label>
                      <input
                        type="text"
                        name="pinCode"
                        value={formData.pinCode}
                        onChange={handleChange}
                        placeholder="Enter pin code"
                        disabled={!isEditing}
                        className={inputClass}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className={labelClass}>Full Address</label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter your complete address"
                        rows={4}
                        disabled={!isEditing}
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  </div>
                </section>

                {/* Security Note */}
                <div className="flex items-start gap-4 rounded-2xl border border-[#eee3d3] bg-[#f7f1e8] p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#a47743]">
                    <FontAwesomeIcon icon={faShieldHalved} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#49382c]">
                      Your Privacy Matters
                    </h3>

                    <p className="mt-1 text-xs leading-6 text-[#80654a]">
                      Your personal information is securely stored. Keep your
                      profile details up to date for a better shopping
                      experience.
                    </p>
                  </div>
                </div>
              </form>
            )}

            {/* Contact Messages */}
            {activeMenu === "Contact Messages" && (
              <section>
                <div className="mb-7">
                  <h2 className="text-2xl font-bold text-[#3d2b1f]">
                    Contact Messages
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Your submitted contact form messages
                  </p>
                </div>

                {contactLoading ? (
                  <div className="rounded-2xl border border-[#eee7de] bg-white p-12 text-center shadow-sm">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="mb-4 text-4xl text-[#a47743]"
                    />
                    <p className="font-semibold text-[#a47743]">
                      Loading Messages...
                    </p>
                  </div>
                ) : contactError ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
                    {contactError}
                  </div>
                ) : contactMessages.length === 0 ? (
                  <div className="rounded-2xl border border-[#eee7de] bg-white p-12 text-center shadow-sm">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="mb-4 text-4xl text-[#a47743]"
                    />

                    <h3 className="text-lg font-bold text-[#3d2b1f]">
                      No Contact Messages
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      You have not submitted any contact messages yet.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-5">
                    {contactMessages.map((item) => (
                      <div
                        key={item._id}
                        className="rounded-2xl border border-[#eee7de] bg-white p-6 shadow-sm transition hover:shadow-md"
                      >
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ebe4] pb-4">
                          <div>
                            <h3 className="text-lg font-bold text-[#3d2b1f]">
                              {item.subject}
                            </h3>

                            <p className="mt-1 text-xs text-gray-400">
                              {item.createdAt
                                ? new Date(item.createdAt).toLocaleString()
                                : ""}
                            </p>
                          </div>

                          <span className="rounded-full bg-[#f7f1e8] px-4 py-2 text-xs font-semibold text-[#a47743]">
                            Contact Message
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <p className="text-xs font-semibold text-gray-400">
                              Name
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#3d2b1f]">
                              {item.name}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold text-gray-400">
                              Email Address
                            </p>
                            <p className="mt-1 break-all text-sm font-semibold text-[#a47743]">
                              {item.email}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold text-gray-400">
                              Phone Number
                            </p>
                            <p className="mt-1 text-sm text-[#3d2b1f]">
                              {item.phone || "Not provided"}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold text-gray-400">
                              Subject
                            </p>
                            <p className="mt-1 text-sm text-[#3d2b1f]">
                              {item.subject}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 rounded-xl bg-[#faf9f7] p-4">
                          <p className="mb-2 text-xs font-semibold text-gray-400">
                            Your Message
                          </p>
                          <p className="whitespace-pre-wrap text-sm leading-7 text-[#49382c]">
                            {item.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* My Orders */}
            {activeMenu === "My Orders" && (
              <section>
                {/* Page Heading */}
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold text-[#3d2b1f]">
                      My Orders
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Your jewellery purchase history
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#eadfce] bg-white px-5 py-2 text-center shadow-sm">
                    <p className="text-xs font-medium text-gray-500">
                      Total Orders
                    </p>
                    <p className="text-xl font-bold text-[#a47743]">
                      {orders.length}
                    </p>
                  </div>
                </div>

                {/* Loading */}
                {orderLoading ? (
                  <div className="rounded-2xl border border-[#eee7de] bg-white p-8 text-center">
                    <FontAwesomeIcon
                      icon={faGem}
                      spin
                      className="mb-3 text-3xl text-[#a47743]"
                    />
                    <p className="text-base font-semibold text-[#a47743]">
                      Loading Your Orders...
                    </p>
                  </div>
                ) : orderError ? (
                  <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                    <p className="text-base font-semibold text-red-600">
                      {orderError}
                    </p>
                    <button
                      type="button"
                      onClick={handleRefreshOrders}
                      className="mt-3 rounded-lg bg-[#a47743] px-4 py-2 text-sm font-semibold text-white"
                    >
                      Try Again
                    </button>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="rounded-2xl border border-[#eee7de] bg-white p-10 text-center shadow-sm">
                    <FontAwesomeIcon
                      icon={faBox}
                      className="text-3xl text-[#a47743]"
                    />
                    <h3 className="mt-3 text-lg font-bold text-[#3d2b1f]">
                      No Orders Yet
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Your orders will appear here after purchase.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate("/")}
                      className="mt-4 rounded-lg bg-[#a47743] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#80572f]"
                    >
                      Explore Collection
                    </button>
                  </div>
                ) : (
                  /* Orders */
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order._id}
                        className="overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-sm transition hover:shadow-md"
                      >
                        {/* Order Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ebe4] bg-[#fffaf5] px-4 py-3">
                          <div>
                            <p className="text-xs font-semibold tracking-wider text-gray-400">
                              ORDER ID
                            </p>
                            <p className="mt-1 text-sm font-bold text-[#a47743]">
                              {order.orderId}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {order.createdAt
                                ? new Date(order.createdAt).toLocaleDateString(
                                    "en-IN",
                                    {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                    },
                                  )
                                : ""}
                            </p>
                          </div>

                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                              order.orderStatus === "Delivered"
                                ? "bg-green-50 text-green-700"
                                : order.orderStatus === "Cancelled"
                                  ? "bg-red-50 text-red-600"
                                  : order.orderStatus === "Shipped"
                                    ? "bg-blue-50 text-blue-700"
                                    : "bg-[#f7f1e8] text-[#a47743]"
                            }`}
                          >
                            {order.orderStatus || "Pending"}
                          </span>
                        </div>

                        {/* Product Details */}
                        <div className="space-y-3 p-4">
                          {order.items?.map((item, index) => (
                            <div
                              key={item._id || index}
                              className="flex items-center gap-3"
                            >
                              <img
                                src={profileImageUrl(item.thumbnail)}
                                alt={item.productname}
                                className="h-16 w-16 shrink-0 rounded-xl border border-[#eee7de] bg-[#faf9f7] object-cover"
                              />

                              <div className="min-w-0 flex-1">
                                <h4 className="truncate text-base font-bold text-[#3d2b1f]">
                                  {item.productname}
                                </h4>
                                <p className="mt-1 text-sm text-gray-500">
                                  ₹
                                  {Number(item.price || 0).toLocaleString(
                                    "en-IN",
                                  )}{" "}
                                  × {item.quantity}
                                </p>
                                <p className="mt-1 text-xs text-gray-400">
                                  GST: {item.gst || 0}%
                                </p>
                              </div>

                              <div className="shrink-0 text-right">
                                <p className="text-xs text-gray-400">
                                  Subtotal
                                </p>
                                <p className="mt-1 text-base font-bold text-[#a47743]">
                                  ₹
                                  {Number(item.subtotal || 0).toLocaleString(
                                    "en-IN",
                                  )}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Payment & Delivery */}
                        <div className="grid grid-cols-1 gap-3 border-t border-[#f0ebe4] px-4 py-3 sm:grid-cols-2">
                          <div className="rounded-lg bg-[#faf8f4] p-3">
                            <p className="text-xs font-semibold text-gray-400">
                              PAYMENT
                            </p>
                            <p className="mt-1 text-sm font-semibold capitalize text-[#3d2b1f]">
                              {order.paymentMethod || "N/A"}
                            </p>
                            <p className="mt-1 text-xs text-[#a47743]">
                              {order.paymentStatus || "Pending"}
                            </p>
                          </div>

                          <div className="rounded-lg bg-[#faf8f4] p-3">
                            <p className="text-xs font-semibold text-gray-400">
                              DELIVERY ADDRESS
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#3d2b1f]">
                              {order.fullname || "N/A"}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-gray-500">
                              {[
                                order.address,
                                order.city,
                                order.state,
                                order.country,
                                order.pincode,
                              ]
                                .filter(Boolean)
                                .join(", ")}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {order.phone || ""}
                            </p>
                          </div>
                        </div>

                        {/* Order Summary */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eadfce] bg-[#fffaf5] px-4 py-3">
                          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                            <span>
                              Subtotal: ₹
                              {Number(order.subtotal || 0).toLocaleString(
                                "en-IN",
                              )}
                            </span>
                            <span>
                              GST: ₹
                              {Number(order.gstAmount || 0).toLocaleString(
                                "en-IN",
                              )}
                            </span>
                            <span>
                              Shipping: ₹
                              {Number(order.shipping || 0).toLocaleString(
                                "en-IN",
                              )}
                            </span>
                          </div>

                          <div className="text-right">
                            <p className="text-xs text-gray-500">
                              Total Amount
                            </p>
                            <p className="text-xl font-bold text-[#a47743]">
                              ₹
                              {Number(order.total || 0).toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Other Pages */}
            {activeMenu !== "Dashboard" &&
              activeMenu !== "Contact Messages" &&
              activeMenu !== "My Orders" && (
                <section className="rounded-3xl border border-[#eee7de] bg-white p-8 shadow-sm sm:p-12">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f7f1e8] text-2xl text-[#a47743]">
                    <FontAwesomeIcon
                      icon={
                        menuItems.find((item) => item.name === activeMenu)
                          ?.icon || faGem
                      }
                    />
                  </div>

                  <h2 className="text-2xl font-bold text-[#3d2b1f]">
                    {activeMenu}
                  </h2>

                  <p className="mt-3 text-sm text-gray-500">
                    {activeMenu} section will be connected next.
                  </p>
                </section>
              )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profiles;

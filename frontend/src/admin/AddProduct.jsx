import React, { useState, useEffect } from "react";
import API from "../axios/api";
import { toast } from "react-toastify";
import AOS from "aos";
import "aos/dist/aos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faMagnifyingGlass,
  faRotate,
  faTrash,
  faPenToSquare,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Pagination from "../components/Pagination";
import useDebounce from "../hooks/useDebounce";

function AddProduct() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const debouncedSearch = useDebounce(search, 300); //debounce

  const [isopen, setIsOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const [thumbnail, setThumbnail] = useState(null);
  const [images, setImages] = useState([]);

  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const [imagePreviews, setImagePreviews] = useState([]);

  const [submitting, setSubmitting] = useState(false);
  const [updatingStatusId, setUpdatingStatusId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalActive, setTotalActive] = useState(0);
  const [totalInactive, setTotalInactive] = useState(0);

  const [limit, setLimit] = useState(10);
  const [sortBy, setSortBy] = useState("");

  const initialForm = {
    productname: "",
    price: "",
    category: "",
    material: "",
    stock: "",
    size: "",
    weight: "",
    height: "",
    gst: "3",
    sku: "",
    status: "Active",
    description: "",
  };

  const [formData, setFormData] = useState(initialForm);

  // IMAGE URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "";

    if (/^https?:\/\//i.test(imagePath)) {
      return imagePath;
    }

    const baseURL = import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "");
    const cleanPath = imagePath.replace(/^\/+/, "");

    if (cleanPath.startsWith("image/") || cleanPath.startsWith("uploads/")) {
      return `${baseURL}/${cleanPath}`;
    }

    return `${baseURL}/image/${cleanPath.split("/").pop()}`;
  };

  // GET ALL PRODUCTS
  const getProducts = async (page = currentPage) => {
    try {
      setLoading(true);

      const response = await API.get("/products", {
        params: {
          page,
          limit,
          search: debouncedSearch,
          status: statusFilter,
          sortBy: sortBy,
        },
      });

      const result = response.data;

      setProducts(result.products || []);
      setTotalActive(result.totalActive || 0);
      setTotalInactive(result.totalInactive || 0);

      setCurrentPage(result.pagination.currentPage);
      setTotalPages(result.pagination.totalPages);
      setTotalProducts(result.pagination.totalProducts);
    } catch (error) {
      console.error("Get Products Error:", error);
      toast.error(error.response?.data?.message || "Products load failed");
    } finally {
      setLoading(false);
    }
  };

  // GET ACTIVE CATEGORIES
  const getActiveCategories = async () => {
    try {
      const response = await API.get("/category/all");

      if (response.data.success) {
        const activeCategories = (response.data.categories || []).filter(
          (category) => category.status === "Active",
        );

        setCategories(activeCategories);
      }
    } catch (error) {
      console.error("Get Categories Error:", error);
      toast.error("Categories load failed");
    }
  };

  // Search અથવા status બદલાય ત્યારે page 1 પર જવું
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, statusFilter, limit, sortBy]);

  // Page અથવા filter બદલાય ત્યારે products fetch કરવા
  useEffect(() => {
    getProducts(currentPage);
  }, [currentPage, debouncedSearch, statusFilter, limit, sortBy]);

  useEffect(() => {
    getActiveCategories();
  }, []);

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";
  // RESET FORM AND IMAGES
  const resetImageFields = () => {
    setThumbnail(null);
    setImages([]);
    setThumbnailPreview("");
    setImagePreviews([]);
  };

  // CLOSE POPUP
  const closePopup = () => {
    setIsOpen(false);
    setEditId(null);
    setFormData({ ...initialForm });
    resetImageFields();
  };

  // OPEN ADD POPUP
  const openAddPopup = () => {
    setEditId(null);
    setFormData({ ...initialForm });
    resetImageFields();
    setIsOpen(true);
  };

  // EDIT PRODUCT
  const handleEdit = (product) => {
    setEditId(product._id);

    setFormData({
      productname: product.productname || "",
      price: product.price ?? "",
      category: product.category || "",
      material: product.material || "",
      stock: product.stock ?? "",
      size: product.size || "",
      weight: product.weight || "",
      height: product.height || "",
      gst: product.gst ?? "3",
      sku: product.sku || "",
      status: product.status || "Active",
      description: product.description || "",
    });

    // Clear newly selected files
    setThumbnail(null);
    setImages([]);

    // Show existing main image
    setThumbnailPreview(getImageUrl(product.thumbnail));

    // Show existing additional images in their slots
    const existingImages = Array.isArray(product.images) ? product.images : [];

    setImagePreviews(
      [0, 1, 2].map((index) =>
        existingImages[index] ? getImageUrl(existingImages[index]) : "",
      ),
    );

    setIsOpen(true);
  };

  // FORM INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // MAIN IMAGE UPLOAD
  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.warning("Please select a valid image");
      e.target.value = "";
      return;
    }

    setThumbnail(file);
    setThumbnailPreview(URL.createObjectURL(file));

    e.target.value = "";
  };

  // REMOVE MAIN IMAGE PREVIEW
  const removeThumbnail = () => {
    setThumbnail(null);
    setThumbnailPreview("");
  };

  // ADDITIONAL IMAGE UPLOAD
  const handleImagesChange = (number, file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.warning("Please select a valid image");
      return;
    }

    const index = number - 1;

    setImages((prev) => {
      const updated = [...prev];
      updated[index] = file;
      return updated;
    });

    setImagePreviews((prev) => {
      const updated = [...prev];
      updated[index] = URL.createObjectURL(file);
      return updated;
    });
  };

  // REMOVE ADDITIONAL IMAGE PREVIEW
  const removeAdditionalImage = (number) => {
    const index = number - 1;

    setImages((prev) => {
      const updated = [...prev];
      updated[index] = null;
      return updated;
    });

    setImagePreviews((prev) => {
      const updated = [...prev];
      updated[index] = "";
      return updated;
    });
  };

  // ADD + UPDATE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      if (!editId && !thumbnail) {
        toast.warning("Please select the main product image");
        return;
      }

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      // Send main image only when a new file is selected
      if (thumbnail instanceof File) {
        data.append("thumbnail", thumbnail);
      }

      // Send new additional images with their slot indexes
      images.forEach((file, index) => {
        if (file instanceof File) {
          data.append("images", file);
          data.append("imageSlots", String(index));
        }
      });

      let response;

      if (editId) {
        response = await API.patch(`/products/${editId}`, data);
      } else {
        response = await API.post("/addproduct", data);
      }

      toast.success(
        response.data.message ||
          (editId
            ? "Product updated successfully!"
            : "Product added successfully!"),
      );

      await getProducts();
      closePopup();
    } catch (error) {
      console.error("Save Product Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const response = await API.delete(`/products/${id}`);

      await getProducts(currentPage);

      toast.success(response.data.message || "Product deleted successfully!");
    } catch (error) {
      console.error("Delete Product Error:", error);

      toast.error(error.response?.data?.message || "Product delete failed!");
    } finally {
      setDeletingId(null);
    }
  };

  // UPDATE PRODUCT STATUS
  const handleStatusChange = async (product, newStatus) => {
    const oldStatus = product.status || "Active";

    if (oldStatus === newStatus) return;

    try {
      setUpdatingStatusId(product._id);

      await API.patch(`/products/${product._id}`, {
        status: newStatus,
      });

      setProducts((prev) =>
        prev.map((item) =>
          item._id === product._id ? { ...item, status: newStatus } : item,
        ),
      );
      await getProducts(currentPage);

      toast.success("Product status updated successfully!");
    } catch (error) {
      console.error("Status Update Error:", error);

      toast.error(error.response?.data?.message || "Status update failed!");
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const totalProduct = totalProducts;
  const filteredProduct = products;

  return (
    <div className="min-h-screen rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div   data-aos="fade-down" className="mb-7 flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Products
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Add and manage jewellery products in your catalogue.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddPopup}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#173B69] hover:shadow-md sm:w-auto"
          >
            <span className="text-xl">+</span>
            Add Product
          </button>
        </div>

        {/* ADD / EDIT MODAL */}
        {isopen && (
          <div
            className=" fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-2 backdrop-blur-sm sm:p-4 lg:p-6"
            onClick={closePopup}
          >
            <div
              className="relative  lg:ml-16  max-h-[96dvh] w-full max-w-5xl overflow-y-auto overflow-x-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[94dvh] lg:max-h-[90dvh] lg:max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* MODAL HEADER */}
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-5 sm:px-8">
                <div>
                  <h2 className="text-xl font-bold text-[#0B1F3A] sm:text-2xl">
                    {editId ? "Edit Product" : "Add New Product"}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Enter your jewellery product details.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closePopup}
                  aria-label="Close popup"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-2xl text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                >
                  &times;
                </button>
              </div>

              <div className="p-5 sm:p-8">
                <form onSubmit={handleSubmit}>
                  {/* PRODUCT INFORMATION */}
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-slate-900">
                      Product Information
                    </h2>

                    <div className="mt-3 h-1 w-12 rounded-full bg-[#0B1F3A]" />
                  </div>

                  <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Product Name</label>
                      <input
                        name="productname"
                        value={formData.productname}
                        onChange={handleChange}
                        placeholder="Enter product name"
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Price</label>
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        min="0"
                        placeholder="Enter price"
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Category</label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      >
                        <option value="" disabled>
                          Select Category
                        </option>

                        {categories.map((category) => (
                          <option
                            key={category._id}
                            value={category.categoryName}
                          >
                            {category.categoryName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Material</label>
                      <select
                        name="material"
                        value={formData.material}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      >
                        <option value="" disabled>
                          Select Material
                        </option>
                        <option value="18K Gold">18K Gold</option>
                        <option value="22K Gold">22K Gold</option>
                        <option value="24K Gold">24K Gold</option>
                        <option value="Silver">Silver</option>
                        <option value="Platinum">Platinum</option>
                        <option value="Rose Gold">Rose Gold</option>
                        <option value="White Gold">White Gold</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Stock</label>
                      <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                        placeholder="Enter available stock"
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Size</label>
                      <input
                        name="size"
                        value={formData.size}
                        onChange={handleChange}
                        placeholder="e.g. 16, 18, Free Size"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Weight</label>
                      <input
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        placeholder="e.g. 5.2 g"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Height</label>
                      <input
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                        placeholder="e.g. 2.5 cm"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>GST (%)</label>
                      <input
                        type="number"
                        name="gst"
                        value={formData.gst}
                        onChange={handleChange}
                        min="0"
                        max="100"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Product Code / SKU</label>
                      <input
                        name="sku"
                        value={formData.sku}
                        onChange={handleChange}
                        placeholder="e.g. JWL-RNG-001"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Product Status</label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className={labelClass}>Description</label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Enter product description"
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  </div>

                  {/* PRODUCT IMAGES */}
                  <div className="mt-9">
                    <h2 className="text-xl font-bold text-slate-900">
                      Product Images
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      1 Main Image + 3 Additional Images (Total 4)
                    </p>

                    <div className="mt-2 h-1 w-8 rounded bg-slate-900" />

                    {/* MAIN IMAGE */}
                    <label className={`${labelClass} mt-5 block`}>
                      Main Image
                    </label>

                    <div
                      className={`mt-1 flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-3 py-3 text-center transition-colors ${
                        thumbnailPreview
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-slate-300 bg-slate-50"
                      }`}
                    >
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold ${
                          thumbnailPreview
                            ? "bg-emerald-500 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {thumbnailPreview ? "✓" : "↑"}
                      </div>

                      <p
                        className={`mt-3 text-sm font-semibold ${
                          thumbnailPreview
                            ? "text-emerald-700"
                            : "text-slate-900"
                        }`}
                      >
                        {thumbnailPreview
                          ? thumbnail
                            ? "New Main Image Selected"
                            : "Current Main Image"
                          : "Upload Main Image"}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {thumbnail ? thumbnail.name : "JPG, JPEG or PNG"}
                      </p>

                      {thumbnailPreview && (
                        <div className="relative mt-4">
                          <img
                            src={thumbnailPreview}
                            alt="Main Product Preview"
                            className="h-28 w-28 rounded-lg border border-slate-200 bg-white object-cover shadow-sm"
                          />

                          <button
                            type="button"
                            onClick={removeThumbnail}
                            aria-label="Remove main image"
                            className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-rose-600 text-white shadow-md transition hover:bg-rose-700"
                          >
                            <FontAwesomeIcon icon={faXmark} />
                          </button>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleThumbnailChange}
                        className="mt-4 text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
                      />
                    </div>

                    {/* ADDITIONAL IMAGES */}
                    <label className={`${labelClass} mt-6 block`}>
                      Additional Images
                    </label>

                    <div className="mt-1 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {[1, 2, 3].map((number) => {
                        const file = images[number - 1];
                        const preview = imagePreviews[number - 1];

                        return (
                          <div
                            key={number}
                            className={`flex flex-col items-center rounded-xl border-2 border-dashed p-3 text-center transition-colors ${
                              preview
                                ? "border-emerald-500 bg-emerald-50"
                                : "border-slate-300 bg-slate-50"
                            }`}
                          >
                            <div
                              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                                preview
                                  ? "bg-emerald-500 text-white"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {preview ? "✓" : "+"}
                            </div>

                            <p
                              className={`mt-2 text-xs ${
                                preview
                                  ? "font-semibold text-emerald-700"
                                  : "text-slate-500"
                              }`}
                            >
                              Image {number}
                            </p>

                            {file && (
                              <p className="mt-1 w-full truncate text-xs text-emerald-700">
                                {file.name}
                              </p>
                            )}

                            {preview && (
                              <div className="relative mt-3">
                                <img
                                  src={preview}
                                  alt={`Product Image ${number}`}
                                  className="h-24 w-24 rounded-lg border border-slate-200 bg-white object-cover shadow-sm"
                                />

                                <button
                                  type="button"
                                  onClick={() => removeAdditionalImage(number)}
                                  aria-label={`Remove image ${number}`}
                                  className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-rose-600 text-xs text-white shadow-md transition hover:bg-rose-700"
                                >
                                  <FontAwesomeIcon icon={faXmark} />
                                </button>
                              </div>
                            )}

                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                handleImagesChange(number, file);
                                e.target.value = "";
                              }}
                              className="mt-3 w-full text-xs file:mr-2 file:cursor-pointer file:rounded-md file:border-0 file:bg-slate-900 file:px-2.5 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* FORM BUTTONS */}
                  <div className="mt-9 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-6 sm:flex-row">
                    <button
                      type="button"
                      onClick={closePopup}
                      className="rounded-xl border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="rounded-xl bg-[#0B1F3A] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#173B69] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting
                        ? "Please wait..."
                        : editId
                          ? "Update Product"
                          : "Add Product"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Total Products
            </p>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              {totalProduct}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Active Products
            </p>
            <p className="mt-2 text-3xl font-bold text-emerald-600">
              {totalActive}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Inactive Products
            </p>
            <p className="mt-2 text-3xl font-bold text-rose-600">
              {totalInactive}
            </p>
          </div>
        </div>

        {/* SEARCH + STATUS FILTER + RESET */}
        <div className="mt-7 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Search Products
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Find products by name or SKU and filter by status.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:flex xl:items-center">
              <div className="relative w-full xl:w-72">
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-400"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name or SKU..."
                  className={`${inputClass} h-12 pl-10`}
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`${inputClass} h-12 w-full sm:w-full xl:w-44`}
                aria-label="Filter products by status"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <div className="relative w-full sm:w-56">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={`${inputClass} h-12 w-full sm:w-full xl:w-52`}
                >
                  <option value="">Sort By</option>
                  <option value="productname_asc">Product Name (A–Z)</option>
                  <option value="productname_desc">Product Name (Z–A)</option>
                  <option value="price_asc">Price (Low to High)</option>
                  <option value="price_desc">Price (High to Low)</option>
                  <option value="category_asc">Category (A–Z)</option>
                  <option value="category_desc">Category (Z–A)</option>
                  <option value="stock_asc">Stock (Low to High)</option>
                  <option value="stock_desc">Stock (High to Low)</option>
                  <option value="sku_asc">SKU (A–Z)</option>
                  <option value="sku_desc">SKU (Z–A)</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("All");
                  setSortBy("");
                  setCurrentPage(1);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition duration-200 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
              >
                <FontAwesomeIcon icon={faRotate} />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* PRODUCT TABLE */}
        <div  data-aos="fade-up" className="mt-6 w-full min-w-0  overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <h2 className="text-xl font-bold text-slate-900">Product List</h2>
            <p className="mt-1 text-sm text-slate-500">
              {totalProduct} total Product
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-4">Image</th>
                  <th className="px-5 py-4">Product Name</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Stock</th>
                  <th className="px-5 py-4">SKU</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan="8" className="px-5 py-12">
                      <div className="flex items-center justify-center">
                        <div className="text-center">
                          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-[#142F55]"></div>

                          <p className="mt-4 text-sm font-medium text-gray-500">
                            Loading products...
                          </p>
                        </div>
                      </div>
                    </td>
                  </tr>
                ) : filteredProduct.length === 0 ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-5 py-12 text-center text-sm text-slate-500"
                    >
                      No products found
                    </td>
                  </tr>
                ) : (
                  filteredProduct.map((product) => (
                    <tr
                      key={product._id}
                       data-aos="fade-up"
                      className="transition-colors duration-200 hover:bg-blue-50/50"
                    >
                      <td className="px-5 py-4">
                        <img
                          src={getImageUrl(product.thumbnail)}
                          alt={product.productname}
                          className="h-14 w-14 rounded-xl border border-slate-200 bg-white object-cover shadow-sm"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          {product.productname}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {product.category}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            Number(product.stock) <= 10
                              ? "bg-red-100 text-red-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {product.stock}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {product.sku || "-"}
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={product.status || "Active"}
                          disabled={updatingStatusId === product._id}
                          onChange={(e) =>
                            handleStatusChange(product, e.target.value)
                          }
                          className={`rounded-xl border px-3 py-2 text-sm font-semibold outline-none disabled:opacity-60 ${
                            String(product.status || "Active").toLowerCase() ===
                            "active"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-rose-200 bg-rose-50 text-rose-700"
                          }`}
                        >
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(product)}
                            className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                          >
                            <FontAwesomeIcon icon={faPenToSquare} />
                            Edit
                          </button>

                          <button
                            type="button"
                            disabled={deletingId === product._id}
                            onClick={() => handleDelete(product._id)}
                            className="inline-flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600 transition duration-200 hover:border-rose-600 hover:bg-rose-600 hover:text-white disabled:opacity-60"
                          >
                            <FontAwesomeIcon icon={faTrash} />
                            {deletingId === product._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-800">
                {products.length > 0
                  ? `${(currentPage - 1) * limit + 1}-${
                      (currentPage - 1) * limit + products.length
                    }`
                  : "0"}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-800">
                {totalProducts}
              </span>{" "}
              products
            </p>
          </div>

          {!loading && totalPages > 0 && (
            <Pagination
              totalpages={totalPages}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              rowPerPage={limit}
              setRowPerPage={setLimit}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default AddProduct;

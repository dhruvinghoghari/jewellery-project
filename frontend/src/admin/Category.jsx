
import { useEffect, useState, useCallback } from "react";
import API from "../axios/api";
import { toast } from "react-toastify";
import useDebounce from "../hooks/useDebounce";
import Pagination from "../components/Pagination";
import AOS from "aos";
import "aos/dist/aos.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faPenToSquare,
  faTrash,
  faXmark,
  faMagnifyingGlass,
  faLayerGroup,
  faRotate,
  faFolderOpen,
} from "@fortawesome/free-solid-svg-icons";

const Category = () => {
  const [categories, setCategories] = useState([]);

  const [categoryName, setCategoryName] = useState("");
  const [status, setStatus] = useState("Active");

  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [rowPerPage, setRowPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCategories, setTotalCategories] = useState(0);

  // GET ALL CATEGORIES WITH SEARCH AND PAGINATION
  const fetchCategories = useCallback(
    async (searchValue = debouncedSearch, page = currentPage, limit = rowPerPage) => {
      try {
        setLoading(true);

        const response = await API.get("/category/all", {
          params: {
            search: searchValue,
            page,
            limit,
          },
        });

        if (response.data.success) {
          setCategories(response.data.categories || []);

          const pagination = response.data.pagination;

          setCurrentPage(pagination?.currentPage || 1);
          setTotalPages(pagination?.totalPages || 1);
          setTotalCategories(pagination?.totalCategories || 0);
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to fetch categories"
        );
      } finally {
        setLoading(false);
      }
    },
    [debouncedSearch, currentPage, rowPerPage]
  );

  // FETCH WHEN SEARCH / PAGE / LIMIT CHANGES
  useEffect(() => {
    fetchCategories(debouncedSearch, currentPage, rowPerPage);
  }, [debouncedSearch, currentPage, rowPerPage, fetchCategories]);

  // RESET FORM
  const resetForm = () => {
    setCategoryName("");
    setStatus("Active");
    setEditId(null);
  };

  // ADD / UPDATE CATEGORY
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      toast.error("Please enter category name");
      return;
    }

    try {
      setSubmitting(true);

      const formData = {
        categoryName: categoryName.trim(),
        status,
      };

      let response;

      if (editId) {
        response = await API.put(`/category/update/${editId}`, formData);
      } else {
        response = await API.post("/category/add", formData);
      }

      if (response.data.success) {
        toast.success(response.data.message);

        resetForm();

        // Refresh current page
        await fetchCategories(debouncedSearch, currentPage, rowPerPage);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  // EDIT CATEGORY
  const handleEdit = (category) => {
    setEditId(category._id);
    setCategoryName(category.categoryName);
    setStatus(category.status || "Active");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE CATEGORY
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      const response = await API.delete(`/category/delete/${id}`);

      if (response.data.success) {
        toast.success(response.data.message);

        if (editId === id) {
          resetForm();
        }

        // Calculate page after deletion
        const remainingCategories = totalCategories - 1;
        const updatedTotalPages = Math.max(
          1,
          Math.ceil(remainingCategories / rowPerPage)
        );

        const nextPage = Math.min(currentPage, updatedTotalPages);

        setCurrentPage(nextPage);

        await fetchCategories(debouncedSearch, nextPage, rowPerPage);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Category delete failed");
    }
  };

  // STATISTICS
  const activeCount = categories.filter(
    (category) => category.status === "Active"
  ).length;

  const inactiveCount = categories.filter(
    (category) => category.status === "Inactive"
  ).length;

  // CENTER LOADING SPINNER
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-gray-200 border-t-[#142F55] rounded-full animate-spin mx-auto"></div>

          <p className="text-gray-500 font-medium mt-5">
            Loading categories...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-7">

      {/* PAGE HEADER */}
      <div   data-aos="fade-down" className="mb-7 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[#142F55]">
            <FontAwesomeIcon icon={faLayerGroup} />

            <span className="text-xs font-semibold uppercase tracking-widest">
              Jewelora Admin
            </span>
          </div>

          <h1 className="text-2xl font-bold text-[#142F55] md:text-3xl">
            Category Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage and organize your product categories
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchCategories(debouncedSearch, currentPage, rowPerPage)}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#142F55] bg-white px-5 py-3 text-sm font-semibold text-[#142F55] transition hover:bg-[#142F55] hover:text-white disabled:opacity-60"
        >
          <FontAwesomeIcon
            icon={faRotate}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* STATISTICS */}
      <div  data-aos="fade-up" className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#142F55]">
            {totalCategories}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Active Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {activeCount}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Inactive Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold text-red-600">
            {inactiveCount}
          </h2>
        </div>

      </div>

      {/* ADD / EDIT FORM */}
      <div  data-aos="fade-up" className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex items-center gap-3 border-b border-slate-200 bg-white p-5 md:px-7">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#142F55] text-white shadow-sm">
            <FontAwesomeIcon
              icon={editId ? faPenToSquare : faPlus}
              className="text-lg"
            />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#142F55]">
              {editId ? "Edit Category" : "Add New Category"}
            </h2>

            <p className="text-sm text-slate-500">
              {editId
                ? "Update category information"
                : "Create a new product category"}
            </p>
          </div>

        </div>

        <form onSubmit={handleSubmit} className="p-5 md:p-7">

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* CATEGORY NAME */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Category Name *
              </label>

              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="Enter category name"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#142F55] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* CATEGORY STATUS */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Category Status *
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={`w-full cursor-pointer rounded-xl border px-4 py-3 text-sm font-semibold outline-none transition focus:ring-2 focus:ring-blue-100 ${
                  status === "Active"
                    ? "border-green-200 bg-green-50 text-green-700 focus:border-green-600"
                    : "border-red-200 bg-red-50 text-red-700 focus:border-red-600"
                }`}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

          </div>

          {/* FORM BUTTONS */}
          <div className="mt-6 flex flex-wrap gap-3">

            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 rounded-xl bg-[#142F55] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0B1F3A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FontAwesomeIcon icon={editId ? faPenToSquare : faPlus} />

              {submitting
                ? "Please wait..."
                : editId
                  ? "Update Category"
                  : "Add Category"}
            </button>

            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                <FontAwesomeIcon icon={faXmark} />
                Cancel
              </button>
            )}

          </div>

        </form>
      </div>

      {/* ALL CATEGORIES TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* TABLE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 md:flex-row md:items-center md:px-7">

          <div>
            <h2 className="text-xl font-bold text-[#142F55]">
              All Categories
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View, edit and manage your categories
            </p>
          </div>

          {/* SEARCH */}
          <div className="relative w-full md:w-72">

            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search category..."
              className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#142F55] focus:ring-2 focus:ring-blue-100"
            />

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[700px] text-left">

            <thead className="bg-[#142F55] text-white">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider">
                  No.
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider">
                  Category Name
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider">
                  Status
                </th>

                <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>

              {categories.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-14 text-center">

                    <FontAwesomeIcon
                      icon={faFolderOpen}
                      className="mb-3 text-3xl text-slate-300"
                    />

                    <p className="text-sm font-medium text-slate-500">
                      No categories found
                    </p>

                  </td>
                </tr>
              ) : (
                categories.map((category, index) => (
                  <tr
                    key={category._id}
                    data-aos="fade-up"
                    className="border-b border-slate-100 transition hover:bg-blue-50/40"
                  >

                    <td className="px-6 py-5 text-sm font-medium text-slate-500">
                      {(currentPage - 1) * rowPerPage + index + 1}
                    </td>

                    <td className="px-6 py-5">
                      <span className="text-sm font-bold text-slate-800">
                        {category.categoryName}
                      </span>
                    </td>

                    {/* CATEGORY STATUS */}
                    <td className="px-6 py-5">
                      <span
                        className={`rounded-lg px-3 py-2 text-xs font-bold ${
                          category.status === "Active"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {category.status}
                      </span>
                    </td>

                    {/* ACTION BUTTONS */}
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-center gap-3">

                        {/* EDIT */}
                        <button
                          type="button"
                          onClick={() => handleEdit(category)}
                          title="Edit Category"
                          className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-[#142F55] shadow-sm transition hover:bg-[#142F55] hover:text-white hover:shadow-md"
                        >
                          <FontAwesomeIcon icon={faPenToSquare} />
                          <span>Edit</span>
                        </button>

                        {/* DELETE */}
                        <button
                          type="button"
                          onClick={() => handleDelete(category._id)}
                          title="Delete Category"
                          className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 shadow-[0_3px_10px_rgba(239,68,68,0.18)] transition hover:bg-red-600 hover:text-white hover:shadow-[0_4px_14px_rgba(239,68,68,0.35)]"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                          <span>Delete</span>
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>

        </div>

        {/* TABLE FOOTER */}
        <div className="flex flex-col justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center">

          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-bold text-[#142F55]">
              {totalCategories === 0
                ? 0
                : (currentPage - 1) * rowPerPage + 1}
            </span>
            {" "}to{" "}
            <span className="font-bold text-[#142F55]">
              {Math.min(currentPage * rowPerPage, totalCategories)}
            </span>
            {" "}of{" "}
            <span className="font-bold text-[#142F55]">
              {totalCategories}
            </span>
            {" "}categories
          </p>

        </div>

        {/* PAGINATION */}
        <Pagination
          totalpages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          rowPerPage={rowPerPage}
          setRowPerPage={setRowPerPage}
        />

      </div>
    </div>
  );
};

export default Category;

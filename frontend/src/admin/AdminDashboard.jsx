import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../axios/api";
import { toast } from "react-toastify";
import AOS from "aos";
import "aos/dist/aos.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faUsers,
  faGem,
  faLayerGroup,
  faShoppingBag,
  faIndianRupeeSign,
  faClock,
  faTruck,
  faArrowRight,
  faRotate,
} from "@fortawesome/free-solid-svg-icons";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // FETCH DASHBOARD STATISTICS
  const fetchDashboardStats = async () => {
    try {
      setLoading(true);

      const res = await API.get("/admin/dashboard/stats");

      if (res.data.success) {
        setStats(res.data);
      }
    } catch (error) {
      console.log("Dashboard Error:", error);
      toast.error("Failed to fetch dashboard statistics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      {/* PAGE HEADER */}
      <div
        data-aos="fade-down"
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#142F55]">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Welcome to the Jewelora Admin Panel
          </p>
        </div>

        <button
          onClick={fetchDashboardStats}
          disabled={loading}
          className="flex items-center gap-2 bg-[#142F55] hover:bg-[#1d416f] text-white px-5 py-3 rounded-xl font-semibold shadow-sm transition disabled:opacity-60"
        >
          <FontAwesomeIcon
            icon={faRotate}
            data-aos="zoom-in"
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* CENTER LOADING SPINNER */}
      {loading && (
        <div className="min-h-[65vh] flex items-center justify-center">
          <div className="text-center">
            <div className="w-14 h-14 border-4 border-gray-200 border-t-[#142F55] rounded-full animate-spin mx-auto"></div>

            <p className="text-gray-500 font-medium mt-5">
              Loading dashboard...
            </p>
          </div>
        </div>
      )}

      {/* DASHBOARD CARDS */}
      {!loading && stats && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* TOTAL USERS */}
            <div
              data-aos="fade-up"
              data-aos-delay="0"
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm font-semibold">
                    Total Users
                  </p>

                  <h2 className="text-3xl sm:text-4xl font-bold text-[#142F55] mt-3">
                    {stats.users.total}
                  </h2>
                </div>

                <div className="bg-blue-100 text-[#142F55] w-16 h-16 rounded-2xl flex items-center justify-center">
                  <FontAwesomeIcon icon={faUsers} className="text-2xl" />
                </div>
              </div>

              <p className="text-sm text-gray-400 mt-4">Registered customers</p>

              <div className="flex justify-between items-center border-t border-gray-100 mt-6 pt-4">
                <span className="text-sm text-gray-400">Current total</span>

                <button
                  onClick={() => navigate("/admindashboard/users")}
                  className="flex items-center gap-2 text-[#142F55] hover:text-blue-700 font-semibold text-sm group transition"
                >
                  Overview
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="text-xs group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>

            {/* TOTAL PRODUCTS */}
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm font-semibold">
                    Total Products
                  </p>

                  <h2 className="text-3xl sm:text-4xl font-bold text-[#142F55] mt-3">
                    {stats.products.total}
                  </h2>
                </div>

                <div className="bg-purple-100 text-purple-700 w-16 h-16 rounded-2xl flex items-center justify-center">
                  <FontAwesomeIcon icon={faGem} className="text-2xl" />
                </div>
              </div>

              <p className="text-sm text-gray-400 mt-4">
                Products in inventory
              </p>

              <div className="flex justify-between items-center border-t border-gray-100 mt-6 pt-4">
                <span className="text-sm text-gray-400">Current total</span>

                <button
                  onClick={() => navigate("/admindashboard/addproduct")}
                  className="flex items-center gap-2 text-[#142F55] hover:text-blue-700 font-semibold text-sm group transition"
                >
                  Overview
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="text-xs group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>

            {/* TOTAL CATEGORIES */}
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm font-semibold">
                    Total Categories
                  </p>

                  <h2 className="text-3xl sm:text-4xl font-bold text-[#142F55] mt-3">
                    {stats.categories.total}
                  </h2>
                </div>

                <div className="bg-yellow-100 text-yellow-700 w-16 h-16 rounded-2xl flex items-center justify-center">
                  <FontAwesomeIcon icon={faLayerGroup} className="text-2xl" />
                </div>
              </div>

              <p className="text-sm text-gray-400 mt-4">Available categories</p>

              <div className="flex justify-between items-center border-t border-gray-100 mt-6 pt-4">
                <span className="text-sm text-gray-400">Current total</span>

                <button
                  onClick={() => navigate("/admindashboard/category")}
                  className="flex items-center gap-2 text-[#142F55] hover:text-blue-700 font-semibold text-sm group transition"
                >
                  Overview
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="text-xs group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>

            {/* TOTAL ORDERS */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm font-semibold">
                    Total Orders
                  </p>

                  <h2 className="text-3xl sm:text-4xl font-bold text-[#142F55] mt-3">
                    {stats.orders.total}
                  </h2>
                </div>

                <div className="bg-green-100 text-green-700 w-16 h-16 rounded-2xl flex items-center justify-center">
                  <FontAwesomeIcon icon={faShoppingBag} className="text-2xl" />
                </div>
              </div>

              <p className="text-sm text-gray-400 mt-4">Orders received</p>

              <div className="flex justify-between items-center border-t border-gray-100 mt-6 pt-4">
                <span className="text-sm text-gray-400">Current total</span>

                <button
                  onClick={() => navigate("/admindashboard/orders")}
                  className="flex items-center gap-2 text-[#142F55] hover:text-blue-700 font-semibold text-sm group transition"
                >
                  Overview
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="text-xs group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>

            {/* TOTAL REVENUE */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm font-semibold">
                    Total Revenue
                  </p>

                  <h2 className="text-3xl sm:text-4xl font-bold text-[#142F55] mt-3">
                    ₹{Number(stats.revenue.total).toLocaleString("en-IN")}
                  </h2>
                </div>

                <div className="bg-emerald-100 text-emerald-700 w-16 h-16 rounded-2xl flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faIndianRupeeSign}
                    className="text-2xl"
                  />
                </div>
              </div>

              <p className="text-sm text-gray-400 mt-4">
                Revenue from paid orders
              </p>

              <div className="flex justify-between items-center border-t border-gray-100 mt-6 pt-4">
                <span className="text-sm text-gray-400">Current total</span>

                <button
                  onClick={() => navigate("/admindashboard/orders")}
                  className="flex items-center gap-2 text-[#142F55] hover:text-blue-700 font-semibold text-sm group transition"
                >
                  Overview
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="text-xs group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>

            {/* PENDING ORDERS */}
            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm font-semibold">
                    Pending Orders
                  </p>

                  <h2 className="text-3xl sm:text-4xl font-bold text-[#142F55] mt-3">
                    {stats.orders.pending}
                  </h2>
                </div>

                <div className="bg-orange-100 text-orange-700 w-16 h-16 rounded-2xl flex items-center justify-center">
                  <FontAwesomeIcon icon={faClock} className="text-2xl" />
                </div>
              </div>

              <p className="text-sm text-gray-400 mt-4">
                Orders awaiting action
              </p>

              <div className="flex justify-between items-center border-t border-gray-100 mt-6 pt-4">
                <span className="text-sm text-gray-400">Current total</span>

                <button
                  onClick={() => navigate("/admindashboard/orders")}
                  className="flex items-center gap-2 text-[#142F55] hover:text-blue-700 font-semibold text-sm group transition"
                >
                  Overview
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="text-xs group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* DELIVERED ORDERS */}
          <div
            data-aos="fade-up"
            data-aos-delay="500"
            className="group bg-white p-6 lg:mt-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm font-semibold">
                  Delivered Orders
                </p>

                <h2 className="text-4xl font-extrabold text-[#142F55] mt-3">
                  {stats.orders.delivered}
                </h2>
              </div>

              {/* ICON */}
              <div className="w-16 h-16 -mt-2 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-teal-100 group-hover:scale-110 transition-all duration-300">
                <FontAwesomeIcon icon={faTruck} className="text-2xl" />
              </div>
            </div>

            <p className="text-sm text-gray-400 mt-4">
              Successfully delivered orders
            </p>

            <div className="border-t border-gray-100 mt-6 pt-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">Current total</span>

              <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1.5 rounded-full">
                Completed
              </span>
            </div>
          </div>

          {/* PROFESSIONAL JEWELORA BANNER */}
          <div
            data-aos="fade-up"
            data-aos-delay="600"
            className="mt-8 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#142F55] via-[#1D416F] to-[#31577F] p-7 sm:p-10 shadow-lg"
          >
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-[#E5C18A] uppercase tracking-[3px] text-xs font-bold mb-3">
                  Jewelora Admin Panel
                </p>

                <h2 className="text-white text-2xl sm:text-3xl font-bold">
                  Manage Your Jewellery Business
                </h2>

                <p className="text-blue-100 text-sm sm:text-base mt-3 leading-7">
                  Keep track of your customers, products, categories and orders
                  from one place. Manage your store smoothly with Jewelora.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  onClick={() => navigate("/admindashboard/orders")}
                  className="bg-[#E5C18A] hover:bg-[#d5ad70] text-[#142F55] px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-3 shadow-md"
                >
                  Manage Orders
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </div>
            </div>

            {/* DECORATIVE CIRCLES */}
            <div className="absolute -right-12 -top-16 w-56 h-56 border border-white/10 rounded-full"></div>
            <div className="absolute -right-5 -bottom-28 w-64 h-64 border border-white/10 rounded-full"></div>
          </div>
        </>
      )}

      {/* NO DATA */}
      {!loading && !stats && (
        <div
          data-aos="zoom-in"
          className="bg-white rounded-2xl p-10 text-center shadow-sm border border-gray-100"
        >
          <p className="text-gray-600 font-semibold">
            Dashboard data is not available.
          </p>

          <button
            onClick={fetchDashboardStats}
            className="mt-5 bg-[#142F55] hover:bg-[#1d416f] text-white px-6 py-3 rounded-xl transition"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;

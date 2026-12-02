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

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [monthlyRevenue, setMonthlyRevenue] = useState([]);
  const [orderStatusData, setOrderStatusData] = useState([]);

  // MONTH NAMES
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const revenueChartData = monthNames.map((month, index) => {
    const found = monthlyRevenue.find((item) => item._id === index + 1);

    return {
      month,
      revenue: found ? found.totalRevenue : 0,
    };
  });

  const orderStatusChartData = [
    { name: "Delivered", color: "#6B9B91" },
    { name: "Processing", color: "#A88241" },
    { name: "Pending", color: "#D6A45D" },
    { name: "Confirmed", color: "#142F55" },
    { name: "Shipped", color: "#7295B8" },
    { name: "Cancelled", color: "#C77B65" },
  ].map((status) => {
    const found = orderStatusData.find((item) => item._id === status.name);

    return {
      ...status,
      value: found ? found.totalOrders : 0,
    };
  });

  const totalStatusOrders = orderStatusChartData.reduce(
    (total, item) => total + item.value,
    0,
  );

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

  useEffect(() => {
    const fetchMonthlyRevenue = async () => {
      try {
        const res = await API.get("/admin/dashboard/monthly-revenue");

        setMonthlyRevenue(res.data.revenue);
      } catch (error) {
        console.error("Monthly Revenue Error:", error);
      }
    };

    fetchMonthlyRevenue();
  }, []);

  useEffect(() => {
    const fetchOrderStatus = async () => {
      try {
        const res = await API.get("/admin/dashboard/order-status");

        setOrderStatusData(res.data.orderStatus || []);
      } catch (error) {
        console.error("Order Status Error:", error);
      }
    };

    fetchOrderStatus();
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

          {/* DASHBOARD CHARTS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            {/* PREMIUM REVENUE OVERVIEW */}
            <div
              data-aos="fade-up"
              className="min-w-0 overflow-hidden rounded-[24px] border border-[#E8DCCB] bg-white shadow-[0_8px_30px_rgba(20,47,85,0.06)]"
            >
              {/* HEADER */}
              <div className="flex flex-col gap-4 border-b border-[#F0ECE5] p-6">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F8F4EC] px-3 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#A88241]"></span>
                    <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#A88241]">
                      Jewelora Analytics
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#142F55]">
                    Revenue Overview
                  </h2>

                  <p className="mt-1.5 text-sm text-gray-500">
                    Monthly revenue performance
                  </p>
                </div>
              </div>

              {/* REVENUE AREA CHART */}
              <div className="p-4 sm:p-6">
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={revenueChartData}
                      margin={{ top: 15, right: 10, left: -15, bottom: 5 }}
                    >
                      <defs>
                        <linearGradient
                          id="revenueGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#A88241"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="100%"
                            stopColor="#A88241"
                            stopOpacity={0.01}
                          />
                        </linearGradient>
                      </defs>

                      <CartesianGrid
                        stroke="#F0F1F4"
                        strokeDasharray="4 5"
                        vertical={false}
                      />

                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#64748B", fontSize: 11 }}
                        dy={10}
                      />

                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#64748B", fontSize: 10 }}
                        tickFormatter={(value) => `₹${value}`}
                        width={65}
                      />

                      <Tooltip
                        formatter={(value) => [
                          `₹${Number(value).toLocaleString("en-IN")}`,
                          "Revenue",
                        ]}
                        contentStyle={{
                          borderRadius: "14px",
                          border: "1px solid #E8DCCB",
                          boxShadow: "0 8px 25px rgba(20,47,85,0.10)",
                          padding: "10px 14px",
                        }}
                      />

                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#142F55"
                        strokeWidth={3}
                        fill="url(#revenueGradient)"
                        activeDot={{
                          r: 6,
                          fill: "#A88241",
                          stroke: "#FFFFFF",
                          strokeWidth: 3,
                        }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* PREMIUM MONTHLY ORDERS */}
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="min-w-0 overflow-hidden rounded-[24px] border border-[#E8DCCB] bg-white shadow-[0_8px_30px_rgba(20,47,85,0.06)]"
            >
              {/* HEADER */}
              <div className="flex flex-col gap-4 border-b border-[#F0ECE5] p-6">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F8F4EC] px-3 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#A88241]"></span>
                    <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#A88241]">
                      Jewelora Analytics
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#142F55]">
                    Orders Overview
                  </h2>

                  <p className="mt-1.5 text-sm text-gray-500">
                    Order breakdown by status
                  </p>
                </div>
              </div>

              {/* ORDERS DONUT CHART */}
              <div className="p-4  sm:p-6">
                <div className="relative h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={orderStatusChartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={75}
                        outerRadius={105}
                        paddingAngle={3}
                        stroke="none"
                      >
                        {orderStatusChartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>

                      <Tooltip
                        formatter={(value, name) => [`${value} Orders`, name]}
                        contentStyle={{
                          borderRadius: "14px",
                          border: "1px solid #E8DCCB",
                          boxShadow: "0 8px 25px rgba(20,47,85,0.10)",
                          padding: "10px 14px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xs font-semibold text-gray-400">
                      Total Orders
                    </span>

                    <span className="mt-1 text-3xl font-extrabold text-[#142F55]">
                      {totalStatusOrders.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* ORDER STATUS LEGEND */}
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {orderStatusChartData.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2 rounded-xl border border-[#F0ECE5] bg-[#FAF8F4] px-3 py-3"
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      ></span>

                      <span className="min-w-0 truncate text-xs font-medium text-gray-600">
                        {item.name}
                      </span>

                      <span className="ml-auto text-sm font-bold text-[#142F55]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* DELIVERED ORDERS */}
          <div
            data-aos="fade-up"
            data-aos-delay="500"
            className="group bg-white p-6 mt-6 lg:mt-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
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

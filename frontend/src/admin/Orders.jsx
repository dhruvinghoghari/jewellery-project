import { useEffect, useState } from "react";
import API from "../axios/api";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faClipboardList,
  faClock,
  faCircleCheck,
  faCircleXmark,
  faMagnifyingGlass,
  faFilter,
  faBoxOpen,
} from "@fortawesome/free-solid-svg-icons";

import { toast } from "react-toastify";
import Pagination from "../components/Pagination";
import useDebounce from "../hooks/useDebounce";
import AOS from "aos";
import "aos/dist/aos.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Selected Order For Details
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const [statusFilter, setStatusFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const [rowPerPage, setRowPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);
  const [deliveredOrders, setDeliveredOrders] = useState(0);
  const [cancelledOrders, setCancelledOrders] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);

  // Fetch All Orders
  const fetchAllOrders = async () => {
    try {
      setError("");

      const response = await API.get("/order/all-orders", {
        params: {
          search: debouncedSearch,
          status: statusFilter,
          page: currentPage,
          limit: rowPerPage,
        },
      });

      if (response.data.success) {
        setOrders(response.data.orders || []);
        setTotalOrders(response.data.totalOrders || 0);
        setTotalPages(response.data.totalPages || 0);
        setPendingOrders(response.data.pendingOrders || 0);
        setDeliveredOrders(response.data.deliveredOrders || 0);
        setCancelledOrders(response.data.cancelledOrders || 0);
      }
    } catch (error) {
      console.log("Fetch Orders Error:", error);
      setError(error.response?.data?.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  // Call API When Page Loads
  useEffect(() => {
    fetchAllOrders();
  }, [debouncedSearch, statusFilter, currentPage, rowPerPage]);

  // Product Image URL
  const getImageUrl = (path) => {
    if (!path) return "";

    if (path.startsWith("http")) {
      return path;
    }

    const baseURL = (import.meta.env.VITE_API_URL || "").replace(
      /\/api\/?$/,
      "",
    );

    return `${baseURL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  // Update Order Status
  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const response = await API.patch(`/order/update-status/${orderId}`, {
        orderStatus: newStatus,
      });

      if (response.data.success) {
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId
              ? { ...order, orderStatus: newStatus }
              : order,
          ),
        );

        setSelectedOrder((prevOrder) =>
          prevOrder?._id === orderId
            ? { ...prevOrder, orderStatus: newStatus }
            : prevOrder,
        );

        toast.success("Order status updated successfully!");
        await fetchAllOrders();
      }
    } catch (error) {
      console.log("Update Order Status Error:", error);

      toast.error(
        error.response?.data?.message || "Failed to update order status",
      );

      fetchAllOrders();
    }
  };

  // Format Order Date
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Format Amount
  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount || 0);
  };

  // Update Payment Status
  const handlePaymentStatusUpdate = async (orderId, newStatus) => {
    try {
      const response = await API.patch(
        `/order/update-payment-status/${orderId}`,
        {
          paymentStatus: newStatus,
        },
      );

      if (response.data.success) {
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId
              ? { ...order, paymentStatus: newStatus }
              : order,
          ),
        );

        setSelectedOrder((prevOrder) =>
          prevOrder?._id === orderId
            ? { ...prevOrder, paymentStatus: newStatus }
            : prevOrder,
        );

        toast.success("Payment status updated successfully!");
      }
    } catch (error) {
      console.log("Update Payment Status Error:", error);

      toast.error(
        error.response?.data?.message || "Failed to update payment status",
      );
    }
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-gray-200 border-t-[#142F55]"></div>

          <p className="mt-5 font-medium text-gray-500">Loading Orders...</p>
        </div>
      </div>
    );
  }

  // Error Screen
  if (error) {
    return (
      <div className="p-6 text-center">
        <p className="font-semibold text-red-600">{error}</p>

        <button
          onClick={fetchAllOrders}
          className="mt-4 rounded-lg bg-[#0D2340] px-5 py-2.5 font-medium text-white transition hover:bg-[#193B61]"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full rounded-2xl bg-[#F4F7FB] px-3 py-5 shadow-sm sm:px-5 sm:py-6 lg:px-6">
      {/* Page Heading */}
      <div data-aos="fade-down" className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-[#0D2340] sm:text-3xl">
          Order Management
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-[#64748B] sm:text-base">
          Manage, track and monitor all customer orders in one place.
        </p>
      </div>

      {/* Order Summary Cards */}
      <div  data-aos="fade-up" className="mb-6 grid grid-cols-1 gap-4 sm:mb-7 sm:grid-cols-2 xl:grid-cols-4">
        {/* All Orders */}
        <div data-aos="zoom-in"
data-aos-delay="0" className="group relative overflow-hidden rounded-xl border border-[#E1E8F0] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[#64748B]">All Orders</p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0D2340]">
                {totalOrders}
              </h2>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0D2340] transition duration-300 group-hover:bg-[#0D2340] group-hover:text-white sm:h-14 sm:w-14">
              <FontAwesomeIcon icon={faClipboardList} className="text-xl" />
            </div>
          </div>
        </div>

        {/* Pending Orders */}
        <div  data-aos="zoom-in"
data-aos-delay="100" className="group relative overflow-hidden rounded-xl border border-[#E1E8F0] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[#64748B]">
                Pending Orders
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-orange-500">
                {pendingOrders}
              </h2>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition duration-300 group-hover:bg-orange-500 group-hover:text-white sm:h-14 sm:w-14">
              <FontAwesomeIcon icon={faClock} className="text-xl" />
            </div>
          </div>
        </div>

        {/* Delivered Orders */}
        <div data-aos="zoom-in"
data-aos-delay="200" className="group relative overflow-hidden rounded-xl border border-[#E1E8F0] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[#64748B]">
                Delivered Orders
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-green-600">
                {deliveredOrders}
              </h2>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 transition duration-300 group-hover:bg-green-600 group-hover:text-white sm:h-14 sm:w-14">
              <FontAwesomeIcon icon={faCircleCheck} className="text-xl" />
            </div>
          </div>
        </div>

        {/* Cancelled Orders */}
        <div data-aos="zoom-in"
data-aos-delay="300" className="group relative overflow-hidden rounded-xl border border-[#E1E8F0] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[#64748B]">
                Cancelled Orders
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-red-600">
                {cancelledOrders}
              </h2>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 transition duration-300 group-hover:bg-red-600 group-hover:text-white sm:h-14 sm:w-14">
              <FontAwesomeIcon icon={faCircleXmark} className="text-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Status Filter */}
      <div className="mb-6 rounded-xl border border-[#E1E8F0] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          {/* Search Section */}
          <div className="w-full lg:max-w-lg">
            <label className="mb-2 block text-sm font-semibold text-[#334155]">
              Search Orders
            </label>

            <div className="relative">
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#94A3B8]"
              />

              <input
                type="text"
                placeholder="Search by Order ID or Product Name..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-[#DCE3EC] bg-[#F8FAFC] py-3 pl-11 pr-4 text-sm text-[#0D2340] outline-none transition placeholder:text-[#94A3B8] hover:border-[#94A3B8] focus:border-[#0D2340] focus:bg-white focus:ring-2 focus:ring-[#0D2340]/10"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="w-full lg:w-64">
            <label className="mb-2 block text-sm font-semibold text-[#334155]">
              Filter by Status
            </label>

            <div className="relative">
              <FontAwesomeIcon
                icon={faFilter}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#94A3B8]"
              />

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full cursor-pointer appearance-none rounded-lg border border-[#DCE3EC] bg-[#F8FAFC] py-3 pl-11 pr-10 text-sm font-medium text-[#0D2340] outline-none transition hover:border-[#94A3B8] focus:border-[#0D2340] focus:bg-white focus:ring-2 focus:ring-[#0D2340]/10"
              >
                <option value="All">All Orders</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#64748B]">
                ▼
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* All Orders Card */}
      <div className="overflow-hidden rounded-xl border border-[#E1E8F0] bg-white shadow-sm">
        {/* Table Header */}
        <div className="flex flex-col gap-3 border-b border-[#E2E8F0] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-xl font-bold text-[#0D2340]">All Orders</h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage all customer orders.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-[#1D4ED8]">
            <FontAwesomeIcon icon={faBoxOpen} />
            {orders.length} Orders Showing
          </div>
        </div>

        {/* Orders Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            {/* Table Header */}
            <thead className="bg-[#F8FAFC]">
              <tr className="border-b border-[#E1E8F0] text-xs font-bold uppercase tracking-wider text-[#64748B]">
                <th className="px-6 py-5">Image</th>
                <th className="px-6 py-5">Order ID</th>
                <th className="px-6 py-5">Product Name</th>
                <th className="px-6 py-5">Order Date</th>
                <th className="px-6 py-5">Products Qty</th>
                <th className="px-6 py-5">Total Amount</th>
                <th className="px-6 py-5">Order Status</th>
                <th className="px-6 py-5">Payment Status</th>
                <th className="px-6 py-5">View Details</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-[#EDF1F6]">
              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan="9"
                    className="py-16 text-center text-sm font-medium text-[#64748B]"
                  >
                    No Orders Found
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order._id}
                     data-aos="fade-up"
                    className="transition duration-200 hover:bg-[#F8FAFC]"
                  >
                    {/* Image */}
                    <td className="px-6 py-4">
                      {order.items?.[0]?.thumbnail ? (
                        <img
                          src={getImageUrl(order.items[0].thumbnail)}
                          alt={order.items[0].productname}
                          className="h-14 w-14 rounded-xl border border-[#E1E8F0] bg-white object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F1F5F9] text-2xl">
                          💎
                        </div>
                      )}
                    </td>

                    {/* Order ID */}
                    <td className="px-6 py-4">
                      <span className="font-semibold text-[#0D2340]">
                        {order.orderId}
                      </span>
                    </td>

                    {/* Product Name */}
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-[#0D2340]">
                        {order.items?.[0]?.productname || "N/A"}
                      </span>
                    </td>

                    {/* Order Date */}
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-[#64748B]">
                      {formatDate(order.createdAt)}
                    </td>

                    {/* Products Qty */}
                    <td className="px-6 py-4">
                      <span className="inline-flex min-w-9 items-center justify-center rounded-lg bg-[#F1F5F9] px-3 py-1.5 text-sm font-semibold text-[#0D2340]">
                        {order.items?.reduce(
                          (total, item) => total + item.quantity,
                          0,
                        )}
                      </span>
                    </td>

                    {/* Total Amount */}
                    <td className="whitespace-nowrap px-6 py-4 font-bold text-[#0D2340]">
                      {formatPrice(order.total)}
                    </td>

                    {/* Order Status */}
                    <td className="px-3 py-4">
                      <select
                        value={order.orderStatus}
                        disabled={
                          order.orderStatus === "Cancelled" ||
                          order.orderStatus === "Delivered"
                        }
                        onChange={(e) =>
                          handleStatusUpdate(order._id, e.target.value)
                        }
                        className={`cursor-pointer rounded-lg border px-3 py-2.5 text-sm font-semibold outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:opacity-70 ${
                          order.orderStatus === "Cancelled"
                            ? "border-red-200 bg-red-50 text-red-600 focus:border-red-400 focus:ring-red-100"
                            : order.orderStatus === "Delivered"
                              ? "border-green-200 bg-green-50 text-green-700 focus:border-green-400 focus:ring-green-100"
                              : order.orderStatus === "Pending"
                                ? "border-orange-200 bg-orange-50 text-orange-600 focus:border-orange-400 focus:ring-orange-100"
                                : "border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8] focus:border-[#1D4ED8] focus:ring-blue-100"
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>

                        {/* Delivered Order Ma Cancel Option Nahi Aave */}
                        {order.orderStatus !== "Delivered" && (
                          <option value="Cancelled">Cancelled</option>
                        )}
                      </select>
                    </td>

                    {/* Payment Status */}
                    <td className="px-4 py-4">
                      <select
                        value={order.paymentStatus || "Pending"}
                        disabled={order.paymentStatus === "Paid"}
                        onChange={(e) =>
                          handlePaymentStatusUpdate(order._id, e.target.value)
                        }
                        className={`cursor-pointer rounded-lg border px-3 py-2.5 text-sm font-semibold outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:opacity-70 ${
                          order.paymentStatus === "Paid"
                            ? "border-green-200 bg-green-50 text-green-700"
                            : "border-orange-200 bg-orange-50 text-orange-600"
                        }`}
                      >
                        {order.paymentStatus !== "Paid" && (
                          <option value="Pending">Pending</option>
                        )}

                        <option value="Paid">Paid</option>
                      </select>
                    </td>

                    {/* View Details */}
                    <td className="px-4 py-4">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#0D2340] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#193B61] hover:shadow-md"
                      >
                        <FontAwesomeIcon icon={faEye} />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Inside Table Card */}
        <div className="border-t border-[#E1E8F0] bg-white px-3 py-4 sm:px-6">
          <Pagination
            totalpages={totalPages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            rowPerPage={rowPerPage}
            setRowPerPage={setRowPerPage}
          />
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1728]/60 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#E1E8F0] bg-[#F8FAFC] px-5 py-5 sm:px-7">
              <div>
                <h2 className="text-xl font-bold text-[#0D2340]">
                  Order Details
                </h2>

                <p className="mt-1 text-xs text-[#64748B]">
                  Complete information about this order
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-2xl text-[#64748B] shadow-sm transition hover:bg-red-50 hover:text-red-600"
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div className="max-h-[calc(92vh-85px)] overflow-y-auto">
              {/* Customer Details */}
              <div className="p-5 sm:p-7">
                <h3 className="mb-4 border-l-4 border-[#0D2340] pl-3 text-lg font-bold text-[#0D2340]">
                  Customer Information
                </h3>

                <div className="grid grid-cols-1 gap-5 rounded-xl border border-[#E1E8F0] bg-[#F8FAFC] p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      CUSTOMER NAME
                    </p>

                    <p className="mt-2 font-semibold text-[#334155]">
                      {selectedOrder.fullname}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      EMAIL ADDRESS
                    </p>

                    <p className="mt-2 break-all font-semibold text-[#334155]">
                      {selectedOrder.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      PHONE NUMBER
                    </p>

                    <p className="mt-2 font-semibold text-[#334155]">
                      {selectedOrder.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      ORDER DATE
                    </p>

                    <p className="mt-2 font-semibold text-[#334155]">
                      {formatDate(selectedOrder.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="px-5 pb-6 sm:px-7">
                <h3 className="mb-4 border-l-4 border-[#0D2340] pl-3 text-lg font-bold text-[#0D2340]">
                  Shipping Address
                </h3>

                <div className="rounded-xl border border-[#E1E8F0] bg-[#F8FAFC] p-5">
                  <p className="text-sm leading-7 text-[#475569]">
                    {selectedOrder.address}, {selectedOrder.city},{" "}
                    {selectedOrder.state}, {selectedOrder.country} -{" "}
                    {selectedOrder.pincode}
                  </p>
                </div>
              </div>

              {/* Product Details */}
              <div className="px-5 pb-6 sm:px-7">
                <h3 className="mb-4 border-l-4 border-[#0D2340] pl-3 text-lg font-bold text-[#0D2340]">
                  Product Details
                </h3>

                <div className="space-y-4">
                  {selectedOrder.items?.map((item, index) => (
                    <div
                      key={index}
                      className="flex flex-col gap-4 rounded-xl border border-[#E1E8F0] bg-white p-4 transition hover:border-[#CBD5E1] sm:flex-row sm:items-center"
                    >
                      <img
                        src={getImageUrl(item.thumbnail)}
                        alt={item.productname}
                        className="h-24 w-24 rounded-xl border border-[#E1E8F0] object-cover"
                      />

                      <div className="flex-1">
                        <h4 className="font-bold text-[#0D2340]">
                          {item.productname}
                        </h4>

                        <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
                          <p className="text-[#64748B]">
                            Price:{" "}
                            <span className="font-semibold text-[#334155]">
                              {formatPrice(item.price)}
                            </span>
                          </p>

                          <p className="text-[#64748B]">
                            Quantity:{" "}
                            <span className="font-semibold text-[#334155]">
                              {item.quantity}
                            </span>
                          </p>

                          <p className="text-[#64748B]">
                            GST:{" "}
                            <span className="font-semibold text-[#334155]">
                              {formatPrice(item.gstAmount)}
                            </span>
                          </p>
                        </div>

                        <p className="mt-3 border-t border-[#EDF1F6] pt-3 font-bold text-[#0D2340]">
                          Subtotal: {formatPrice(item.subtotal)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Details */}
              <div className="px-5 pb-6 sm:px-7">
                <h3 className="mb-4 border-l-4 border-[#0D2340] pl-3 text-lg font-bold text-[#0D2340]">
                  Payment Details
                </h3>

                <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E1E8F0] bg-[#F8FAFC] p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      PAYMENT METHOD
                    </p>

                    <p className="mt-2 font-semibold text-[#334155]">
                      {selectedOrder.paymentMethod?.toUpperCase() || "-"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      PAYMENT STATUS
                    </p>

                    <p
                      className={`mt-2 inline-flex rounded-md px-2.5 py-1 text-sm font-semibold ${
                        selectedOrder.paymentStatus === "Paid"
                          ? "bg-green-50 text-green-700"
                          : selectedOrder.paymentStatus === "Failed"
                            ? "bg-red-50 text-red-600"
                            : "bg-orange-50 text-orange-600"
                      }`}
                    >
                      {selectedOrder.paymentStatus || "Pending"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="px-5 pb-6 sm:px-7">
                <h3 className="mb-4 border-l-4 border-[#0D2340] pl-3 text-lg font-bold text-[#0D2340]">
                  Order Summary
                </h3>

                <div className="rounded-xl border border-[#E1E8F0] bg-[#F8FAFC] p-5">
                  <div className="flex justify-between py-2.5 text-sm">
                    <span className="text-[#64748B]">Subtotal</span>

                    <span className="font-semibold text-[#334155]">
                      {formatPrice(selectedOrder.subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between py-2.5 text-sm">
                    <span className="text-[#64748B]">GST</span>

                    <span className="font-semibold text-[#334155]">
                      {formatPrice(selectedOrder.gstAmount)}
                    </span>
                  </div>

                  <div className="flex justify-between py-2.5 text-sm">
                    <span className="text-[#64748B]">Shipping</span>

                    <span className="font-semibold text-[#334155]">
                      {formatPrice(selectedOrder.shipping)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#DCE3EC] pt-4">
                    <span className="font-bold text-[#0D2340]">
                      Total Amount
                    </span>

                    <span className="text-xl font-bold text-[#0D2340]">
                      {formatPrice(selectedOrder.total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Information */}
              <div className="px-5 pb-7 sm:px-7">
                <h3 className="mb-4 border-l-4 border-[#0D2340] pl-3 text-lg font-bold text-[#0D2340]">
                  Order Information
                </h3>

                <div className="grid grid-cols-1 gap-5 rounded-xl border border-[#E1E8F0] bg-[#F8FAFC] p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      ORDER ID
                    </p>

                    <p className="mt-2 break-all font-semibold text-[#334155]">
                      {selectedOrder.orderId || "-"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      ORDER DATE
                    </p>

                    <p className="mt-2 font-semibold text-[#334155]">
                      {formatDate(selectedOrder.createdAt)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      ORDER STATUS
                    </p>

                    <p
                      className={`mt-2 inline-flex rounded-md px-2.5 py-1 text-sm font-semibold ${
                        selectedOrder.orderStatus === "Cancelled"
                          ? "bg-red-50 text-red-600"
                          : selectedOrder.orderStatus === "Delivered"
                            ? "bg-green-50 text-green-700"
                            : selectedOrder.orderStatus === "Pending"
                              ? "bg-orange-50 text-orange-600"
                              : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {selectedOrder.orderStatus || "-"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;

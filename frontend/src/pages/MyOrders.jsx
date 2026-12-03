import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../axios/api";
import Swal from "sweetalert2";
import AOS from "aos";
import "aos/dist/aos.css";

import CheckoutStepper from "../components/CheckoutStepper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHashtag,
  faCalendarDays,
  faCreditCard,
  faBoxesStacked,
  faIndianRupeeSign,
  faEye,
  faCircleXmark,
  faGem,
  faBoxOpen,
  faFilePdf,
} from "@fortawesome/free-solid-svg-icons";

import generateInvoice from "../utils/generateInvoice";

const MyOrders = () => {
  const IMAGE_URL = import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "");

  const getImageUrl = (path) => {
    if (!path) return "/placeholder.png";

    if (path.startsWith("http")) {
      return path;
    }

    return `${IMAGE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

  // Fetch My Orders
  const fetchMyOrders = async () => {
    try {
      setLoading(true);

      const res = await API.get("/order/my-orders");

      if (res.data.success) {
        setOrders(res.data.orders || []);
      }
    } catch (error) {
      console.log("Fetch My Orders Error:", error);

      Swal.fire({
        title: "Error!",
        text: error.response?.data?.message || "Unable to fetch your orders.",
        icon: "error",
        confirmButtonColor: "#A88241",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  // Download Invoice
  const handleDownloadInvoice = (order) => {
    try {
      generateInvoice(order);
    } catch (error) {
      console.log("Invoice Download Error:", error);

      Swal.fire({
        title: "Error!",
        text: "Unable to generate invoice. Please try again.",
        icon: "error",
        confirmButtonColor: "#A88241",
      });
    }
  };

  // Cancel Order
  const handleCancelOrder = async (orderId) => {
    try {
      const result = await Swal.fire({
        title: "Cancel Order?",
        text: "Are you sure you want to cancel this order?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#A88241",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, Cancel Order",
        cancelButtonText: "Keep Order",
        reverseButtons: true,
      });

      if (!result.isConfirmed) return;

      const res = await API.patch(`/order/cancel/${orderId}`);

      if (res.data.success) {
        await Swal.fire({
          title: "Cancelled!",
          text: "Your order has been cancelled successfully.",
          icon: "success",
          confirmButtonColor: "#A88241",
        });

        await fetchMyOrders();
      }
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: error.response?.data?.message || "Unable to cancel order.",
        icon: "error",
        confirmButtonColor: "#A88241",
      });

      await fetchMyOrders();
    }
  };

  // Status Styling
  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";

      case "Cancelled":
        return "bg-rose-50 text-rose-700 border-rose-200";

      case "Confirmed":
        return "bg-blue-50 text-blue-700 border-blue-200";

      case "Processing":
        return "bg-purple-50 text-purple-700 border-purple-200";

      case "Shipped":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";

      default:
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
  };

  // Filtered Orders
  const filteredOrders = orders.filter((order) => {
    if (activeFilter === "All") return true;

    if (activeFilter === "Delivered") {
      return order.orderStatus === "Delivered";
    }

    if (activeFilter === "Cancelled") {
      return order.orderStatus === "Cancelled";
    }

    if (activeFilter === "Active") {
      return ["Pending", "Confirmed", "Processing", "Shipped"].includes(
        order.orderStatus,
      );
    }

    return true;
  });

  // Loading State
  if (loading) {
    return (
      <div
        data-aos="fade-in"
        className="min-h-[65vh] flex items-center justify-center"
      >
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-gray-200 border-t-[#142F55] rounded-full animate-spin mx-auto"></div>

          <p className="text-gray-500 font-medium mt-5">
            Fetching your Jewelora orders...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCF6ED] px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-6xl mx-auto">

        {/* CHECKOUT STEPPER - ALL STEPS COMPLETED */}
<div className="mb-10">
  <CheckoutStepper currentStep={4} />
</div>
        {/* Header */}
        <div
          data-aos="fade-down"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E8DCCB] pb-6 mb-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A88241]">
              Account Dashboard
            </p>

            <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#3D2B1F]">
              My Orders
            </h1>

            <p className="mt-2 text-sm text-[#6E5D4F]">
              View, track, and manage your jewellery purchases.
            </p>
          </div>

          {orders.length > 0 && (
            <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#E8DCCB] bg-white px-4 py-2 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#A88241]"></span>

              <span className="text-xs font-semibold text-[#3D2B1F]">
                Total {orders.length} {orders.length === 1 ? "Order" : "Orders"}
              </span>
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        {orders.length > 0 && (
          <div
            data-aos="fade-up"
            className="mb-7 flex flex-wrap items-center gap-2"
          >
            {["All", "Active", "Delivered", "Cancelled"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 ${
                  activeFilter === tab
                    ? "bg-[#3D2B1F] text-white shadow-md"
                    : "bg-white text-[#6E5D4F] border border-[#E8DCCB] hover:border-[#A88241] hover:text-[#3D2B1F]"
                }`}
              >
                {tab}

                {tab === "All" && (
                  <span className="ml-2 opacity-70">{orders.length}</span>
                )}

                {tab === "Active" && (
                  <span className="ml-2 opacity-70">
                    {
                      orders.filter((o) =>
                        [
                          "Pending",
                          "Confirmed",
                          "Processing",
                          "Shipped",
                        ].includes(o.orderStatus),
                      ).length
                    }
                  </span>
                )}

                {tab === "Delivered" && (
                  <span className="ml-2 opacity-70">
                    {orders.filter((o) => o.orderStatus === "Delivered").length}
                  </span>
                )}

                {tab === "Cancelled" && (
                  <span className="ml-2 opacity-70">
                    {orders.filter((o) => o.orderStatus === "Cancelled").length}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* No Orders */}
        {orders.length === 0 ? (
          <div className="flex flex-col items-center text-center rounded-2xl bg-white px-6 py-20 border border-[#E8DCCB] shadow-sm">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FCF6ED] border border-[#E8DCCB] text-[#A88241] mb-5">
              <FontAwesomeIcon icon={faBoxOpen} className="text-2xl" />
            </div>

            <h2 className="text-xl font-bold text-[#3D2B1F]">No Orders Yet</h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#6E5D4F]">
              Your jewellery box is waiting. Explore our timeless collection and
              place your first order today.
            </p>

            <Link
              to="/product"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#A88241] px-8 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#3D2B1F]"
            >
              <FontAwesomeIcon icon={faGem} />
              Explore Collection
            </Link>
          </div>
        ) : filteredOrders.length === 0 ? (
          /* Empty Filter */
          <div className="rounded-2xl border border-[#E8DCCB] bg-white p-12 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-[#3D2B1F]">
              No {activeFilter} Orders
            </h2>

            <p className="mt-2 text-sm text-[#6E5D4F]">
              No orders found under "{activeFilter}" status.
            </p>

            <button
              onClick={() => setActiveFilter("All")}
              className="mt-4 text-xs font-semibold text-[#A88241] underline hover:text-[#3D2B1F]"
            >
              Show All Orders
            </button>
          </div>
        ) : (
          /* Orders List */
          <div className="space-y-6">
            {filteredOrders.map((order) => {
              const firstItem = order.items?.[0];
              const imagePath = getImageUrl(firstItem?.thumbnail);

              return (
                <div
                  key={order._id}
                  data-aos="fade-up"
                  data-aos-delay={(filteredOrders.indexOf(order) % 4) * 100}
                  className="overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4B98C] hover:shadow-lg"
                >
                  {/* Card Top Meta Bar */}
                  <div
                    data-aos="fade-down"
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F2E9DC] bg-[#FAF5EC] px-5 py-4 sm:px-6"
                  >
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                      {/* Order ID */}
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#8C7A6B]">
                          Order ID
                        </span>

                        <span className="mt-1 flex items-center gap-2 text-sm font-bold text-[#3D2B1F]">
                          <FontAwesomeIcon
                            icon={faHashtag}
                            className="text-xs text-[#A88241]"
                          />
                          {order.orderId}
                        </span>
                      </div>

                      <div className="hidden sm:block h-7 w-px bg-[#E8DCCB]"></div>

                      {/* Placed On */}
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#8C7A6B]">
                          Placed On
                        </span>

                        <span className="mt-1 flex items-center gap-2 text-sm font-medium text-[#3D2B1F]">
                          <FontAwesomeIcon
                            icon={faCalendarDays}
                            className="text-[#A88241]"
                          />

                          {new Date(order.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </span>
                      </div>

                      <div className="hidden sm:block h-7 w-px bg-[#E8DCCB]"></div>

                      {/* Payment */}
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#8C7A6B]">
                          Payment
                        </span>

                        <span className="mt-1 flex items-center gap-2 text-sm font-medium uppercase text-[#3D2B1F]">
                          <FontAwesomeIcon
                            icon={faCreditCard}
                            className="text-[#A88241]"
                          />
                          {order.paymentMethod}{" "}
                          <span className="text-xs font-normal capitalize text-[#6E5D4F]">
                            ({order.paymentStatus})
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Status */}
                    <span
                      className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold ${getStatusStyle(
                        order.orderStatus,
                      )}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current"></span>
                      {order.orderStatus}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-5 py-6 sm:px-6">
                    {/* Product Information */}
                    <div
                      data-aos="fade-right"
                      className="flex min-w-0 items-center gap-4 sm:gap-5"
                    >
                      {firstItem?.thumbnail ? (
                        <img
                          src={imagePath}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/placeholder.png";
                          }}
                          alt={firstItem?.productname || "Product"}
                          className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-xl border border-[#E8DCCB] bg-[#FAF5EC] object-cover"
                        />
                      ) : (
                        <div className="flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 items-center justify-center rounded-xl border border-[#E8DCCB] bg-[#FAF5EC] text-xs text-gray-400">
                          <FontAwesomeIcon
                            icon={faBoxOpen}
                            className="text-xl text-[#A88241]"
                          />
                        </div>
                      )}

                      <div className="min-w-0">
                        <Link
                          to={`/my-orders/${order.orderId}`}
                          className="text-base sm:text-lg font-bold text-[#3D2B1F] transition hover:text-[#A88241] line-clamp-2"
                        >
                          {firstItem?.productname || "Jewellery Item"}
                        </Link>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#6E5D4F]">
                          <span className="flex items-center gap-1.5">
                            <FontAwesomeIcon
                              icon={faBoxesStacked}
                              className="text-[#A88241]"
                            />
                            Quantity: {firstItem?.quantity || 1}
                          </span>

                          {order.items?.length > 1 && (
                            <span className="rounded-md border border-[#E8DCCB] bg-[#FCF6ED] px-2.5 py-1 font-semibold text-[#A88241]">
                              +{order.items.length - 1} more{" "}
                              {order.items.length - 1 === 1 ? "item" : "items"}
                            </span>
                          )}
                        </div>

                        <div className="mt-4">
                          <span className="text-xs text-[#8C7A6B]">
                            Total Amount
                          </span>

                          <p className="mt-1 flex items-center gap-1.5 text-xl font-bold text-[#A88241]">
                            <FontAwesomeIcon
                              icon={faIndianRupeeSign}
                              className="text-base"
                            />
                            {order.total?.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div
                      data-aos="fade-left"
                      className="flex flex-col sm:flex-row md:flex-col items-center justify-end gap-3 border-t md:border-t-0 border-[#F2E9DC] pt-4 md:pt-0 shrink-0"
                    >
                      {/* View Details */}
                      <Link
                        to={`/my-orders/${order.orderId}`}
                        title="View Order Details"
                        className="w-full sm:w-40 inline-flex items-center justify-center gap-2 rounded-xl bg-[#A88241] px-5 py-3 text-center text-xs font-semibold text-white shadow-sm transition duration-200 hover:bg-[#3D2B1F]"
                      >
                        <FontAwesomeIcon icon={faEye} />
                        View Details
                      </Link>

                      {/* Download Invoice - Cancelled Order માટે નહીં */}
                      {order.orderStatus !== "Cancelled" && (
                        <button
                          type="button"
                          onClick={() => handleDownloadInvoice(order)}
                          title="Download Invoice"
                          className="w-full sm:w-40 inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4B98C] bg-[#FCF6ED] px-5 py-3 text-xs font-semibold text-[#A88241] transition duration-200 hover:bg-[#A88241] hover:text-white"
                        >
                          <FontAwesomeIcon icon={faFilePdf} />
                          Download PDF
                        </button>
                      )}

                      {/* Cancel Order */}
                      {order.orderStatus === "Pending" && (
                        <button
                          onClick={() => handleCancelOrder(order.orderId)}
                          title="Cancel Order"
                          className="w-full sm:w-40 inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-3 text-xs font-semibold text-rose-600 transition duration-200 hover:bg-rose-600 hover:text-white"
                        >
                          <FontAwesomeIcon icon={faCircleXmark} />
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;

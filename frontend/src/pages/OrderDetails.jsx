import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../axios/api";
import Swal from "sweetalert2";

import OrderTrackingStepper from "../components/OrderTrackingStepper";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faArrowLeft,
  faHashtag,
  faCalendarDays,
  faBoxOpen,
  faIndianRupeeSign,
  faLocationDot,
  faUser,
  faPhone,
  faEnvelope,
  faCreditCard,
  faTruckFast,
  faCircleXmark,
  faGem,
  faReceipt,
  faShieldHalved,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

const OrderDetails = () => {
  const { orderId } = useParams();

  const IMAGE_URL = import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "");

  const getImageUrl = (path) => {
    if (!path) return "";

    if (path.startsWith("http")) {
      return path;
    }

    return `${IMAGE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const formatPrice = (price) => Number(price || 0).toLocaleString("en-IN");

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  // Fetch Order Details
  const fetchOrderDetails = async () => {
    try {
      setLoading(true);

      const res = await API.get(`/order/my-orders/${orderId}`);

      if (res.data.success) {
        setOrder(res.data.order);
      }
    } catch (error) {
      console.log("Fetch Order Details Error:", error);
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  // Cancel Order
  const handleCancelOrder = async () => {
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
          title: "Order Cancelled!",
          text: "Your order has been cancelled successfully.",
          icon: "success",
          confirmButtonColor: "#A88241",
        });

        await fetchOrderDetails();
      }
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: error.response?.data?.message || "Unable to cancel order.",
        icon: "error",
        confirmButtonColor: "#A88241",
      });
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-gray-200 border-t-[#142F55] rounded-full animate-spin mx-auto"></div>

          <p className="text-gray-500 font-medium mt-5">
            Loading order details...
          </p>
        </div>
      </div>
    );
  }

  // Not Found
  if (!order) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F5F2] px-4">
        <div className="w-full max-w-md rounded-xl border border-[#E8DCCB] bg-white p-6 text-center sm:p-9">
          <FontAwesomeIcon
            icon={faBoxOpen}
            className="text-5xl text-[#A88241]"
          />

          <h2 className="mt-5 text-xl font-bold text-[#3D2B1F]">
            Order Not Found
          </h2>

          <p className="mt-2 text-sm text-[#8C7A6B]">
            We couldn't find the order you're looking for.
          </p>

          <Link
            to="/my-orders"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#A88241] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3D2B1F]"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to My Orders
          </Link>
        </div>
      </div>
    );
  }

  // Status Style
  const statusStyle =
    order.orderStatus === "Delivered"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : order.orderStatus === "Cancelled"
        ? "bg-rose-50 text-rose-700 border-rose-200"
        : order.orderStatus === "Shipped"
          ? "bg-indigo-50 text-indigo-700 border-indigo-200"
          : "bg-[#F8F0E5] text-[#A88241] border-[#E8DCCB]";

  // Reusable Section Heading
  const SectionHeading = ({ icon, title, subtitle }) => (
    <div className="mb-4 flex min-w-0 items-center gap-3 sm:mb-5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8F0E5] text-sm text-[#A88241]">
        <FontAwesomeIcon icon={icon} />
      </div>

      <div className="min-w-0">
        <h3 className="text-[15px] font-bold text-[#3D2B1F]">{title}</h3>

        <p className="mt-0.5 text-xs text-[#9A8978]">{subtitle}</p>
      </div>
    </div>
  );

  // Reusable Detail Row
  const DetailRow = ({ icon, label, value }) => (
    <div className="flex items-start gap-3 border-b border-[#F1EAE1] py-3 last:border-0">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F8F0E5] text-xs text-[#A88241]">
        <FontAwesomeIcon icon={icon} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium uppercase tracking-wider text-[#A18E79]">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-semibold leading-5 text-[#3D2B1F]">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F5F2] px-3 py-5 sm:px-5 sm:py-7 lg:px-6 lg:py-8">
      <div className="mx-auto w-full max-w-7xl">
        {/* Back Navigation */}
        <Link
          to="/my-orders"
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#8B704D] transition hover:text-[#3D2B1F] sm:mb-5"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          My Orders
        </Link>

        {/* Page Heading */}
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A88241]">
              JEWELORA ACCOUNT
            </p>

            <h1 className="mt-1 text-xl font-bold text-[#3D2B1F] sm:text-2xl">
              Order Details
            </h1>

            <p className="mt-1 text-xs text-[#8C7A6B] sm:text-sm">
              Your order information and delivery updates.
            </p>
          </div>
        </div>

        {/* Main Order Card */}
        <div className="w-full overflow-hidden rounded-xl border border-[#E9E2D9] bg-white shadow-sm">
          {/* Order Information */}
          <div className="grid grid-cols-2 gap-4 border-b border-[#EDE7DF] bg-[#FFFCF8] px-4 py-5 sm:grid-cols-4 sm:px-6">
            {/* Order Number */}
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#9A8978]">
                ORDER NUMBER
              </p>

              <p className="mt-2 flex min-w-0 items-center gap-2 break-all text-sm font-bold text-[#3D2B1F]">
                <FontAwesomeIcon
                  icon={faHashtag}
                  className="shrink-0 text-[#A88241]"
                />
                {order.orderId}
              </p>
            </div>

            {/* Order Date */}
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#9A8978]">
                ORDER DATE
              </p>

              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#3D2B1F]">
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  className="shrink-0 text-[#A88241]"
                />
                {formatDate(order.createdAt)}
              </p>
            </div>

            {/* Total Amount */}
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#9A8978]">
                TOTAL AMOUNT
              </p>

              <p className="mt-2 flex items-center gap-1 text-base font-bold text-[#A88241]">
                <FontAwesomeIcon icon={faIndianRupeeSign} className="text-sm" />
                {formatPrice(order.total)}
              </p>
            </div>

            {/* Order Status */}
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#9A8978]">
                ORDER STATUS
              </p>

              <span
                className={`mt-2 inline-flex w-fit items-center gap-2 rounded-md border px-3 py-2 text-xs font-bold ${statusStyle}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {order.orderStatus}
              </span>
            </div>
          </div>
          <div className="space-y-6 p-4 sm:space-y-7 sm:p-6">
            {/* Order Tracking */}
            <section>
              <SectionHeading
                icon={faTruckFast}
                title="Order Tracking"
                subtitle="Track your order delivery progress"
              />

              {/* Tracking design is handled inside OrderTrackingStepper */}
              <OrderTrackingStepper status={order.orderStatus} />
            </section>

            <div className="border-t border-[#EEE8E0]" />

            {/* Ordered Products */}
            <section>
              <SectionHeading
                icon={faGem}
                title="Ordered Products"
                subtitle={`${order.items?.length || 0} items in this order`}
              />

              <div className="divide-y divide-[#EEE8E0] border-y border-[#EEE8E0]">
                {order.items?.map((item, index) => {
                  const imagePath = getImageUrl(item.thumbnail);

                  const itemTotal =
                    Number(item.subtotal || 0) + Number(item.gstAmount || 0);

                  return (
                    <div
                      key={item._id || index}
                      className="flex flex-col gap-3 py-4 min-[480px]:flex-row min-[480px]:items-center"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                        {imagePath ? (
                          <img
                            src={imagePath}
                            alt={item.productname || "Product"}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "/placeholder.png";
                            }}
                            className="h-[68px] w-[68px] shrink-0 rounded-lg border border-[#EAE2D8] bg-[#FCF8F2] object-cover sm:h-[76px] sm:w-[76px]"
                          />
                        ) : (
                          <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-lg bg-[#F8F0E5] text-[#A88241] sm:h-[76px] sm:w-[76px]">
                            <FontAwesomeIcon
                              icon={faBoxOpen}
                              className="text-2xl"
                            />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <h4 className="break-words text-sm font-bold text-[#3D2B1F]">
                            {item.productname}
                          </h4>

                          <p className="mt-1 text-xs text-[#8C7A6B]">
                            ₹{formatPrice(item.price)} × {item.quantity}
                          </p>

                          <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                            <span className="rounded bg-[#F8F0E5] px-2 py-1 font-medium text-[#8C704B]">
                              Qty: {item.quantity}
                            </span>

                            <span className="rounded bg-[#F8F0E5] px-2 py-1 font-medium text-[#8C704B]">
                              GST: {item.gst}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#F0EAE2] pt-3 min-[480px]:min-w-28 min-[480px]:flex-col min-[480px]:items-end min-[480px]:justify-center min-[480px]:border-0 min-[480px]:pt-0">
                        <p className="text-[11px] text-[#9A8978]">Item Total</p>

                        <p className="flex items-center gap-1 text-base font-bold text-[#A88241]">
                          <FontAwesomeIcon
                            icon={faIndianRupeeSign}
                            className="text-xs"
                          />
                          {formatPrice(itemTotal)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="border-t border-[#EEE8E0]" />

            {/* Delivery and Payment */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
              {/* Delivery Address */}
              <div className="min-w-0">
                <SectionHeading
                  icon={faLocationDot}
                  title="Delivery Address"
                  subtitle="Your shipping information"
                />

                <div className="rounded-lg border border-[#EEE5DA] bg-[#FFFCF8] px-3 sm:px-4">
                  <DetailRow
                    icon={faUser}
                    label="Full Name"
                    value={order.fullname}
                  />

                  <DetailRow
                    icon={faPhone}
                    label="Phone Number"
                    value={order.phone}
                  />

                  <DetailRow
                    icon={faEnvelope}
                    label="Email Address"
                    value={order.email}
                  />

                  <DetailRow
                    icon={faLocationDot}
                    label="Complete Address"
                    value={[
                      order.address,
                      order.city,
                      order.state,
                      order.country,
                      order.pincode,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  />
                </div>
              </div>

              {/* Payment Details */}
              <div className="min-w-0">
                <SectionHeading
                  icon={faCreditCard}
                  title="Payment Details"
                  subtitle="Your payment information"
                />

                <div className="overflow-hidden rounded-lg border border-[#EEE5DA] bg-[#FFFCF8]">
                  <div className="flex items-center gap-3 border-b border-[#EEE5DA] px-3 py-4 sm:px-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8F0E5] text-[#A88241]">
                      <FontAwesomeIcon icon={faCreditCard} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] text-[#9A8978]">
                        Payment Method
                      </p>

                      <p className="mt-1 break-words text-sm font-bold uppercase text-[#3D2B1F]">
                        {order.paymentMethod}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-b border-[#EEE5DA] px-3 py-4 sm:px-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8F0E5] text-[#A88241]">
                        <FontAwesomeIcon icon={faShieldHalved} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[11px] text-[#9A8978]">
                          Payment Status
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#3D2B1F]">
                          {order.paymentStatus}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full bg-[#F8F0E5] px-2.5 py-1.5 text-[10px] font-bold text-[#A88241] sm:px-3">
                      {order.paymentStatus}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-4 sm:px-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8F0E5] text-[#A88241]">
                      <FontAwesomeIcon icon={faTruckFast} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] text-[#9A8978]">Order Status</p>

                      <p className="mt-1 break-words text-sm font-bold text-[#3D2B1F]">
                        {order.orderStatus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="border-t border-[#EEE8E0]" />

            {/* Price Summary */}
            <section>
              <SectionHeading
                icon={faReceipt}
                title="Price Summary"
                subtitle="A breakdown of your order amount"
              />

              <div className="w-full max-w-md">
                <div className="space-y-4 border-y border-[#EEE5DA] py-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-[#806F5F]">Subtotal</span>

                    <span className="text-sm font-semibold text-[#3D2B1F]">
                      ₹{formatPrice(order.subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-[#806F5F]">GST</span>

                    <span className="text-sm font-semibold text-[#3D2B1F]">
                      ₹{formatPrice(order.gstAmount)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-[#806F5F]">
                      Shipping Charges
                    </span>

                    <span className="text-sm font-semibold text-emerald-700">
                      {Number(order.shipping || 0) === 0
                        ? "FREE"
                        : `₹${formatPrice(order.shipping)}`}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 py-5">
                  <div>
                    <h4 className="text-base font-bold text-[#3D2B1F]">
                      Total Amount
                    </h4>

                    <p className="mt-1 text-xs text-[#9A8978]">
                      Inclusive of all applicable charges
                    </p>
                  </div>

                  <p className="flex shrink-0 items-center gap-1 text-xl font-bold text-[#A88241] sm:text-2xl">
                    <FontAwesomeIcon
                      icon={faIndianRupeeSign}
                      className="text-base"
                    />
                    {formatPrice(order.total)}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Bottom Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#E9E2D9] bg-[#FFFCF8] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <Link
              to="/my-orders"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCCBB2] bg-white px-5 py-2.5 text-sm font-semibold text-[#3D2B1F] transition hover:bg-[#F8F0E5] sm:w-auto"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
              Back to My Orders
            </Link>

            {order.orderStatus === "Pending" && (
              <button
                onClick={handleCancelOrder}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white sm:w-auto"
              >
                <FontAwesomeIcon icon={faCircleXmark} />
                Cancel Order
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;

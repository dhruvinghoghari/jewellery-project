import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import AOS from "aos";
import "aos/dist/aos.css";

import API from "../axios/api";
import { useCart } from "../context/CartContext";

import CheckoutStepper from "../components/CheckoutStepper";
import OrderSuccessPopup from "../components/OrderSuccessPopup";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faArrowLeft,
  faShieldHalved,
  faLock,
  faTruckFast,
  faGem,
  faCreditCard,
  faMoneyBillWave,
  faWallet,
  faCheckCircle,
  faUser,
  faLocationDot,
  faCircleCheck,
  faCircle,
  faCircleExclamation,
  faBox,
} from "@fortawesome/free-solid-svg-icons";

const Payments = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { clearCart } = useCart();

  // Checkout Data
  const {
    customer,
    items = [],
    subtotal = 0,
    gstAmount = 0,
    shipping = 0,
    total = 0,
  } = location.state || {};

  // Payment States
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [selectedOnlinePayment, setSelectedOnlinePayment] = useState("Cards");
  const [loading, setLoading] = useState(false);
  const [paymentWarning, setPaymentWarning] = useState("");

  // Image Base URL
  const imageBaseUrl = import.meta.env.VITE_API_URL?.split("/api")[0] || "";
  // Product Image URL
  const getImageUrl = (path) => {
    if (!path) return "/placeholder.png";

    if (path.startsWith("http")) {
      return path;
    }

    return `${imageBaseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  // Format Price
  const formatPrice = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Payment Options
  const paymentOptions = [
    {
      id: "cod",
      title: "Cash on Delivery",
      subtitle: "Pay when your jewellery arrives",
      icon: faMoneyBillWave,
      badge: "Available",
    },
    {
      id: "card",
      title: "Credit / Debit Card",
      subtitle: "Pay using your credit or debit card",
      icon: faCreditCard,
      badge: "Coming Soon",
    },
    {
      id: "razorpay",
      title: "Online Payment",
      subtitle: "Pay securely using online payment",
      icon: faWallet,
      badge: "Coming Soon",
    },
  ];

  // Handle Payment Selection
  const handlePaymentSelection = (id) => {
    setPaymentMethod(id);
    setPaymentWarning("");

    if (id === "card") {
      setPaymentWarning(
        "Credit / Debit Card payment is currently unavailable. Please select Cash on Delivery.",
      );
    }

    if (id === "razorpay") {
      setPaymentWarning(
        "Online Payment is currently unavailable. Please select Cash on Delivery.",
      );
    }
  };

  // Handle Place Order
  const handlePayment = async (e) => {
    e.preventDefault();

    if (loading) return;

    // Card Payment Warning
    if (paymentMethod === "card") {
      await Swal.fire({
        title: "Payment Unavailable",
        text: "Credit / Debit Card payment is currently unavailable. Please select Cash on Delivery.",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#75452D",
      });

      return;
    }

    // Online Payment Warning
    if (paymentMethod === "razorpay") {
      await Swal.fire({
        title: "Payment Unavailable",
        text: "Online Payment is currently unavailable. Please select Cash on Delivery.",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#75452D",
      });

      return;
    }

    // COD - Create Order in Backend
    if (paymentMethod === "cod") {
      setLoading(true);

      try {
        // Customer Details
        const orderCustomer = {
          fullname: customer.fullname || customer.name || "",
          email: customer.email || "",
          phone: customer.phone || "",
          address: customer.address || "",
          city: customer.city || "",
          state: customer.state || "",
          country: customer.country || "India",
          pincode: customer.pincode || "",
        };

        // Convert Cart Items into Backend Format
        const orderItems = items.map((item) => {
          const productId =
            item.product?._id ||
            (typeof item.product === "string" ? item.product : null) ||
            item.productId?._id ||
            item.productId ||
            null;

          return {
            product: productId,
            quantity: Number(item.quantity || 1),
          };
        });

        // Validate Product IDs
        const invalidProduct = orderItems.some(
          (item) =>
            !item.product ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1,
        );

        if (invalidProduct) {
          throw new Error(
            "Product information is missing. Please go back to your cart and try again.",
          );
        }

        // Backend API Request
        const response = await API.post("/order/create", {
          ...orderCustomer,
          items: orderItems,
          paymentMethod: "cod",
        });

        // Check API Response
        if (!response.data?.success || !response.data?.order) {
          throw new Error(
            response.data?.message || "Unable to place your order.",
          );
        }

        // Get Created Order From Backend
        const createdOrder = response.data.order;

        // Get Backend Order ID
        const orderId = createdOrder.orderId;

        // Get Backend Total
        const orderTotal = createdOrder.total ?? total;
        // Clear Cart After Successful Order Creation
        try {
          await clearCart();
        } catch (cartError) {
          console.error("Cart Clear Error:", cartError);
        }

        // Show Success Popup After Successful Order Creation
        await OrderSuccessPopup({
          orderId: orderId,
          total: orderTotal,
          paymentMethod: createdOrder.paymentMethod || "cod",

          onContinue: () => {
            navigate("/", { replace: true });
          },

          onMyOrders: () => {
            navigate("/my-orders", { replace: true });
          },
        });
      } catch (error) {
        console.error("Create Order Error:", error.response?.data || error);

        Swal.fire({
          icon: "error",
          title: "Order Failed",
          text:
            error.response?.data?.message ||
            error.message ||
            "Something went wrong while placing your order. Please try again.",
          confirmButtonText: "OK",
          confirmButtonColor: "#75452D",
          background: "#FFFCF7",
          color: "#3D2B1F",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  // Redirect If Checkout Data Missing
  if (!customer || !items.length) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FCF6ED] px-4 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#F8F0E5]">
          <FontAwesomeIcon
            icon={faCreditCard}
            className="text-3xl text-[#A47743]"
          />
        </div>

        <h1 className="font-serif text-3xl font-bold text-[#3D2B1F]">
          Checkout Details Not Found
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
          Your checkout information is missing. Please complete your delivery
          details before proceeding to payment.
        </p>

        <button
          onClick={() => navigate("/Checkout")}
          className="mt-7 rounded-full bg-[#75452D] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#5E3724]"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
          Back to Checkout
        </button>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCF6ED] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* CHECKOUT STEPPER */}
        <div className="mb-10">
          <CheckoutStepper currentStep={3} />
        </div>

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* LEFT CONTENT */}
          <div className="space-y-7 lg:col-span-2">
            {/* PAYMENT METHOD CARD */}
            <section
              data-aos="fade-right"
              className="rounded-3xl border border-[#E9D9C5] bg-white p-5 shadow-sm sm:p-8"
            >
              {/* SECTION HEADER */}
              <div className="mb-7 flex items-center gap-4 border-b border-[#F0E7DC] pb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F0E5] text-[#A47743]">
                  <FontAwesomeIcon icon={faCreditCard} className="text-xl" />
                </div>

                <div>
                  <h2 className="font-serif text-xl font-bold text-[#3D2B1F] sm:text-2xl">
                    Choose Payment Method
                  </h2>

                  <p className="mt-1 text-xs text-gray-400">
                    Select one option to complete your purchase
                  </p>
                </div>
              </div>

              {/* PAYMENT WARNING */}
              {paymentWarning && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                  <FontAwesomeIcon
                    icon={faCircleExclamation}
                    className="mt-1 text-lg"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      Payment Method Unavailable
                    </p>

                    <p className="mt-1 text-xs leading-6">{paymentWarning}</p>
                  </div>
                </div>
              )}

              {/* PAYMENT OPTIONS */}
              <div className="space-y-4">
                {paymentOptions.map((option, index) => {
                  const selected = paymentMethod === option.id;

                  return (
                    <button
                      type="button"
                      key={option.id}
                      onClick={() => handlePaymentSelection(option.id)}
                      className={`group w-full rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                        selected
                          ? "border-[#A47743] bg-[#FCF6ED] shadow-[0_5px_20px_rgba(117,69,45,0.12)]"
                          : "border-[#E9D9C5] bg-white hover:border-[#C8A77D] hover:bg-[#FFFEFC]"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {/* ICON */}
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition ${
                            selected
                              ? "bg-[#75452D] text-white"
                              : "bg-[#F8F0E5] text-[#A47743] group-hover:bg-[#F1E5D5]"
                          }`}
                        >
                          <FontAwesomeIcon
                            icon={option.icon}
                            className="text-lg"
                          />
                        </div>

                        {/* DETAILS */}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-semibold text-[#3D2B1F]">
                              {index + 1}. {option.title}
                            </h3>

                            <span
                              className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider ${
                                option.id === "cod"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-[#F8F0E5] text-[#A47743]"
                              }`}
                            >
                              {option.badge}
                            </span>
                          </div>

                          <p className="mt-1 text-xs text-gray-400">
                            {option.subtitle}
                          </p>
                        </div>

                        {/* RADIO */}
                        <FontAwesomeIcon
                          icon={selected ? faCircleCheck : faCircle}
                          className={`shrink-0 text-xl ${
                            selected ? "text-[#A47743]" : "text-gray-300"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* SELECTED PAYMENT DETAILS */}
              <div className="mt-7 rounded-2xl border border-[#E9D9C5] bg-[#FFFEFC] p-5 sm:p-6">
                {/* COD DETAILS */}
                {paymentMethod === "cod" && (
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F0E5] text-[#A47743]">
                        <FontAwesomeIcon icon={faMoneyBillWave} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#3D2B1F]">
                          Cash on Delivery
                        </h3>

                        <p className="mt-1 text-xs text-gray-400">
                          Simple, convenient and secure
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl bg-[#F8F0E5] p-4">
                      <p className="text-sm font-semibold text-[#75452D]">
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className="mr-2"
                        />
                        Pay at your doorstep
                      </p>

                      <p className="mt-2 text-xs leading-6 text-[#927D69]">
                        You can pay when your jewellery order is delivered to
                        your address. Please keep the exact amount ready.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-5 text-xs text-gray-500">
                      <span>
                        <FontAwesomeIcon
                          icon={faTruckFast}
                          className="mr-2 text-[#A47743]"
                        />
                        Pay on delivery
                      </span>

                      <span>
                        <FontAwesomeIcon
                          icon={faShieldHalved}
                          className="mr-2 text-[#A47743]"
                        />
                        Safe shopping
                      </span>
                    </div>
                  </div>
                )}

                {/* CARD DETAILS */}
                {paymentMethod === "card" && (
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F0E5] text-[#A47743]">
                        <FontAwesomeIcon icon={faCreditCard} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#3D2B1F]">
                          Credit / Debit Card
                        </h3>

                        <p className="mt-1 text-xs text-gray-400">
                          Card payment
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 rounded-xl bg-red-50 p-4 text-xs leading-6 text-red-700">
                      Credit / Debit Card payment is currently unavailable.
                      Please select Cash on Delivery to place your order.
                    </p>
                  </div>
                )}

                {/* ONLINE PAYMENT DETAILS */}
                {paymentMethod === "razorpay" && (
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F0E5] text-[#A47743]">
                        <FontAwesomeIcon icon={faWallet} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#3D2B1F]">
                          Online Payment
                        </h3>

                        <p className="mt-1 text-xs text-gray-400">
                          Online payment option
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedOnlinePayment("Cards")}
                      className="relative mt-5 flex min-h-16 w-full items-center gap-3 rounded-xl border border-[#A47743] bg-[#FCF6ED] px-4 py-4 text-left text-[#75452D]"
                    >
                      <FontAwesomeIcon
                        icon={faCreditCard}
                        className="text-xl text-[#A47743]"
                      />

                      <span className="flex-1 text-sm font-semibold">
                        Cards
                      </span>

                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        className="text-xl text-[#A47743]"
                      />
                    </button>

                    <p className="mt-5 rounded-xl bg-red-50 p-4 text-xs leading-6 text-red-700">
                      Online Payment is currently unavailable. Please select
                      Cash on Delivery to place your order.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* DELIVERY DETAILS */}
            <section
              data-aos="fade-right"
              className="rounded-3xl border border-[#E9D9C5] bg-white p-5 shadow-sm sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#F0E7DC] pb-5">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#3D2B1F] sm:text-2xl">
                    Delivery Details
                  </h2>

                  <p className="mt-1 text-xs text-gray-400">
                    Your order will be delivered to this address
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F0E5] text-[#A47743]">
                  <FontAwesomeIcon icon={faTruckFast} className="text-lg" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* NAME */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8F0E5] text-[#A47743]">
                    <FontAwesomeIcon icon={faUser} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Customer Name</p>

                    <p className="mt-1 text-sm font-semibold text-[#493527]">
                      {customer.fullname || customer.name}
                    </p>
                  </div>
                </div>

                {/* PHONE */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8F0E5] text-[#A47743]">
                    <FontAwesomeIcon icon={faTruckFast} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Mobile Number</p>

                    <p className="mt-1 text-sm font-semibold text-[#493527]">
                      {customer.phone}
                    </p>
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="flex items-start gap-3 sm:col-span-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8F0E5] text-[#A47743]">
                    <FontAwesomeIcon icon={faLocationDot} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Delivery Address</p>

                    <p className="mt-1 text-sm leading-6 text-[#493527]">
                      {customer.address}, {customer.city}, {customer.state},
                      {customer.country} - {customer.pincode}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/Checkout"
                state={{
                  customer,
                  items,
                  subtotal,
                  gstAmount,
                  shipping,
                  total,
                }}
                className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A47743] transition hover:text-[#75452D]"
              >
                <FontAwesomeIcon icon={faArrowLeft} />
                Edit Delivery Details
              </Link>
            </section>
          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <aside className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-[#E9D9C5] bg-white shadow-[0_10px_35px_rgba(117,69,45,0.08)]">
              {/* SUMMARY HEADER */}
              <div className="bg-[#75452D] p-6 text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E5C18A]">
                  Jewelora
                </p>

                <h2 className="mt-2 font-serif text-2xl font-semibold">
                  Order Summary
                </h2>

                <p className="mt-2 text-xs text-white/70">
                  {items.length} Products Selected
                </p>
              </div>

              <div className="p-5 sm:p-6">
                {/* PRODUCT LIST */}
                <div className="max-h-[320px] space-y-4 overflow-y-auto">
                  {items.map((item, index) => {
                    const price = Number(
                      item.price || item.product?.price || 0,
                    );

                    const quantity = Number(item.quantity || 1);

                    const image = item.thumbnail || item.product?.thumbnail;

                    const imageUrl = getImageUrl(image);

                    const productName =
                      item.productname ||
                      item.product?.productname ||
                      "Jewellery";

                    return (
                      <div
                        key={item._id || item.product?._id || index}
                        className="flex gap-3 border-b border-[#F0E7DC] pb-4"
                      >
                        <img
                          src={imageUrl}
                          alt={productName}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/placeholder.png";
                          }}
                          className="h-16 w-16 shrink-0 rounded-xl border border-[#E9D9C5] bg-[#FCF6ED] object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <h3 className="line-clamp-2 text-sm font-semibold text-[#493527]">
                            {productName}
                          </h3>

                          <p className="mt-1 text-xs text-gray-400">
                            Quantity: {quantity}
                          </p>

                          <p className="mt-1 text-sm font-bold text-[#75452D]">
                            ₹{formatPrice(price * quantity)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* PRICE DETAILS */}
                <div className="mt-6 space-y-4 border-t border-[#F0E7DC] pt-5">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span>

                    <span className="font-semibold text-[#493527]">
                      ₹{formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm text-gray-500">
                    <span>GST</span>

                    <span className="font-semibold text-[#493527]">
                      ₹{formatPrice(gstAmount)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Shipping</span>

                    <span className="font-semibold text-green-700">
                      {Number(shipping) === 0
                        ? "FREE"
                        : `₹${formatPrice(shipping)}`}
                    </span>
                  </div>

                  <div className="border-t border-dashed border-[#E9D9C5] pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-[#3D2B1F]">
                        Total Amount
                      </span>

                      <span className="font-serif text-2xl font-bold text-[#75452D]">
                        ₹{formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* SELECTED PAYMENT INFO */}
                <div className="mt-5 rounded-xl bg-[#F8F0E5] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#A47743]">
                    Selected Payment
                  </p>

                  <p className="mt-2 text-sm font-semibold text-[#75452D]">
                    {
                      paymentOptions.find(
                        (option) => option.id === paymentMethod,
                      )?.title
                    }

                    {paymentMethod === "razorpay" &&
                      ` - ${selectedOnlinePayment}`}
                  </p>
                </div>

                {/* PLACE ORDER BUTTON */}
                <form onSubmit={handlePayment}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#75452D] px-5 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-lg shadow-[#75452D]/20 transition hover:-translate-y-0.5 hover:bg-[#5E3724] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Place Order
                        <FontAwesomeIcon
                          icon={faArrowLeft}
                          className="rotate-180"
                        />
                      </>
                    )}
                  </button>
                </form>

                {/* BACK TO CHECKOUT */}
                <Link
                  to="/Checkout"
                  state={{
                    customer,
                    items,
                    subtotal,
                    gstAmount,
                    shipping,
                    total,
                  }}
                  className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 transition hover:text-[#75452D]"
                >
                  <FontAwesomeIcon icon={faArrowLeft} />
                  Back to Checkout
                </Link>

                {/* SECURITY FOOTER */}
                <div className="mt-6 border-t border-[#F0E7DC] pt-5">
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                    <FontAwesomeIcon
                      icon={faShieldHalved}
                      className="text-[#A47743]"
                    />
                    Secure Checkout Experience
                  </div>

                  <div className="mt-4 flex justify-center gap-5 text-[10px] text-gray-400">
                    <span>
                      <FontAwesomeIcon icon={faLock} className="mr-1" />
                      Secure
                    </span>

                    <span>
                      <FontAwesomeIcon icon={faGem} className="mr-1" />
                      Premium
                    </span>

                    <span>
                      <FontAwesomeIcon icon={faBox} className="mr-1" />
                      Delivery
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Payments;

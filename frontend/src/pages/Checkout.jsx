
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import CheckoutStepper from "../components/CheckoutStepper";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faPhone,
  faLocationDot,
  faCity,
  faMap,
  faHashtag,
  faArrowLeft,
  faLock,
  faShoppingBag,
  faTruckFast,
  faShieldHalved,
  faGem,
  faGlobe,
  faCreditCard,
} from "@fortawesome/free-solid-svg-icons";

const Checkout = () => {
  const navigate = useNavigate();

  const { cartItems = [] } = useCart();
  const { user } = useAuth();

  // Form Data
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
  });

  // Errors
  const [errors, setErrors] = useState({});

  // Auto Fill Registered User Details
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullname: user.username || "",
        email: user.email || "",
      }));
    }
  }, [user]);

  // Image Base URL
  const imageBaseUrl =
    import.meta.env.VITE_API_URL?.split("/api")[0] || "";

  // Format Price
  const formatPrice = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Product Subtotal
  const subtotal = cartItems.reduce((sum, item) => {
    const price = Number(item.price || item.product?.price || 0);
    const quantity = Number(item.quantity || 1);

    return sum + price * quantity;
  }, 0);

  // GST Calculation
  const gstAmount = cartItems.reduce((sum, item) => {
    const price = Number(item.price || item.product?.price || 0);
    const quantity = Number(item.quantity || 1);
    const gst = Number(item.gst ?? item.product?.gst ?? 0);

    return sum + (price * quantity * gst) / 100;
  }, 0);

  // Shipping
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 50;

  // Final Amount
  const total = subtotal + gstAmount + shipping;

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Handle Mobile Number
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);

    setFormData((prev) => ({
      ...prev,
      phone: value,
    }));

    setErrors((prev) => ({
      ...prev,
      phone: "",
    }));
  };

  // Handle PIN Code
  const handlePincodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);

    setFormData((prev) => ({
      ...prev,
      pincode: value,
    }));

    setErrors((prev) => ({
      ...prev,
      pincode: "",
    }));
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};

    // Full Name
    if (!formData.fullname.trim()) {
      newErrors.fullname = "Please enter your full name.";
    } else if (
      !/^[a-zA-Z\s.'-]{2,50}$/.test(formData.fullname.trim())
    ) {
      newErrors.fullname = "Please enter a valid full name.";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Phone - Any Starting Digit Allowed
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your mobile number.";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone =
        "Mobile number must contain exactly 10 digits.";
    }

    // Address
    if (!formData.address.trim()) {
      newErrors.address = "Please enter your complete address.";
    } else if (formData.address.trim().length < 5) {
      newErrors.address =
        "Address must contain at least 5 characters.";
    }

    // City
    if (!formData.city.trim()) {
      newErrors.city = "Please enter your city.";
    } else if (!/^[a-zA-Z\s.'-]{2,50}$/.test(formData.city.trim())) {
      newErrors.city = "Please enter a valid city name.";
    }

    // State
    if (!formData.state.trim()) {
      newErrors.state = "Please enter your state.";
    } else if (!/^[a-zA-Z\s.'-]{2,50}$/.test(formData.state.trim())) {
      newErrors.state = "Please enter a valid state name.";
    }

    // Country
    if (!formData.country.trim()) {
      newErrors.country = "Please enter your country.";
    }

    // PIN Code - Exactly 6 Digits, Cannot Start With 0
    if (!formData.pincode.trim()) {
      newErrors.pincode = "Please enter your PIN code.";
    } else if (!/^[1-9][0-9]{5}$/.test(formData.pincode)) {
      newErrors.pincode =
        "PIN code must contain 6 digits and cannot start with 0.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Input Styling
  const inputClass = (field) =>
    `w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99] ${
      errors[field] ? "text-red-700" : ""
    }`;

  // Input Wrapper Styling
  const wrapperClass = (field) =>
    `flex items-center rounded-xl border bg-[#FFFEFC] transition-all ${
      errors[field]
        ? "border-red-400 focus-within:ring-4 focus-within:ring-red-100"
        : "border-[#E9DDCE] focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10"
    }`;

  // Error Message
  const ErrorMessage = ({ field }) =>
    errors[field] ? (
      <p className="mt-1.5 text-xs font-medium text-red-500">
        {errors[field]}
      </p>
    ) : null;

  // Submit Checkout
  const handleSubmit = (e) => {
    e.preventDefault();

    // Empty Cart
    if (!cartItems.length) {
      toast.warning(
        "Your cart is empty. Please add products first."
      );
      return;
    }

    // Validate Form
    if (!validateForm()) {
      toast.error("Please correct the highlighted fields.");
      return;
    }

    // Success Toast
    toast.success("Address details saved successfully!");

    // Navigate To Payment Page
    navigate("/payments", {
      state: {
        customer: formData,
        items: cartItems,
        subtotal,
        gstAmount,
        shipping,
        total,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#FCF8F2]">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* CHECKOUT STEPPER */}
        <div className="mb-9">
          <CheckoutStepper currentStep={2} />
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            {/* LEFT CONTENT */}
            <div className="space-y-6 lg:col-span-2">

              {/* CUSTOMER INFORMATION */}
              <section className="rounded-2xl border border-[#EDE1D2] bg-white p-5 shadow-sm sm:p-7">

                <div className="mb-7 flex items-center gap-4 border-b border-[#F0E7DC] pb-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F0E5] text-[#A47743]">
                    <FontAwesomeIcon icon={faUser} className="text-lg" />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-[#493527] sm:text-xl">
                      Customer Information
                    </h2>

                    <p className="mt-1 text-xs text-[#9A8774] sm:text-sm">
                      Your registered contact details
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  {/* FULL NAME */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <div className={wrapperClass("fullname")}>
                      <span className="flex w-12 shrink-0 justify-center text-[#A47743]">
                        <FontAwesomeIcon icon={faUser} />
                      </span>

                      <input
                        type="text"
                        name="fullname"
                        value={formData.fullname}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        readOnly={!!user}
                        className={`${inputClass("fullname")} ${
                          user
                            ? "cursor-not-allowed bg-[#F8F3EC]"
                            : ""
                        }`}
                      />
                    </div>

                    <ErrorMessage field="fullname" />
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Email Address <span className="text-red-500">*</span>
                    </label>

                    <div className={wrapperClass("email")}>
                      <span className="flex w-12 shrink-0 justify-center text-[#A47743]">
                        <FontAwesomeIcon icon={faEnvelope} />
                      </span>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@gmail.com"
                        readOnly={!!user}
                        className={`${inputClass("email")} ${
                          user
                            ? "cursor-not-allowed bg-[#F8F3EC]"
                            : ""
                        }`}
                      />
                    </div>

                    <ErrorMessage field="email" />
                  </div>

                  {/* PHONE */}
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>

                    <div className={wrapperClass("phone")}>
                      <span className="flex w-12 shrink-0 justify-center text-[#A47743]">
                        <FontAwesomeIcon icon={faPhone} />
                      </span>

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder="Enter 10 digit mobile number"
                        maxLength={10}
                        inputMode="numeric"
                        className={inputClass("phone")}
                      />
                    </div>

                    <ErrorMessage field="phone" />
                  </div>

                </div>
              </section>

              {/* SHIPPING ADDRESS */}
              <section className="rounded-2xl border border-[#EDE1D2] bg-white p-5 shadow-sm sm:p-7">

                <div className="mb-7 flex items-center gap-4 border-b border-[#F0E7DC] pb-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F0E5] text-[#A47743]">
                    <FontAwesomeIcon
                      icon={faTruckFast}
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-[#493527] sm:text-xl">
                      Shipping Address
                    </h2>

                    <p className="mt-1 text-xs text-[#9A8774] sm:text-sm">
                      Where should we deliver your jewellery?
                    </p>
                  </div>
                </div>

                <div className="space-y-5">

                  {/* COMPLETE ADDRESS */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Complete Address <span className="text-red-500">*</span>
                    </label>

                    <div className={wrapperClass("address")}>
                      <span className="flex w-12 shrink-0 justify-center text-[#A47743]">
                        <FontAwesomeIcon icon={faLocationDot} />
                      </span>

                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="House number, street, area..."
                        className={inputClass("address")}
                      />
                    </div>

                    <ErrorMessage field="address" />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    {/* CITY */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#493527]">
                        City <span className="text-red-500">*</span>
                      </label>

                      <div className={wrapperClass("city")}>
                        <span className="flex w-12 shrink-0 justify-center text-[#A47743]">
                          <FontAwesomeIcon icon={faCity} />
                        </span>

                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Enter city"
                          className={inputClass("city")}
                        />
                      </div>

                      <ErrorMessage field="city" />
                    </div>

                    {/* STATE */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#493527]">
                        State <span className="text-red-500">*</span>
                      </label>

                      <div className={wrapperClass("state")}>
                        <span className="flex w-12 shrink-0 justify-center text-[#A47743]">
                          <FontAwesomeIcon icon={faMap} />
                        </span>

                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          placeholder="Enter state"
                          className={inputClass("state")}
                        />
                      </div>

                      <ErrorMessage field="state" />
                    </div>

                    {/* COUNTRY */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#493527]">
                        Country <span className="text-red-500">*</span>
                      </label>

                      <div className={wrapperClass("country")}>
                        <span className="flex w-12 shrink-0 justify-center text-[#A47743]">
                          <FontAwesomeIcon icon={faGlobe} />
                        </span>

                        <input
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          placeholder="Enter country"
                          className={inputClass("country")}
                        />
                      </div>

                      <ErrorMessage field="country" />
                    </div>

                    {/* PIN CODE */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#493527]">
                        PIN Code <span className="text-red-500">*</span>
                      </label>

                      <div className={wrapperClass("pincode")}>
                        <span className="flex w-12 shrink-0 justify-center text-[#A47743]">
                          <FontAwesomeIcon icon={faHashtag} />
                        </span>

                        <input
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handlePincodeChange}
                          placeholder="Enter 6 digit PIN code"
                          maxLength={6}
                          inputMode="numeric"
                          className={inputClass("pincode")}
                        />
                      </div>

                      <ErrorMessage field="pincode" />
                    </div>

                  </div>
                </div>
              </section>
            </div>

            {/* RIGHT SIDE ORDER SUMMARY */}
            <aside className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-2xl border border-[#EDE1D2] bg-white shadow-sm">

                {/* SUMMARY HEADER */}
                <div className="bg-[#75452D] p-6 text-white">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                      <FontAwesomeIcon icon={faShoppingBag} />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold">
                        Order Summary
                      </h2>

                      <p className="mt-1 text-xs text-white/70">
                        {cartItems.length} Items in your cart
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6">

                  {/* PRODUCTS */}
                  <div className="max-h-[360px] space-y-4 overflow-y-auto">
                    {cartItems.length > 0 ? (
                      cartItems.map((item) => {
                        const price = Number(
                          item.price || item.product?.price || 0
                        );

                        const quantity = Number(item.quantity || 1);

                        const gst = Number(
                          item.gst ?? item.product?.gst ?? 0
                        );

                        const image =
                          item.thumbnail || item.product?.thumbnail;

                        const imageUrl = image
                          ? `${imageBaseUrl}${image}`
                          : "/placeholder.png";

                        return (
                          <div
                            key={item._id || item.product?._id}
                            className="flex gap-3 border-b border-[#F0E7DC] pb-4"
                          >
                            <img
                              src={imageUrl}
                              alt={
                                item.productname ||
                                item.product?.productname ||
                                "Jewellery"
                              }
                              onError={(e) => {
                                e.currentTarget.src = "/placeholder.png";
                              }}
                              className="h-20 w-20 shrink-0 rounded-xl border border-[#EDE1D2] bg-[#FCF8F2] object-cover"
                            />

                            <div className="min-w-0 flex-1">
                              <h3 className="line-clamp-2 text-sm font-bold text-[#493527]">
                                {item.productname ||
                                  item.product?.productname}
                              </h3>

                              <p className="mt-1 text-xs text-[#9A8774]">
                                Quantity: {quantity}
                              </p>

                              <p className="mt-1 text-xs text-[#9A8774]">
                                GST: {gst}%
                              </p>

                              <p className="mt-2 text-sm font-bold text-[#75452D]">
                                ₹{formatPrice(price * quantity)}
                              </p>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="py-8 text-center">
                        <FontAwesomeIcon
                          icon={faShoppingBag}
                          className="mb-3 text-3xl text-[#C8AD8C]"
                        />

                        <p className="text-sm text-[#927D69]">
                          Your cart is empty
                        </p>

                        <Link
                          to="/products"
                          className="mt-3 inline-block text-sm font-bold text-[#A47743]"
                        >
                          Continue Shopping
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* PRICE BREAKDOWN */}
                  <div className="mt-6 space-y-4 border-t border-[#F0E7DC] pt-5">

                    {/* SUBTOTAL */}
                    <div className="flex justify-between text-sm text-[#927D69]">
                      <span>Subtotal</span>

                      <span className="font-semibold text-[#493527]">
                        ₹{formatPrice(subtotal)}
                      </span>
                    </div>

                    {/* GST */}
                    <div className="flex justify-between text-sm text-[#927D69]">
                      <span>GST</span>

                      <span className="font-semibold text-[#493527]">
                        ₹{formatPrice(gstAmount)}
                      </span>
                    </div>

                    {/* SHIPPING */}
                    <div className="flex justify-between text-sm text-[#927D69]">
                      <span>Shipping Fee</span>

                      <span className="font-semibold text-green-700">
                        {shipping === 0
                          ? "FREE"
                          : `₹${formatPrice(shipping)}`}
                      </span>
                    </div>

                    {/* FREE SHIPPING MESSAGE */}
                    {subtotal > 0 && subtotal < 999 && (
                      <div className="rounded-xl bg-[#FCF6ED] p-3">
                        <p className="text-xs leading-5 text-[#A47743]">
                          Add ₹{formatPrice(999 - subtotal)} more to
                          unlock free shipping!
                        </p>
                      </div>
                    )}

                    {/* TOTAL */}
                    <div className="border-t border-dashed border-[#E9DDCE] pt-5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#493527]">
                          Total Amount
                        </span>

                        <span className="text-2xl font-bold text-[#75452D]">
                          ₹{formatPrice(total)}
                        </span>
                      </div>

                      <p className="mt-2 text-right text-[11px] text-[#AA9A89]">
                        Including calculated GST and applicable charges
                      </p>
                    </div>
                  </div>

                  {/* CONTINUE TO PAYMENT */}
                  <button
                    type="submit"
                    disabled={cartItems.length === 0}
                    className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#75452D] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#75452D]/20 transition-all hover:bg-[#5E3724] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <FontAwesomeIcon icon={faCreditCard} />
                    Continue to Payment
                  </button>

                  {/* BACK TO CART */}
                  <Link
                    to="/cart"
                    className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-[#927D69] transition hover:text-[#75452D]"
                  >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Back to Cart
                  </Link>

                  {/* TRUST SECTION */}
                  <div className="mt-6 border-t border-[#F0E7DC] pt-5">
                    <div className="flex items-center justify-center gap-2 text-xs text-[#927D69]">
                      <FontAwesomeIcon
                        icon={faShieldHalved}
                        className="text-[#A47743]"
                      />
                      Your information is protected
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-5 text-[10px] text-[#A99580]">
                      <span>
                        <FontAwesomeIcon
                          icon={faLock}
                          className="mr-1"
                        />
                        Secure
                      </span>

                      <span>
                        <FontAwesomeIcon
                          icon={faTruckFast}
                          className="mr-1"
                        />
                        Delivery
                      </span>

                      <span>
                        <FontAwesomeIcon
                          icon={faGem}
                          className="mr-1"
                        />
                        Premium
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </aside>

          </div>
        </form>
      </main>
    </div>
  );
};

export default Checkout;

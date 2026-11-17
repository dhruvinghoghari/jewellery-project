
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CheckoutStepper from "../components/CheckoutStepper";
import { useCart } from "../context/CartContext";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faPhone,
  faLocationDot,
  faCity,
  faMap,
  faHashtag,
  faStickyNote,
  faArrowLeft,
  faLock,
  faShoppingBag,
  faTruckFast,
  faShieldHalved,
  faGem,
  faGlobe,
  faBuilding,
  faCreditCard,
} from "@fortawesome/free-solid-svg-icons";

const Checkout = () => {
  const navigate = useNavigate();

  const { cartItems = [] } = useCart();

  // Customer & Address Details
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    address: "",
    landmark: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
    notes: "",
  });

  // Error
  const [error, setError] = useState("");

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
  };

  // Submit Checkout
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!cartItems.length) {
      setError("Your cart is empty. Please add products first.");
      return;
    }

    if (!formData.fullname.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError("Please enter a valid 10 digit Indian mobile number.");
      return;
    }

    if (!formData.address.trim()) {
      setError("Please enter your complete address.");
      return;
    }

    if (!formData.city.trim() || !formData.state.trim()) {
      setError("Please enter your city and state.");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      setError("Please enter a valid 6 digit PIN code.");
      return;
    }

    if (!formData.country.trim()) {
      setError("Please enter your country.");
      return;
    }

    // Navigate to separate Payment Page
    navigate("/payment", {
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

        {/* Stepper */}
        <div className="mb-9 rounded-2xl">
          <CheckoutStepper currentStep={2} />
        </div>

        <form onSubmit={handleSubmit}>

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
                      Enter your personal contact details
                    </p>
                  </div>

                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  {/* Full Name */}
                  <div className="w-full">

                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                      <span className="flex w-12 shrink-0 items-center justify-center text-[#A47743]">
                        <FontAwesomeIcon icon={faUser} />
                      </span>

                      <input
                        type="text"
                        name="fullname"
                        value={formData.fullname}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                      />

                    </div>
                  </div>

                  {/* Email */}
                  <div className="w-full">

                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Email Address <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                      <span className="flex w-12 shrink-0 items-center justify-center text-[#A47743]">
                        <FontAwesomeIcon icon={faEnvelope} />
                      </span>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@gmail.com"
                        className="w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                      />

                    </div>
                  </div>

                  {/* Phone */}
                  <div className="w-full sm:col-span-2">

                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                      <span className="flex w-12 shrink-0 items-center justify-center text-[#A47743]">
                        <FontAwesomeIcon icon={faPhone} />
                      </span>

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter 10 digit mobile number"
                        maxLength={10}
                        className="w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                      />

                    </div>
                  </div>

                </div>
              </section>

              {/* SHIPPING ADDRESS */}
              <section className="rounded-2xl border border-[#EDE1D2] bg-white p-5 shadow-sm sm:p-7">

                <div className="mb-7 flex items-center gap-4 border-b border-[#F0E7DC] pb-5">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F0E5] text-[#A47743]">
                    <FontAwesomeIcon icon={faTruckFast} className="text-lg" />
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

                  {/* Complete Address */}
                  <div className="w-full">

                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Complete Address <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                      <span className="flex w-12 shrink-0 items-center justify-center text-[#A47743]">
                        <FontAwesomeIcon icon={faLocationDot} />
                      </span>

                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="House number, street, area..."
                        className="w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                      />

                    </div>
                  </div>

                  {/* Landmark */}
                  <div className="w-full">

                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Landmark
                      <span className="ml-2 text-xs font-normal text-[#AA9A89]">
                        (Optional)
                      </span>
                    </label>

                    <div className="flex items-center rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                      <span className="flex w-12 shrink-0 items-center justify-center text-[#A47743]">
                        <FontAwesomeIcon icon={faBuilding} />
                      </span>

                      <input
                        type="text"
                        name="landmark"
                        value={formData.landmark}
                        onChange={handleChange}
                        placeholder="Nearby landmark (Optional)"
                        className="w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                      />

                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    {/* City */}
                    <div className="w-full">

                      <label className="mb-2 block text-sm font-semibold text-[#493527]">
                        City <span className="text-red-500">*</span>
                      </label>

                      <div className="flex items-center rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                        <span className="flex w-12 shrink-0 items-center justify-center text-[#A47743]">
                          <FontAwesomeIcon icon={faCity} />
                        </span>

                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Enter city"
                          className="w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                        />

                      </div>
                    </div>

                    {/* State */}
                    <div className="w-full">

                      <label className="mb-2 block text-sm font-semibold text-[#493527]">
                        State <span className="text-red-500">*</span>
                      </label>

                      <div className="flex items-center rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                        <span className="flex w-12 shrink-0 items-center justify-center text-[#A47743]">
                          <FontAwesomeIcon icon={faMap} />
                        </span>

                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          placeholder="Enter state"
                          className="w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                        />

                      </div>
                    </div>

                    {/* Country */}
                    <div className="w-full">

                      <label className="mb-2 block text-sm font-semibold text-[#493527]">
                        Country <span className="text-red-500">*</span>
                      </label>

                      <div className="flex items-center rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                        <span className="flex w-12 shrink-0 items-center justify-center text-[#A47743]">
                          <FontAwesomeIcon icon={faGlobe} />
                        </span>

                        <input
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          placeholder="Enter country"
                          className="w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                        />

                      </div>
                    </div>

                    {/* PIN Code */}
                    <div className="w-full">

                      <label className="mb-2 block text-sm font-semibold text-[#493527]">
                        PIN Code <span className="text-red-500">*</span>
                      </label>

                      <div className="flex items-center rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                        <span className="flex w-12 shrink-0 items-center justify-center text-[#A47743]">
                          <FontAwesomeIcon icon={faHashtag} />
                        </span>

                        <input
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleChange}
                          placeholder="6 digit PIN code"
                          maxLength={6}
                          className="w-full bg-transparent py-3.5 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                        />

                      </div>
                    </div>

                  </div>

                  {/* Order Notes */}
                  <div>

                    <label className="mb-2 block text-sm font-semibold text-[#493527]">
                      Order Notes
                      <span className="ml-2 text-xs font-normal text-[#AA9A89]">
                        (Optional)
                      </span>
                    </label>

                    <div className="flex items-start rounded-xl border border-[#E9DDCE] bg-[#FFFEFC] transition-all focus-within:border-[#A47743] focus-within:ring-4 focus-within:ring-[#A47743]/10">

                      <span className="flex w-12 justify-center pt-4 text-[#A47743]">
                        <FontAwesomeIcon icon={faStickyNote} />
                      </span>

                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Special delivery instructions..."
                        className="w-full resize-none bg-transparent py-3 pr-4 text-sm text-[#493527] outline-none placeholder:text-[#B9AA99]"
                      />

                    </div>
                  </div>

                </div>
              </section>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              )}

            </div>

            {/* RIGHT SIDE SUMMARY */}
            <aside className="lg:sticky lg:top-24">

              <div className="overflow-hidden rounded-2xl border border-[#EDE1D2] bg-white shadow-sm">

                {/* Summary Header */}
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

                  {/* Products */}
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

                  {/* Price Breakdown */}
                  <div className="mt-6 space-y-4 border-t border-[#F0E7DC] pt-5">

                    <div className="flex justify-between text-sm text-[#927D69]">
                      <span>Subtotal</span>

                      <span className="font-semibold text-[#493527]">
                        ₹{formatPrice(subtotal)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm text-[#927D69]">
                      <span>GST</span>

                      <span className="font-semibold text-[#493527]">
                        ₹{formatPrice(gstAmount)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm text-[#927D69]">
                      <span>Shipping Fee</span>

                      <span className="font-semibold text-green-700">
                        {shipping === 0
                          ? "FREE"
                          : `₹${formatPrice(shipping)}`}
                      </span>
                    </div>

                    {subtotal > 0 && subtotal < 999 && (

                      <div className="rounded-xl bg-[#FCF6ED] p-3">

                        <p className="text-xs leading-5 text-[#A47743]">
                          Add ₹{formatPrice(999 - subtotal)} more to unlock
                          free shipping!
                        </p>

                      </div>
                    )}

                    {/* Total */}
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

                  {/* Continue To Payment */}
                  <button
                    type="submit"
                    disabled={cartItems.length === 0}
                    className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#75452D] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#75452D]/20 transition-all hover:bg-[#5E3724] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                  >

                    <FontAwesomeIcon icon={faCreditCard} />

                    Continue to Payment

                  </button>

                  {/* Back to Cart */}
                  <Link
                    to="/cart"
                    className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-[#927D69] transition hover:text-[#75452D]"
                  >

                    <FontAwesomeIcon icon={faArrowLeft} />
                    Back to Cart

                  </Link>

                  {/* Trust */}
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
                        <FontAwesomeIcon icon={faLock} className="mr-1" />
                        Secure
                      </span>

                      <span>
                        <FontAwesomeIcon icon={faTruckFast} className="mr-1" />
                        Delivery
                      </span>

                      <span>
                        <FontAwesomeIcon icon={faGem} className="mr-1" />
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


import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBox,
  faCalendarDays,
  faCheck,
  faCreditCard,
  faLocationDot,
  faTruckFast,
  faBoxOpen,
  faGem,
  faPhone,
  faUser,
} from "@fortawesome/free-solid-svg-icons";

const OrderDetails = () => {
  const { id } = useParams();
  const location = useLocation();

  // MyOrders page માંથી આવેલ order
  const receivedOrder = location.state?.order;

  // Temporary demo data for direct page access
  const demoOrder = {
    _id: id || "JL202611001",
    date: "03 Nov 2026",
    status: "Delivered",
    paymentMethod: "Cash on Delivery",
    subtotal: 4500,
    gst: 99,
    shipping: 0,
    totalAmount: 4599,

    items: [
      {
        name: "Elegant Gold Ring",
        price: 2500,
        quantity: 1,
        material: "Gold",
      },
      {
        name: "Classic Gold Earrings",
        price: 2000,
        quantity: 1,
        material: "Gold",
      },
    ],

    address: {
      name: "Customer Name",
      phone: "+91 98765 43210",
      street: "123, Example Street",
      city: "Surat",
      state: "Gujarat",
      pincode: "395001",
    },
  };

  const order = {
    ...demoOrder,
    ...receivedOrder,
    address: receivedOrder?.address || demoOrder.address,
    items: receivedOrder?.items || demoOrder.items,
  };

  const steps = [
    {
      title: "Order Placed",
      description: "Your order has been successfully placed.",
    },
    {
      title: "Processing",
      description: "Your jewellery is being prepared.",
    },
    {
      title: "Shipped",
      description: "Your order is on its way.",
    },
    {
      title: "Delivered",
      description: "Your order has been delivered.",
    },
  ];

  const statusIndex = {
    Processing: 1,
    Shipped: 2,
    Delivered: 3,
    Cancelled: -1,
  };

  const currentStep = statusIndex[order.status] ?? 0;
  const isCancelled = order.status === "Cancelled";

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  return (
    <div className="min-h-screen bg-[#FCF6ED] px-4 py-10 md:py-14">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <Link
          to="/my-orders"
          className="inline-flex items-center gap-2 text-[#806B58] hover:text-[#B58A50] mb-8 transition"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Back to My Orders
        </Link>

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="text-[#B58A50] uppercase tracking-[4px] text-xs font-semibold mb-3">
              Your Purchase Details
            </p>

            <h1 className="text-3xl md:text-4xl font-serif text-[#3D2B1F] mb-2">
              Order Details
            </h1>

            <p className="text-sm text-[#806B58]">
              Order ID: #{order._id}
            </p>
          </div>

          <span
            className={`px-5 py-2 rounded-full text-sm font-semibold w-fit ${
              isCancelled
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {order.status}
          </span>
        </div>

        {/* Tracking Timeline */}
        <div className="bg-white border border-[#E8DCCB] rounded-2xl p-6 md:p-8 mb-6">
          <h2 className="text-xl font-serif text-[#3D2B1F] mb-8">
            Order Tracking
          </h2>

          {isCancelled ? (
            <div className="bg-red-50 text-red-700 rounded-xl p-5">
              <h3 className="font-semibold mb-1">Order Cancelled</h3>
              <p className="text-sm">
                This order has been cancelled.
              </p>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-[#E8DCCB]" />

              <div
                className="absolute left-5 top-5 w-0.5 bg-[#B58A50] transition-all"
                style={{
                  height: `${(currentStep / (steps.length - 1)) * 100}%`,
                  maxHeight: "calc(100% - 40px)",
                }}
              />

              <div className="space-y-8 relative">
                {steps.map((step, index) => {
                  const completed = index <= currentStep;

                  return (
                    <div key={step.title} className="flex gap-5">
                      <div
                        className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center z-10 ${
                          completed
                            ? "bg-[#B58A50] text-white"
                            : "bg-[#F3E9D8] text-[#B49A78]"
                        }`}
                      >
                        <FontAwesomeIcon
                          icon={completed ? faCheck : faBox}
                        />
                      </div>

                      <div className="pt-1">
                        <h3
                          className={`font-semibold ${
                            completed
                              ? "text-[#3D2B1F]"
                              : "text-[#A99784]"
                          }`}
                        >
                          {step.title}
                        </h3>

                        <p className="text-sm text-[#806B58] mt-1">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Products */}
        <div className="bg-white border border-[#E8DCCB] rounded-2xl p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <FontAwesomeIcon
              icon={faGem}
              className="text-[#B58A50] text-xl"
            />
            <h2 className="text-xl font-serif text-[#3D2B1F]">
              Ordered Products
            </h2>
          </div>

          <div className="space-y-5">
            {order.items.map((item, index) => {
              const product = item.product || {};

              const name =
                item.name || item.productname || product.productname || "Jewellery Product";

              return (
                <div
                  key={item._id || index}
                  className="flex items-center justify-between gap-4 border-b border-[#E8DCCB] pb-5 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-[#F8F0E5] flex items-center justify-center shrink-0">
                      <FontAwesomeIcon
                        icon={faGem}
                        className="text-[#B58A50] text-2xl"
                      />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#3D2B1F]">
                        {name}
                      </h3>

                      <p className="text-sm text-[#806B58] mt-1">
                        Quantity: {item.quantity || 1}
                      </p>

                      {item.material && (
                        <p className="text-xs text-[#9B8875] mt-1">
                          Material: {item.material}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="font-semibold text-[#3D2B1F] whitespace-nowrap">
                    ₹{formatPrice(
                      Number(item.price || 0) * Number(item.quantity || 1)
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Address and Payment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

          {/* Shipping Address */}
          <div className="bg-white border border-[#E8DCCB] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-[#B58A50] text-xl"
              />
              <h2 className="text-xl font-serif text-[#3D2B1F]">
                Shipping Address
              </h2>
            </div>

            <div className="space-y-3 text-sm text-[#806B58]">
              <p className="font-semibold text-[#3D2B1F]">
                <FontAwesomeIcon icon={faUser} className="mr-3 text-[#B58A50]" />
                {order.address.name}
              </p>

              <p>
                {order.address.street}
              </p>

              <p>
                {order.address.city}, {order.address.state} - {order.address.pincode}
              </p>

              <p>
                <FontAwesomeIcon icon={faPhone} className="mr-3 text-[#B58A50]" />
                {order.address.phone}
              </p>
            </div>
          </div>

          {/* Payment Details */}
          <div className="bg-white border border-[#E8DCCB] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <FontAwesomeIcon
                icon={faCreditCard}
                className="text-[#B58A50] text-xl"
              />
              <h2 className="text-xl font-serif text-[#3D2B1F]">
                Payment Details
              </h2>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-[#806B58]">Payment Method</span>
                <span className="font-medium text-[#3D2B1F]">
                  {order.paymentMethod}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#806B58]">Payment Status</span>
                <span className="font-medium text-[#3D2B1F]">
                  {order.paymentStatus || "Pending"}
                </span>
              </div>

              <div className="border-t border-[#E8DCCB] pt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#806B58]">Subtotal</span>
                  <span className="text-[#3D2B1F]">
                    ₹{formatPrice(order.subtotal)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#806B58]">GST</span>
                  <span className="text-[#3D2B1F]">
                    ₹{formatPrice(order.gst)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#806B58]">Shipping</span>
                  <span className="text-[#3D2B1F]">
                    {Number(order.shipping || 0) === 0
                      ? "Free"
                      : `₹${formatPrice(order.shipping)}`}
                  </span>
                </div>

                <div className="border-t border-[#E8DCCB] pt-4 flex justify-between">
                  <span className="font-semibold text-[#3D2B1F]">
                    Grand Total
                  </span>
                  <span className="text-xl font-bold text-[#B58A50]">
                    ₹{formatPrice(order.totalAmount)}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="text-center mt-10">
          <p className="text-[#806B58] text-sm mb-4">
            Thank you for choosing Jewelora.
          </p>

          <Link
            to="/product"
            className="inline-flex items-center gap-2 bg-[#B58A50] hover:bg-[#94703F] text-white px-7 py-3 rounded-xl font-semibold transition"
          >
            Continue Shopping
            <FontAwesomeIcon icon={faTruckFast} />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderDetails;

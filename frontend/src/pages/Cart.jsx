import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faMinus,
  faPlus,
  faShoppingBag,
  faArrowLeft,
  faShieldHalved,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import CheckoutStepper from "../components/CheckoutStepper";



function Cart() {
  const { user } = useAuth();

  const {
    cartItems,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    cartReady,
  } = useCart();

  const navigation = useNavigate()
  const imageBaseUrl = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.split("/api")[0]
    : "";

  const formatPrice = (price) => Number(price || 0).toLocaleString("en-IN");

  if (!cartReady) {
    return (
      <>
        <CheckoutStepper currentStep={1} />

        <div className="flex min-h-[60vh] items-center justify-center bg-[#FCF6ED]">
          <div className="text-center">
            <div className="mx-auto mb-5 h-11 w-11 animate-spin rounded-full border-[3px] border-[#E9D9C5] border-t-[#75452D]" />

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#75452D]">
              Preparing your shopping bag...
            </p>
          </div>
        </div>
      </>
    );
  }

  if (!user) {
    return (
      <section className="flex min-h-[65vh] flex-col items-center justify-center bg-[#FCF6ED] px-4 text-center">
        <div className="mb-7 flex h-24 w-24 items-center justify-center rounded-full border border-[#E9D9C5] bg-white shadow-[0_8px_30px_rgba(117,69,45,0.08)]">
          <FontAwesomeIcon
            icon={faShoppingBag}
            className="text-4xl text-[#A47743]"
          />
        </div>

        <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#3D2B1F] sm:text-4xl">
          Your Shopping Bag
        </h1>

        <p className="mt-4 max-w-md text-sm leading-7 text-gray-500">
          Please sign in to discover your saved jewellery and manage your
          shopping bag.
        </p>

        <Link
          to="/login"
          className="mt-8 rounded-full bg-[#75452D] px-10 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_rgba(117,69,45,0.25)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#4A3023] hover:shadow-[0_12px_28px_rgba(117,69,45,0.3)]"
        >
          Sign In
        </Link>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FCF6ED] px-4 py-16 text-center">
        <div className="mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-[#E9D9C5] bg-white shadow-[0_8px_30px_rgba(117,69,45,0.08)]">
          <FontAwesomeIcon
            icon={faShoppingBag}
            className="text-4xl text-[#A47743]"
          />
        </div>

        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#A47743]">
          A Little Something Special
        </p>

        <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#3D2B1F] sm:text-5xl">
          Your Bag is Waiting
        </h1>

        <p className="mt-5 max-w-md text-sm leading-7 text-gray-500">
          Beautiful things are waiting to be discovered. Explore our collection
          and find a piece that feels uniquely yours.
        </p>

        <Link
          to="/product"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#75452D] px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_rgba(117,69,45,0.25)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#4A3023] hover:shadow-[0_12px_28px_rgba(117,69,45,0.3)]"
        >
          <FontAwesomeIcon icon={faShoppingBag} />
          Explore Collection
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FCF6ED] px-4 py-8 sm:px-8 sm:py-12 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* 4 Step Checkout Progress */}
        <div className="mb-10 rounded-2xl  border-[#E9D9C5]">
          <CheckoutStepper currentStep={1} />
        </div>


        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-gray-400">
          <Link to="/" className="transition hover:text-[#75452D]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#75452D]">Shopping Bag</span>
        </div>

        {/* Page Heading */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-5 border-b border-[#E9D9C5] pb-8">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#A47743]">
              Your Selection
            </p>

            <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#3D2B1F] lg:text-5xl">
              Shopping Bag
            </h1>

            <p className="mt-4 text-sm text-gray-500">
              {cartCount}{" "}
              {cartCount === 1 ? "beautiful piece" : "beautiful pieces"}{" "}
              selected for you
            </p>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-red-600 transition duration-300 hover:border-red-300 hover:bg-red-50"
          >
            <FontAwesomeIcon icon={faTrash} />
            Clear Bag
          </button>
        </div>

        <div className="mb-6">
          <Link
            to="/product"
            className="group/back inline-flex items-center gap-2.5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#75452D] transition duration-300 hover:text-[#A47743]"
          >
            <FontAwesomeIcon
              icon={faArrowLeft}
              className="transition duration-300 group-hover/back:-translate-x-1"
            />
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* Product List */}
          <div className="space-y-6 lg:col-span-2">
            {cartItems.map((item) => {
              const productId =
                typeof item.product === "object"
                  ? item.product?._id
                  : item.product;
              const inStock = Number(item.stock) > 0;
              const quantity = Number(item.quantity || 1);
              const stockLimit = Number(item.stock || 0);

              return (
                <article
                  key={productId}
                  className="group rounded-3xl border border-[#E9D9C5] bg-white p-4 shadow-[0_2px_20px_rgba(117,69,45,0.05)] transition duration-300 hover:border-[#D4B995] hover:shadow-[0_10px_35px_rgba(117,69,45,0.12)] sm:p-5"
                >
                  <div className="flex flex-col gap-6 sm:flex-row">
                    {/* Product Image */}
                    <Link
                      to={`/product/${productId}`}
                      className="relative block h-60 shrink-0 overflow-hidden rounded-2xl bg-[#F5EDE3] sm:h-44 sm:w-40"
                    >
                      <img
                        src={
                          item.thumbnail
                            ? `${imageBaseUrl}${item.thumbnail}`
                            : "/placeholder.png"
                        }
                        alt={item.productname || "Jewellery"}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/placeholder.png";
                        }}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />

                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#75452D] shadow-sm backdrop-blur">
                        Jewelora
                      </span>
                    </Link>

                    {/* Product Details */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-5 py-1">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link to={`/product/${productId}`}>
                              <h2 className="font-serif text-xl font-semibold leading-snug tracking-tight text-[#3D2B1F] transition duration-300 hover:text-[#A47743] sm:text-2xl">
                                {item.productname || "Jewellery"}
                              </h2>
                            </Link>

                            {item.material && (
                              <p className="mt-1.5 text-xs uppercase tracking-[0.12em] text-gray-400">
                                Material: {item.material}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(productId)}
                            aria-label={`Remove ${item.productname || "product"}`}
                            title="Remove item"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-transparent text-gray-300 transition duration-300 hover:border-red-100 hover:bg-red-50 hover:text-red-500"
                          >
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        </div>

                        {/* Stock Badge */}
                        <div className="mt-4">
                          {inStock ? (
                            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-green-700">
                              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                              In Stock
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-red-700">
                              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                              Out of Stock
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Quantity and Price */}
                      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#F3EADD] pt-4">
                        <div>
                          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                            Quantity
                          </p>

                          <div className="inline-flex items-center rounded-full border border-[#E9D9C5] bg-[#FCF6ED] p-1">
                            <button
                              type="button"
                              onClick={() => decreaseQuantity(productId)}
                              disabled={quantity <= 1}
                              aria-label="Decrease quantity"
                              className="flex h-8 w-8 items-center justify-center rounded-full text-[#75452D] transition duration-300 hover:bg-white hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:shadow-none"
                            >
                              <FontAwesomeIcon icon={faMinus} size="xs" />
                            </button>

                            <span className="min-w-10 text-center text-sm font-semibold text-[#3D2B1F]">
                              {quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => increaseQuantity(productId)}
                              disabled={!inStock || quantity >= stockLimit}
                              aria-label="Increase quantity"
                              className="flex h-8 w-8 items-center justify-center rounded-full text-[#75452D] transition duration-300 hover:bg-white hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:shadow-none"
                            >
                              <FontAwesomeIcon icon={faPlus} size="xs" />
                            </button>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                            Price
                          </p>
                          <p className="mt-1 font-serif text-2xl font-semibold text-[#75452D]">
                            ₹{formatPrice(Number(item.price || 0) * quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Order Summary */}
          <aside className="rounded-3xl border border-[#E9D9C5] bg-white p-6 shadow-[0_10px_40px_rgba(117,69,45,0.08)] sm:p-8 lg:sticky lg:top-24">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A47743]">
              Almost Yours
            </p>

            <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-[#3D2B1F] sm:text-3xl">
              Order Summary
            </h2>

            <div className="mt-8 space-y-4 text-sm">
              <div className="flex justify-between gap-4 text-gray-500">
                <span>Subtotal ({cartCount} items)</span>
                <span className="font-semibold text-[#3D2B1F]">
                  ₹{formatPrice(cartTotal)}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-gray-500">
                <span>Shipping</span>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-green-600">
                  Free
                </span>
              </div>

              <div className="flex justify-between gap-4 text-gray-500">
                <span>Discount</span>
                <span>—</span>
              </div>
            </div>

            <div className="my-7 border-t border-dashed border-[#DCC8AE]" />

            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D2B1F]">
                Total
              </span>
              <span className="font-serif text-3xl font-semibold text-[#75452D]">
                ₹{formatPrice(cartTotal)}
              </span>
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Taxes, if applicable, are calculated at checkout.
            </p>

            <button
              type="button"
              onClick={() => navigation("/Checkout")}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#75452D] px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_rgba(117,69,45,0.25)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#4A3023] hover:shadow-[0_12px_28px_rgba(117,69,45,0.32)]"
            >
              Proceed to Checkout
              <FontAwesomeIcon icon={faShoppingBag} />
            </button>

            <div className="mt-7 space-y-4 border-t border-[#F0E5D7] pt-6">
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCF6ED]">
                  <FontAwesomeIcon
                    icon={faTruckFast}
                    className="text-base text-[#A47743]"
                  />
                </span>
                <span>Free shipping on your order</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCF6ED]">
                  <FontAwesomeIcon
                    icon={faShieldHalved}
                    className="text-base text-[#A47743]"
                  />
                </span>
                <span>Secure checkout experience</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Cart;

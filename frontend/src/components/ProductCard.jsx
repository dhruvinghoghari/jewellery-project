import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faShoppingBag } from "@fortawesome/free-solid-svg-icons";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

function ProductCard({ product, isFavorite, onToggleFavorite }) {
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [addingToCart, setAddingToCart] = useState(false);

  const stock = Number(product.stock || 0);
  const inStock = stock > 0;

  const imageBaseUrl = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.split("/api")[0]
  : "";

const imageUrl = product.thumbnail
  ? product.thumbnail.startsWith("http")
    ? product.thumbnail
    : `${imageBaseUrl}${product.thumbnail}`
  : "/placeholder.png";

  const handleAddToCart = async () => {
    if (!user) {
      toast.warning("Please login first to add products to your cart!");
      return;
    }

    if (!inStock || addingToCart) return;

    setAddingToCart(true);

    try {
      const added = await addToCart(product);

      // CartContext already shows success/error toast,
      // so don't show a duplicate toast here.
      if (added === false) {
        return;
      }
    } catch (error) {
      toast.error("Failed to add product to cart!");
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#E9D9C5] bg-white shadow-[0_4px_20px_rgba(61,43,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5B995] hover:shadow-[0_16px_35px_rgba(61,43,31,0.12)]">
      {/* Product Image */}
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F3E9DD]">
        <Link to={`/product/${product._id}`} className="block h-full w-full">
          <img
            src={imageUrl}
            alt={product.productname || "Jewellery"}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/placeholder.png";
            }}
            className="h-full w-full  object-center transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

       {/* Wishlist */}
<button
  type="button"
  onClick={() => {
    if (!user) {
      toast.warning("Please login first to add products to your wishlist!");
      return;
    }

    onToggleFavorite?.(product);
  }}
  aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
  aria-pressed={Boolean(isFavorite)}
  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#E9D9C5] bg-white/95 shadow-md backdrop-blur transition-all duration-300 hover:scale-110 hover:bg-white"
>
  <FontAwesomeIcon
    icon={faHeart}
    className={`text-lg transition-colors duration-300 ${
      isFavorite
        ? "text-red-500"
        : "text-gray-400 hover:text-red-500"
    }`}
  />
</button>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col bg-white p-4">
        {/* Product Name */}
        <h3 className="line-clamp-2 min-h-12 text-base font-bold leading-6 text-[#3D2B1F] transition-colors duration-300 group-hover:text-[#A47743] sm:text-lg">
          {product.productname || product.name || "Jewellery"}
        </h3>

        {/* Short Description */}
        <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-gray-600">
          {product.description ||
            "Discover elegant jewellery for every occasion."}
        </p>

        {/* Divider */}
        <div className="mb-3 mt-3 h-px shrink-0 bg-gradient-to-r from-[#DCC4A8] via-[#F0E5D8] to-transparent" />

        {/* Price and Stock */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.15em] text-[#947D68]">
              Price
            </p>

            <span className="text-xl font-extrabold tracking-tight text-[#75452D] sm:text-2xl">
              ₹{Number(product.price || 0).toLocaleString("en-IN")}
            </span>
          </div>

          <div
            className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-1.5 text-[10px] font-semibold sm:px-3 sm:text-xs ${
              inStock
                ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                : "border-red-100 bg-red-50 text-red-600"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                inStock ? "bg-emerald-500" : "bg-red-500"
              }`}
            />
            {inStock ? "In Stock" : "Out of Stock"}
          </div>
        </div>

        {/* Add to Cart */}
        <div className="mt-auto pt-4">
          <button
            type="button"
            disabled={!inStock || addingToCart}
            onClick={handleAddToCart}
            className="group/cart flex w-full items-center justify-center gap-2 rounded-xl border border-[#75452D] bg-[#75452D] px-3 py-3 text-sm font-bold tracking-wide text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4A3023] hover:bg-[#4A3023] hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-gray-200 disabled:text-gray-500 disabled:shadow-none"
          >
            <FontAwesomeIcon
              icon={faShoppingBag}
              className="transition-transform duration-300 group-hover/cart:scale-110"
            />

            <span>
              {!inStock
                ? "Out of Stock"
                : addingToCart
                  ? "Adding..."
                  : "Add to Cart"}
            </span>

            {inStock && !addingToCart && (
              <span className="ml-1 text-lg transition-transform duration-300 group-hover/cart:translate-x-1">
                →
              </span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "../axios/api.js";
import AOS from "aos";
import "aos/dist/aos.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faCheckCircle,
  faTimesCircle,
  faArrowLeft,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);

useEffect(() => {
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch single product directly by ID
      const response = await axios.get(`/public/products/${id}`);

      const foundProduct = response.data.product;

      if (!foundProduct) {
        setError("Product not found.");
        return;
      }

      setProduct(foundProduct);

      setSelectedImage(
        foundProduct.thumbnail || foundProduct.images?.[0] || "",
      );

      // Fetch related products separately
      try {
        const relatedResponse = await axios.get(
          `/public/products?category=${encodeURIComponent(
            foundProduct.category,
          )}&limit=10`,
        );

        const productList = relatedResponse.data.products || [];

        const related = productList.filter(
          (item) =>
            item._id !== foundProduct._id &&
            item.category?.trim().toLowerCase() ===
              foundProduct.category?.trim().toLowerCase() &&
            item.status === "Active",
        );

        setRelatedProducts(related.slice(0, 4));
      } catch (relatedError) {
        console.log("Related Products Error:", relatedError);
        setRelatedProducts([]);
      }
    } catch (err) {
      console.error("Fetch product error:", err);

      setError(
        err.response?.status === 404
          ? "Product not found."
          : "Unable to load product details. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, [id]);

  // GET USER WISHLIST
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const response = await axios.get("/wishlist");

        const wishlistData = response.data.wishlist;

        const products = Array.isArray(wishlistData)
          ? wishlistData
              .filter((item) => item.product)
              .map((item) => item.product)
          : [];

        setFavorites(products);
      } catch (error) {
        console.log(
          "FETCH WISHLIST ERROR:",
          error.response?.data?.message || error.message,
        );
      }
    };

    fetchWishlist();
  }, []);

  // ADD / REMOVE WISHLIST
  const handleToggleFavorite = async (product) => {
    const productId = product._id || product.id;

    const alreadyFavorite = favorites.some(
      (item) => String(item._id || item.id) === String(productId),
    );

    try {
      if (alreadyFavorite) {
        await axios.delete("/wishlist/remove", {
          data: { productId },
        });

        setFavorites((prev) =>
          prev.filter(
            (item) => String(item._id || item.id) !== String(productId),
          ),
        );
      } else {
        const response = await axios.post("/wishlist/add", {
          productId,
        });

        if (response.data.success) {
          setFavorites((prev) => {
            const exists = prev.some(
              (item) => String(item._id || item.id) === String(productId),
            );

            return exists ? prev : [...prev, product];
          });
        }
      }
    } catch (error) {
      console.log(
        "WISHLIST ERROR:",
        error.response?.data?.message || error.message,
      );
    }
  };

  //add to cart
  const { addToCart } = useCart();
  const [addingToCart, setAddingToCart] = useState(false);
  const handleAddToCart = async () => {
    if (addingToCart) return;

    setAddingToCart(true);

    try {
      await addToCart(product, quantity);
    } finally {
      setAddingToCart(false);
    }
  };
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-gray-200 border-t-[#142F55] rounded-full animate-spin mx-auto"></div>

          <p className="text-gray-500 font-medium mt-5">
            Loading product details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-5 text-center">
        <h2 className="text-2xl font-bold">{error || "Product not found."}</h2>
        <Link data-aos="fade-right"
          to="/Product"
          className="rounded-lg bg-[#654332] px-6 py-3 font-bold text-white"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  const stock = Number(product.stock) || 0;

  const gallery = [product.thumbnail, ...(product.images || [])].filter(
    Boolean,
  );

  const getImageUrl = (image) =>
    image.startsWith("http")
      ? image
      : `${import.meta.env.VITE_API_URL.split("/api")[0]}${image}`;

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FCF6ED] px-3 py-5 sm:px-5 sm:py-8 md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/Product"
          className="mb-5 inline-flex font-bold items-center gap-2 text-sm text-[#654332] transition-all duration-200 hover:-translate-x-1 hover:text-[#A47743] sm:mb-6 sm:text-base"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Back to Products
        </Link>

        {/* Product Details Layout */}
        <div   data-aos="fade-up" className="grid min-w-0 grid-cols-1 gap-6 rounded-2xl  p-3 shadow-xl sm:gap-8 sm:p-5 lg:grid-cols-2 lg:gap-10 lg:p-8">
          {/* Left Side: Product Images */}
          <div  data-aos="fade-right"  className="min-w-0">
            <div className="relative overflow-hidden rounded-xl bg-[#F3E7D6]">
              <button
                type="button"
                onClick={() => handleToggleFavorite(product)}
                aria-label={
                  favorites.some(
                    (item) =>
                      String(item._id || item.id) === String(product._id),
                  )
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition-all duration-200 hover:scale-110"
              >
                <FontAwesomeIcon
                  icon={faHeart}
                  className={`text-xl transition-colors duration-200 ${
                    favorites.some(
                      (item) =>
                        String(item._id || item.id) === String(product._id),
                    )
                      ? "text-red-500"
                      : "text-gray-400"
                  }`}
                />
              </button>
              {selectedImage ? (
                <img
                  src={getImageUrl(selectedImage)}
                  alt={product.productname}
                  className="h-full w-full object-cover aspect-[4/3] sm:aspect-[5/4] md:aspect-[6/5]"
                />
              ) : (
                <p className="p-4 text-gray-500">Image not available</p>
              )}
            </div>

            {/* Thumbnail Images */}
            {gallery.length > 1 && (
              <div  className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:gap-3">
                {gallery.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    className={`aspect-[5/4] min-w-0 overflow-hidden rounded-md border-2 bg-[#F3E7D6] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75452D]/40 ${
                      selectedImage === image
                        ? "border-[#75452D]"
                        : "border-transparent hover:border-[#CDBFA9]"
                    }`}
                  >
                    <img
                      src={getImageUrl(image)}
                      alt={`${product.productname} ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Side: Product Information */}
          <div className="flex min-w-0 flex-col px-1 pb-4 sm:px-2 lg:px-0 lg:pb-0">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A47743]">
              {product.category}
            </p>

            <h1 className="mb-3 break-words text-2xl font-bold leading-tight tracking-tight text-[#2C1E14] sm:text-3xl">
              {product.productname}
            </h1>

            {/* Price */}
            <div className="mb-5">
              <p className="text-2xl font-bold tracking-tight text-[#654332] sm:text-3xl">
                ₹{Number(product.price || 0).toLocaleString("en-IN")}
              </p>
            </div>

            {/* Description */}
            <p className="mb-6 break-words text-sm leading-relaxed text-gray-600 sm:text-base">
              {product.description || "No description available."}
            </p>

            {/* Specifications */}
            <div className="mb-6 border-t border-[#E8DCCB] pt-5">
              <h2 className="mb-3 text-base font-bold text-[#2C1E14]">
                Product Specifications
              </h2>

              <div className="grid grid-cols-1 gap-x-6 gap-y-1 min-[400px]:grid-cols-2">
                {[
                  { label: "Material", value: product.material },
                  { label: "Size", value: product.size },
                  { label: "Weight", value: product.weight },
                  { label: "Height", value: product.height },
                  { label: "SKU", value: product.sku },
                  { label: "GST", value: `${product.gst ?? 0}%` },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="min-w-0 border-b border-[#EDE4D8] py-2.5"
                  >
                    <p className="text-[11px] uppercase tracking-wide text-gray-500">
                      {item.label}
                    </p>
                    <p className="mt-0.5 break-words text-sm font-semibold text-[#3D2B1F]">
                      {item.value || "N/A"}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity + Stock */}
            <div className="mb-6 flex flex-col items-start gap-5 min-[520px]:flex-row min-[520px]:flex-wrap min-[520px]:items-end min-[520px]:justify-between">
              {/* Quantity Left */}
              <div>
                <p className="mb-2.5 text-sm font-bold text-[#2C1E14]">
                  Quantity
                </p>

                <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#DCCFBD] bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    disabled={quantity <= 1 || stock === 0}
                    className="px-4 py-2.5 text-lg font-bold text-[#654332] transition-colors hover:bg-[#FCF6ED] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span className="min-w-[3rem] border-x border-[#DCCFBD] px-3 py-2.5 text-center text-sm font-bold text-[#2C1E14]">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => Math.min(stock, prev + 1))
                    }
                    disabled={stock === 0 || quantity >= stock}
                    className="px-4 py-2.5 text-lg font-bold text-[#654332] transition-colors hover:bg-[#FCF6ED] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Stock Status Right */}
              <p
                className={`inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold sm:text-sm ${
                  stock > 0
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-red-200 bg-red-50 text-red-600"
                }`}
              >
                <FontAwesomeIcon
                  icon={stock > 0 ? faCheckCircle : faTimesCircle}
                  className="shrink-0 text-base"
                />
                <span>
                  {stock > 0 ? `In Stock (${stock} available)` : "Out of Stock"}
                </span>
              </p>
            </div>

            {/* Add to Cart */}
            <button
              type="button"
              disabled={stock === 0 || addingToCart}
              onClick={handleAddToCart}
              className="mt-auto flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#654332] px-4 py-3.5 text-sm font-semibold text-white hover:bg-[#4A2E1A] disabled:opacity-50"
            >
              <FontAwesomeIcon icon={faShoppingCart} />

              {stock === 0
                ? "Out of Stock"
                : addingToCart
                  ? "Adding..."
                  : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section  data-aos="fade-up" className="mt-12 border-t border-[#E8DCCB] pt-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-[#3D2B1F] sm:text-3xl">
                Related Products
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                You may also like these products from the same category.
              </p>
            </div>

            <span className="rounded-full bg-[#F3E7D6] px-4 py-2 text-sm font-semibold text-[#654332]">
              Same Category ({product.category})
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <div
                key={item._id}
                className="overflow-hidden rounded-xl border border-[#E8DCCB] bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Link to={`/Product/${item._id}`}>
                  <div className="aspect-square overflow-hidden rounded-lg bg-[#F3E7D6]">
                    <img
                      src={
                        item.thumbnail
                          ? getImageUrl(item.thumbnail)
                          : "/placeholder.png"
                      }
                      alt={item.productname}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-3 truncate font-bold text-[#3D2B1F]">
                    {item.productname}
                  </h3>
                </Link>

                <p className="mt-2 font-bold text-[#654332]">
                  ₹{Number(item.price || 0).toLocaleString("en-IN")}
                </p>

                <button
                  type="button"
                  disabled={Number(item.stock) <= 0}
                  onClick={() => addToCart(item)}
                  className="mt-3 w-full rounded-lg bg-[#654332] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4A2E1A] disabled:opacity-50"
                >
                  {Number(item.stock) > 0 ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default ProductDetails;

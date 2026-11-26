
import React, { useEffect, useState, useCallback } from "react";
import API from "../axios/api";
import ProductCard from "./ProductCard";

const API_URL = "/wishlist";

function Wishlist() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET WISHLIST
  const getWishlist = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(API_URL);

      const wishlistData = response.data.wishlist;

      // Extract individual products from wishlist documents
      const products = Array.isArray(wishlistData)
        ? wishlistData
            .filter((item) => item.product)
            .map((item) => item.product)
        : [];

      setFavorites(products);

    } catch (error) {
      console.log("GET WISHLIST ERROR:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load wishlist"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // LOAD WISHLIST
  useEffect(() => {
    getWishlist();
  }, [getWishlist]);

  // REMOVE FROM WISHLIST
  const removeWishlist = async (productId) => {
    try {
      await API.delete(`${API_URL}/remove`, {
        data: { productId },
      });

      setFavorites((prev) =>
        prev.filter(
          (item) => String(item._id) !== String(productId)
        )
      );

    } catch (error) {
      console.log(
        "REMOVE WISHLIST ERROR:",
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <section className="min-h-screen bg-[#FBF9F6] px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADER */}
        <h1 className="text-3xl font-bold text-[#3D2B1F]">
          My Wishlist
        </h1>

        <p className="mt-2 text-[#947D68]">
          Your favourite jewellery collection
        </p>

        {/* LOADING */}
       {/* LOADING */}
{loading && (
  <div className="flex min-h-[50vh] items-center justify-center">
    <div className="text-center">
      <div className="w-14 h-14 border-4 border-gray-200 border-t-[#142F55] rounded-full animate-spin mx-auto"></div>

      <p className="text-gray-500 font-medium mt-5">
        Loading wishlist...
      </p>
    </div>
  </div>
)}

        {/* ERROR */}
        {!loading && error && (
          <p className="py-16 text-center text-red-500">
            {error}
          </p>
        )}

        {/* WISHLIST PRODUCTS */}
        {!loading && !error && favorites.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {favorites.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isFavorite={true}
                onToggleFavorite={() =>
                  removeWishlist(product._id)
                }
              />
            ))}

          </div>
        )}

        {/* EMPTY WISHLIST */}
        {!loading && !error && favorites.length === 0 && (
          <p className="py-16 text-center text-lg text-[#806B58]">
            Your wishlist is empty.
          </p>
        )}

        {/* TOTAL PRODUCTS */}
        {!loading && !error && favorites.length > 0 && (
          <p className="mt-8 text-[#75452D]">
            You have {favorites.length} favourite products.
          </p>
        )}

      </div>
    </section>
  );
}

export default Wishlist;

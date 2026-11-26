import React, { useEffect, useState } from "react";
import axios from "../axios/api.js";
import useDebounce from "../hooks/useDebounce";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Pagination from "../components/Pagination";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import {
  faHeart,
  faShoppingBag,
  faSearch,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

function Product() {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [rowPerPage, setRowPerPage] = useState(10);
  const [sortBy, setSortBy] = useState("newest");

  // Total Products
  const [totalProducts, setTotalProducts] = useState(0);

  // hoem ma category click kare tyare
  const [searchParams] = useSearchParams();
  const categoryFromURL = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromURL || "All",
  );
  useEffect(() => {
    setSelectedCategory(categoryFromURL || "All");
    setCurrentPage(1);
  }, [categoryFromURL]);

  const categories = [
    "All",
    "Rings",
    "Necklaces",
    "Earrings",
    "Bracelets",
    "Pendants",
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get("/public/products", {
          params: {
            search: debouncedSearch,
            category: selectedCategory === "All" ? "" : selectedCategory,
            page: currentPage,
            limit: rowPerPage,
            sortBy,
          },
        });

        setProducts(response.data.products || []);
        setTotalPages(response.data.totalPages || 1);
        setTotalProducts(response.data.totalProducts || 0);
      } catch (err) {
        console.error("Fetch products error:", err);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearch, selectedCategory, sortBy, currentPage, rowPerPage]);

  // GET USER WISHLIST
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const response = await axios.get("/wishlist");

        const wishlistData = response.data.wishlist;

        // Extract product objects from separate documents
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

  const handleReset = () => {
    setSearch("");
    setCurrentPage(1);
  };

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

  return (
    <section className="min-h-screen bg-[#FBF9F6]">
      {/* Hero band: heading + centered search */}
      <div className="bg-[#2B1D14] px-4 py-14 text-center sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          {/* Section Heading */}
          <div>
            <p className="mb-3 text-sm font-medium tracking-wide text-[#C9A46A]">
              Elegance in Every Detail
            </p>

            <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#F6EEE3] sm:text-5xl">
              Our Exclusive Collection
            </h2>

            <div className="mx-auto mt-5 h-px w-16 bg-[#C9A46A]" />
          </div>

          {/* Search Bar */}
          <div className="mx-auto mt-10 w-full max-w-xl">
            <div className="group flex items-center gap-3 rounded-full bg-[#FBF9F6] px-5 transition-shadow duration-200 focus-within:ring-4 focus-within:ring-[#C9A46A]/30">
              <div className="flex shrink-0 items-center justify-center text-[#947D68] transition-colors duration-200 group-focus-within:text-[#75452D]">
                <FontAwesomeIcon icon={faSearch} className="text-sm" />
              </div>

              <input
                type="text"
                placeholder="Search rings, necklaces, earrings..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="min-w-0 flex-1 bg-transparent py-4 text-sm text-[#3D2B1F] outline-none placeholder:text-[#A39687] sm:text-base"
              />

              {search.trim() && (
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={loading}
                  aria-label="Clear search"
                  title="Clear search"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#947D68] transition-colors duration-200 hover:bg-[#EFE7DB] hover:text-[#3D2B1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75452D]/40 disabled:opacity-50"
                >
                  <FontAwesomeIcon icon={faXmark} className="text-base" />
                </button>
              )}
            </div>

            <p className="mt-4 text-center text-sm text-[#B9A58F]">
              Find your perfect piece of jewellery
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto  px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
        {/* Category Menu */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex min-w-max items-center justify-center gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75452D]/40 ${
                  selectedCategory === category
                    ? "border-[#2B1D14] bg-[#2B1D14] text-[#F6EEE3]"
                    : "border-[#DCCFBD] bg-transparent text-[#654332] hover:border-[#2B1D14]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Total Products + Sorting */}
        <div className="mb-8 flex flex-col gap-3 border-b border-[#E6DDD0] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex shrink-0 items-center justify-center text-[#75452D]">
              <FontAwesomeIcon icon={faShoppingBag} className="text-base" />
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3">
              <p className="text-sm text-[#947D68]">Our Collection</p>

              <p className="text-base font-semibold text-[#3D2B1F]">
                Total Products:{" "}
                <span className="text-[#A47743]">{totalProducts}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="sortProducts"
              className="whitespace-nowrap text-sm text-[#654332]"
            >
              Sort by:
            </label>

            <select
              id="sortProducts"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="max-w-full cursor-pointer rounded-md border border-[#DCCFBD] bg-transparent px-3.5 py-2 text-sm font-medium text-[#3D2B1F] outline-none transition focus:border-[#75452D] focus:ring-2 focus:ring-[#75452D]/10"
            >
              <option value="newest">Newest First</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-[#A47743] sm:text-sm">
            Elegance in Every Detail
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#3D2B1F] sm:text-4xl lg:text-5xl">
            Our Exclusive Collection
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#A47743]" />
        </div>

        {/* Loading */}
        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-7">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-[#E8E2D9] bg-white p-4"
              >
                {/* Image Skeleton */}
                <div className="aspect-square w-full rounded-xl bg-gray-200" />

                {/* Product Name Skeleton */}
                <div className="mt-5 h-5 w-3/4 rounded bg-gray-200" />

                {/* Description Skeleton */}
                <div className="mt-3 h-3 w-full rounded bg-gray-100" />
                <div className="mt-2 h-3 w-2/3 rounded bg-gray-100" />

                {/* Price Skeleton */}
                <div className="mt-5 h-5 w-1/3 rounded bg-gray-200" />

                {/* Button Skeleton */}
                <div className="mt-5 h-10 w-full rounded-lg bg-gray-200" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="py-16 text-center font-medium text-red-600">{error}</p>
        )}

        {/* Products Grid */}
        {!loading && !error && products.length > 0 && (
          <div className=" grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-7">
            {products.map((product) => {
              const isFavorite = favorites.some(
                (item) =>
                  String(item._id || item.id) ===
                  String(product._id || product.id),
              );

              return (
                <ProductCard
                  key={product._id || product.id}
                  product={product}
                  isFavorite={isFavorite}
                  onToggleFavorite={handleToggleFavorite}
                />
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#DCC4A8] bg-white px-5 py-16 text-center">
            <FontAwesomeIcon
              icon={faSearch}
              className="text-3xl text-[#A47743]"
            />

            <p className="mt-4 text-lg font-bold text-[#3D2B1F]">
              No Products Found
            </p>

            <p className="mt-2 text-sm text-[#806B58]">
              Try another search term or select a different category.
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && !error && products.length > 0 && (
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-8 lg:px-12">
          <Pagination
            totalpages={totalPages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            rowPerPage={rowPerPage}
            setRowPerPage={setRowPerPage}
          />
        </div>
      )}
    </section>
  );
}

export default Product;

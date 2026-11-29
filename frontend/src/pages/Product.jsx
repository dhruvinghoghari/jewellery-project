import React, { useEffect, useState } from "react";
import axios from "../axios/api.js";
import useDebounce from "../hooks/useDebounce";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Pagination from "../components/Pagination";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import {
  faShoppingBag,
  faSearch,
  faXmark,
  faFilter,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";
import AOS from "aos";
import "aos/dist/aos.css";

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
  const [totalProducts, setTotalProducts] = useState(0);

  // URL CATEGORY
  const [searchParams] = useSearchParams();
  const categoryFromURL = searchParams.get("category");

  // FILTER STATES
  const [selectedCategories, setSelectedCategories] = useState(
    categoryFromURL ? [categoryFromURL] : [],
  );
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [priceRange, setPriceRange] = useState("all");
  const [availability, setAvailability] = useState("all");

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const activeFilterCount =
    selectedCategories.length +
    selectedMaterials.length +
    (priceRange !== "all" ? 1 : 0) +
    (availability !== "all" ? 1 : 0);

  useEffect(() => {
    setSelectedCategories(categoryFromURL ? [categoryFromURL] : []);
    setCurrentPage(1);
  }, [categoryFromURL]);

  const categories = [
    "Rings",
    "Necklaces",
    "Earrings",
    "Bracelets",
    "Pendants",
  ];

  const materials = [
    "18K Gold",
    "22K Gold",
    "24K Gold",
    "Silver",
    "Platinum",
    "Rose Gold",
  ];

  const priceRanges = [
    { label: "All Prices", value: "all", min: 0, max: "" },
    { label: "₹0 - ₹5,000", value: "0-5000", min: 0, max: 5000 },
    { label: "₹5,000 - ₹10,000", value: "5000-10000", min: 5000, max: 10000 },
    {
      label: "₹10,000 - ₹15,000",
      value: "10000-15000",
      min: 10000,
      max: 15000,
    },
    {
      label: "₹15,000 - ₹20,000",
      value: "15000-20000",
      min: 15000,
      max: 20000,
    },
    {
      label: "₹20,000 - ₹30,000",
      value: "20000-30000",
      min: 20000,
      max: 30000,
    },
    { label: "₹30,000+", value: "30000+", min: 30000, max: "" },
  ];

  // CATEGORY FILTER
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category],
    );
    setCurrentPage(1);
  };

  // MATERIAL FILTER
  const handleMaterialChange = (material) => {
    setSelectedMaterials((prev) =>
      prev.includes(material)
        ? prev.filter((item) => item !== material)
        : [...prev, material],
    );
    setCurrentPage(1);
  };

  // CLEAR ALL FILTERS
  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedMaterials([]);
    setPriceRange("all");
    setAvailability("all");
    setSearch("");
    setCurrentPage(1);
  };

  // CLEAR SEARCH
  const handleReset = () => {
    setSearch("");
    setCurrentPage(1);
  };

  // FETCH PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const selectedPrice = priceRanges.find(
          (item) => item.value === priceRange,
        );

        const response = await axios.get("/public/products", {
          params: {
            search: debouncedSearch,
            category: selectedCategories.join(","),
            material: selectedMaterials.join(","),
            minPrice: selectedPrice?.min ?? "",
            maxPrice: selectedPrice?.max ?? "",
            availability,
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
  }, [
    debouncedSearch,
    selectedCategories,
    selectedMaterials,
    priceRange,
    availability,
    sortBy,
    currentPage,
    rowPerPage,
  ]);

  // GET USER WISHLIST
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const response = await axios.get("/wishlist");
        const wishlistData = response.data.wishlist;

        const wishlistProducts = Array.isArray(wishlistData)
          ? wishlistData
              .filter((item) => item.product)
              .map((item) => item.product)
          : [];

        setFavorites(wishlistProducts);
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

  return (
    <section className="min-h-screen bg-[#FBF9F6]">
      {/* HERO */}
      <div
        data-aos="fade-down"
        className="bg-[#2B1D14] px-4 py-14 text-center sm:px-8 sm:py-20"
      >
        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="mx-auto max-w-3xl"
        >
          <p className="mb-3 text-sm font-medium tracking-wide text-[#C9A46A]">
            Elegance in Every Detail
          </p>

          <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#F6EEE3] sm:text-5xl">
            Our Exclusive Collection
          </h2>

          <div className="mx-auto mt-5 h-px w-16 bg-[#C9A46A]" />

          {/* SEARCH */}
          <div
            data-aos="zoom-in"
            data-aos-delay="300"
            className="mx-auto mt-10 w-full max-w-xl"
          >
            <div className="group flex items-center gap-3 rounded-full bg-[#FBF9F6] px-5 transition-shadow duration-200 focus-within:ring-4 focus-within:ring-[#C9A46A]/30">
              <FontAwesomeIcon
                icon={faSearch}
                className="text-sm text-[#947D68]"
              />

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
                  aria-label="Clear search"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#947D68] hover:bg-[#EFE7DB]"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              )}
            </div>

            <p className="mt-4 text-sm text-[#B9A58F]">
              Find your perfect piece of jewellery
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
        {/* TOTAL PRODUCTS + SORTING */}
        <div
          data-aos="fade-up"
          className="mb-5 flex flex-col gap-4 border-b border-[#E6DDD0] pb-5 sm:flex-row sm:items-center sm:justify-between"
        >
          {/* TOTAL PRODUCTS */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0E7DC]">
              <FontAwesomeIcon
                icon={faShoppingBag}
                className="text-[#A47743]"
              />
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#947D68]">
                Our Collection
              </p>

              <p className="mt-0.5 text-base font-bold text-[#3D2B1F]">
                Total Products:{" "}
                <span className="text-[#A47743]">{totalProducts}</span>
              </p>
            </div>
          </div>

          {/* SORT BY */}
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <label
              htmlFor="sortProducts"
              className="text-sm font-semibold text-[#654332]"
            >
              Sort By
            </label>

            <select
              id="sortProducts"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="min-w-0 cursor-pointer rounded-lg border border-[#DCCFBD] bg-white px-3.5 py-2.5 text-sm font-medium text-[#3D2B1F] shadow-sm outline-none transition-all duration-200 hover:border-[#A47743] focus:border-[#A47743] focus:ring-2 focus:ring-[#A47743]/20"
            >
              <option value="newest">Newest First</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* MOBILE FILTER BUTTON */}
        <div className="mb-7 lg:hidden">
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            className="group flex w-full items-center justify-between rounded-xl border border-[#DCCFBD] bg-white px-4 py-3 shadow-sm transition-all duration-300 hover:border-[#A47743] hover:shadow-md active:scale-[0.99]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5EEE5] text-[#A47743] transition-all duration-300 group-hover:bg-[#2B1D14] group-hover:text-[#D6B477]">
                <FontAwesomeIcon
                  icon={faSliders}
                  className="transition-transform duration-300 group-hover:rotate-90"
                />
              </span>

              <div className="text-left">
                <p className="text-sm font-bold tracking-wide text-[#3D2B1F]">
                  Filters
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* MAIN CONTENT: FILTER SIDEBAR + PRODUCTS */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* FILTER SIDEBAR */}
          <aside
            className={`
    fixed left-0 top-0 z-[70] h-screen w-[85%] max-w-[320px]
    overflow-y-auto rounded-r-2xl bg-white p-5 shadow-2xl
    transition-transform duration-300 ease-in-out
    ${isFilterOpen ? "translate-x-0" : "-translate-x-full"}
    lg:sticky lg:top-5 lg:z-0 lg:block lg:h-fit
    lg:w-auto lg:max-w-none lg:translate-x-0
    lg:rounded-2xl lg:border lg:border-[#E6DDD0]
    lg:shadow-sm
  `}
          >
            {/* FILTER HEADER */}
            <div className="mb-5 flex items-center justify-between border-b border-[#E6DDD0] pb-4">
              <h3 className="flex items-center gap-2 text-xl font-bold text-[#3D2B1F]">
                <FontAwesomeIcon icon={faFilter} className="text-[#A47743]" />
                Filters
              </h3>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-sm font-semibold text-[#A47743] hover:text-[#75452D]"
                >
                  Clear All
                </button>

                {/* MOBILE CLOSE BUTTON */}
                <button
                  type="button"
                  onClick={() => setIsFilterOpen(false)}
                  aria-label="Close filters"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5EEE5] text-[#3D2B1F] hover:bg-[#E8DDD0] lg:hidden"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            </div>

            {/* CATEGORY */}
            <div className="border-b border-[#E6DDD0] py-5">
              <h4 className="mb-4 font-semibold text-[#3D2B1F]">Category</h4>

              <div className="space-y-3">
                {categories.map((category) => (
                  <label
                    key={category}
                    className="flex cursor-pointer items-center gap-3 text-sm text-[#654332]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                      className="h-4 w-4 accent-[#A47743]"
                    />
                    {category}
                  </label>
                ))}
              </div>
            </div>

            {/* MATERIAL */}
            <div className="border-b border-[#E6DDD0] py-5">
              <h4 className="mb-4 font-semibold text-[#3D2B1F]">Material</h4>

              <div className="space-y-3">
                {materials.map((material) => (
                  <label
                    key={material}
                    className="flex cursor-pointer items-center gap-3 text-sm text-[#654332]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedMaterials.includes(material)}
                      onChange={() => handleMaterialChange(material)}
                      className="h-4 w-4 accent-[#A47743]"
                    />
                    {material}
                  </label>
                ))}
              </div>
            </div>

            {/* PRICE RANGE */}
            <div className="border-b border-[#E6DDD0] py-5">
              <h4 className="mb-4 font-semibold text-[#3D2B1F]">Price Range</h4>

              <select
                value={priceRange}
                onChange={(e) => {
                  setPriceRange(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-[#DCCFBD] bg-white px-3 py-2.5 text-sm text-[#654332] outline-none focus:border-[#A47743]"
              >
                {priceRanges.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* AVAILABILITY */}
            <div className="py-5">
              <h4 className="mb-4 font-semibold text-[#3D2B1F]">
                Availability
              </h4>

              <div className="space-y-3">
                {[
                  { label: "All Products", value: "all" },
                  { label: "In Stock", value: "inStock" },
                  { label: "Out of Stock", value: "outOfStock" },
                ].map((item) => (
                  <label
                    key={item.value}
                    className="flex cursor-pointer items-center gap-3 text-sm text-[#654332]"
                  >
                    <input
                      type="radio"
                      name="availability"
                      checked={availability === item.value}
                      onChange={() => {
                        setAvailability(item.value);
                        setCurrentPage(1);
                      }}
                      className="h-4 w-4 accent-[#A47743]"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* PRODUCTS CONTENT */}
          <div className="min-w-0">
            {/* SECTION HEADING */}
            <div data-aos="fade-up" className="mb-10 text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-[#A47743] sm:text-sm">
                Elegance in Every Detail
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-[#3D2B1F] sm:text-4xl">
                Our Exclusive Collection
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#A47743]" />
            </div>

            {/* LOADING SKELETON */}
            {loading && (
              <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div
                    key={item}
                    className="animate-pulse overflow-hidden rounded-2xl border border-[#E8E2D9] bg-white p-4"
                  >
                    <div className="aspect-square w-full rounded-xl bg-gray-200" />
                    <div className="mt-5 h-5 w-3/4 rounded bg-gray-200" />
                    <div className="mt-3 h-3 w-full rounded bg-gray-100" />
                    <div className="mt-2 h-3 w-2/3 rounded bg-gray-100" />
                    <div className="mt-5 h-5 w-1/3 rounded bg-gray-200" />
                    <div className="mt-5 h-10 w-full rounded-lg bg-gray-200" />
                  </div>
                ))}
              </div>
            )}

            {/* ERROR */}
            {!loading && error && (
              <p className="py-16 text-center font-medium text-red-600">
                {error}
              </p>
            )}

            {/* PRODUCTS GRID */}
            {!loading && !error && products.length > 0 && (
              <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => {
                  const isFavorite = favorites.some(
                    (item) =>
                      String(item._id || item.id) ===
                      String(product._id || product.id),
                  );

                  return (
                    <ProductCard
                      key={product._id || product.id}
                      data-aos="zoom-in"
                      product={product}
                      isFavorite={isFavorite}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  );
                })}
              </div>
            )}

            {/* EMPTY STATE */}
            {!loading && !error && products.length === 0 && (
              <div
                data-aos="fade-up"
                className="rounded-2xl border border-dashed border-[#DCC4A8] bg-white px-5 py-16 text-center"
              >
                <FontAwesomeIcon
                  icon={faSearch}
                  className="text-3xl text-[#A47743]"
                />

                <p className="mt-4 text-lg font-bold text-[#3D2B1F]">
                  No Products Found
                </p>

                <p className="mt-2 text-sm text-[#806B58]">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-5 rounded-lg bg-[#2B1D14] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#503626]"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PAGINATION */}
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

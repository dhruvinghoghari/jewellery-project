
import React, { useEffect, useState } from "react";
import axios from "../axios/api.js";
import AOS from "aos";
import "aos/dist/aos.css";

import image2 from "../assets/image2.png";
import images from "../assets/images.jpg";
import Ring1 from "../assets/Ring1.jpg";
import Earrings from "../assets/Earrings.jpg";
import Bracelets from "../assets/Bracelets.jpg";
import Pendant from "../assets/Pendant.jpg";
import RingsVideo from "../assets/generated_video.mp4";

import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAward,
  faShieldHalved,
  faRotateLeft,
  faTruckFast,
  faGem,
  faStar,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Refresh AOS when products are loaded dynamically
  useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading, products]);

  // Fetch Best Seller Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get("/public/products", {
          params: {
            limit: 6,
          },
        });

        const productList = response.data.products || [];

        setProducts(productList.slice(0, 6));
      } catch (err) {
        console.error("Fetch products error:", err);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="overflow-hidden bg-[#FCF6ED] text-[#3D2B1F]">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[500px] items-center overflow-hidden bg-cover bg-center py-16 sm:px-8 lg:min-h-[600px] lg:py-36"
        style={{
          backgroundImage: `linear-gradient(
            to right,
            rgba(35, 24, 17, 0.82),
            rgba(35, 24, 17, 0.48),
            rgba(35, 24, 17, 0.15)
          ), url(${image2})`,
        }}
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="max-w-2xl text-center md:text-left">

            <p
              className="font-bold uppercase tracking-[0.25em] text-[#E5C18A]"
              data-aos="fade-down"
            >
              Elegance in Every Detail
            </p>

            <h1
              className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              Timeless Jewellery,
              <span className="block text-[#E5C18A]">
                Beautifully Yours.
              </span>
            </h1>

            <p
              className="mx-auto mt-5 max-w-lg leading-7 text-white/90 md:mx-0"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              Discover beautiful jewellery designed for your style and your
              most precious moments.
            </p>

            <div
              className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start"
              data-aos="fade-up"
              data-aos-delay="450"
            >
              <Link
                to="/product"
                className="rounded-lg bg-[#A88241] px-7 py-3 font-bold text-white transition hover:bg-[#87652F]"
              >
                Shop Collection
              </Link>

              <Link
                to="/product"
                className="rounded-lg border-2 border-white px-7 py-3 font-bold text-white transition hover:bg-white hover:text-[#654332]"
              >
                Explore More
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="bg-[#FCF6ED] px-4 py-12 sm:px-6 sm:py-14 md:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8A6248]">
              Discover Your Style
            </p>

            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-[#654332] sm:text-4xl"
              data-aos="fade-up"
            >
              Shop by Category
            </h2>

            <p className="mt-3 text-sm text-[#8C7A6B]">
              Explore our carefully curated collections
            </p>
          </div>

          <div className="mb-8 flex items-center justify-center gap-2">
            <span className="h-1 w-10 rounded-sm bg-[#DCC9AF]" />
            <span className="text-3xl text-[#B58A50]">✧</span>
            <span className="h-1 w-10 rounded-sm bg-[#DCC9AF]" />
          </div>

          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">

            {/* Rings */}
            <Link
              to="/product?category=Rings"
              data-aos="zoom-in"
              data-aos-delay="0"
              className="group rounded-xl border border-[#E9DCCB] bg-white p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9AD88] hover:shadow-lg sm:p-4"
            >
              <div className="relative aspect-square overflow-hidden rounded-full bg-[#F7EFE3] p-2">
                <img
                  src={Ring1}
                  alt="Rings"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <span className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#FCF6ED] text-[10px] text-[#8A6248]">
                  1
                </span>
              </div>

              <h3 className="mt-3 flex min-h-10 items-center justify-center font-serif text-sm font-medium text-[#3D2B1F] transition-colors group-hover:text-[#654332] sm:text-base">
                Rings
              </h3>

              <p className="mt-1 text-[9px] uppercase tracking-widest text-[#A39384]">
                Explore →
              </p>
            </Link>

            {/* Necklaces */}
            <Link
              to="/product?category=Necklaces"
              data-aos="zoom-in"
              data-aos-delay="100"
              className="group rounded-xl border border-[#E9DCCB] bg-white p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9AD88] hover:shadow-lg sm:p-4"
            >
              <div className="relative aspect-square overflow-hidden rounded-full bg-[#F7EFE3] p-2">
                <img
                  src={images}
                  alt="Necklaces"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <span className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#FCF6ED] text-[10px] text-[#8A6248]">
                  2
                </span>
              </div>

              <h3 className="mt-3 flex min-h-10 items-center justify-center font-serif text-sm font-medium text-[#3D2B1F] transition-colors group-hover:text-[#654332] sm:text-base">
                Necklaces
              </h3>

              <p className="mt-1 text-[9px] uppercase tracking-widest text-[#A39384]">
                Explore →
              </p>
            </Link>

            {/* Earrings */}
            <Link
              to="/product?category=Earrings"
              data-aos="zoom-in"
              data-aos-delay="200"
              className="group rounded-xl border border-[#E9DCCB] bg-white p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9AD88] hover:shadow-lg sm:p-4"
            >
              <div className="relative aspect-square overflow-hidden rounded-full bg-[#F7EFE3] p-2">
                <img
                  src={Earrings}
                  alt="Earrings"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <span className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#FCF6ED] text-[10px] text-[#8A6248]">
                  3
                </span>
              </div>

              <h3 className="mt-3 flex min-h-10 items-center justify-center font-serif text-sm font-medium text-[#3D2B1F] transition-colors group-hover:text-[#654332] sm:text-base">
                Earrings
              </h3>

              <p className="mt-1 text-[9px] uppercase tracking-widest text-[#A39384]">
                Explore →
              </p>
            </Link>

            {/* Bracelets */}
            <Link
              to="/product?category=Bracelets"
              data-aos="zoom-in"
              data-aos-delay="300"
              className="group rounded-xl border border-[#E9DCCB] bg-white p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9AD88] hover:shadow-lg sm:p-4"
            >
              <div className="relative aspect-square overflow-hidden rounded-full bg-[#F7EFE3] p-2">
                <img
                  src={Bracelets}
                  alt="Bracelets"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <span className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#FCF6ED] text-[10px] text-[#8A6248]">
                  4
                </span>
              </div>

              <h3 className="mt-3 flex min-h-10 items-center justify-center font-serif text-sm font-medium text-[#3D2B1F] transition-colors group-hover:text-[#654332] sm:text-base">
                Bracelets
              </h3>

              <p className="mt-1 text-[9px] uppercase tracking-widest text-[#A39384]">
                Explore →
              </p>
            </Link>

            {/* Pendants */}
            <Link
              to="/product?category=Pendants"
              data-aos="zoom-in"
              data-aos-delay="400"
              className="group rounded-xl border border-[#E9DCCB] bg-white p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9AD88] hover:shadow-lg sm:p-4"
            >
              <div className="relative aspect-square overflow-hidden rounded-full bg-[#F7EFE3] p-2">
                <img
                  src={Pendant}
                  alt="Pendants"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <span className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#FCF6ED] text-[10px] text-[#8A6248]">
                  5
                </span>
              </div>

              <h3 className="mt-3 flex min-h-10 items-center justify-center font-serif text-sm font-medium text-[#3D2B1F] transition-colors group-hover:text-[#654332] sm:text-base">
                Pendants
              </h3>

              <p className="mt-1 text-[9px] uppercase tracking-widest text-[#A39384]">
                Explore →
              </p>
            </Link>

          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="bg-[#F8F0E5] px-4 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-[#B58A50]">
              Customer Favourites
            </p>

            <h2
              className="mt-2 text-3xl font-bold sm:text-4xl"
              data-aos="fade-up"
            >
              Our Best Sellers
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-[#806B58]">
              Discover our beautiful jewellery collection, made for your most
              precious moments.
            </p>

            <div className="mb-8 flex items-center justify-center gap-2">
              <span className="h-1 w-10 rounded-sm bg-[#DCC9AF]" />
              <span className="text-3xl text-[#B58A50]">✧</span>
              <span className="h-1 w-10 rounded-sm bg-[#DCC9AF]" />
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex items-center justify-center py-10">
              <div className="text-center">
                <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-gray-200 border-t-[#142F55]"></div>

                <p className="mt-5 font-medium text-gray-500">
                  Loading products...
                </p>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <p className="py-10 text-center text-red-600">
              {error}
            </p>
          )}

          {/* 6 Products - 3 Products Per Row on Desktop */}
          {!loading && !error && products.length > 0 && (
            <div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
              data-aos="fade-up"
            >
              {products.map((product, index) => (
                <div
                  key={product._id || product.id}
                  data-aos="fade-up"
                  data-aos-delay={(index % 3) * 100}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          {/* No Products */}
          {!loading && !error && products.length === 0 && (
            <p className="py-10 text-center text-gray-500">
              No products available.
            </p>
          )}

        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/product"
            className="group flex items-center gap-2 rounded-lg bg-[#75452D] px-6 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#4d362b] hover:shadow-lg"
          >
            View All Products

            <FontAwesomeIcon
              icon={faArrowRight}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      {/* LUXURY SALE BANNER */}
      <section className="px-4 py-12 sm:px-8 lg:px-16 lg:py-8">
        <div
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#3D2B1F] via-[#654332] to-[#8A6248]"
          data-aos="fade-up"
        >
          <div className="grid items-center gap-8 px-6 py-12 sm:px-10 md:grid-cols-2 md:px-16 md:py-16">

            <div className="z-10 text-center md:text-left">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#DCC39B] sm:text-sm">
                Exclusive Jewellery Collection
              </p>

              <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
                Elegance That
                <br />
                Lasts Forever
              </h2>

              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#F7EFE3] sm:text-base md:mx-0">
                Discover timeless designs crafted to make every moment special.
                Find the perfect jewellery for your unique style.
              </p>

              <Link
                to="/product"
                className="mt-8 inline-block rounded-full border border-[#DCC39B] bg-[#DCC39B] px-8 py-3 text-sm font-semibold tracking-wide text-[#3D2B1F] transition duration-300 hover:bg-transparent hover:text-white"
              >
                EXPLORE COLLECTION
              </Link>
            </div>

            <div
              className="relative mx-auto w-full max-w-md"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <div className="absolute -inset-3 rounded-full border border-[#DCC39B]/40" />

              <video
                src={RingsVideo}
                autoPlay
                muted
                loop
                playsInline
                className="relative h-72 w-full rounded-2xl object-cover shadow-2xl sm:h-96"
              />

              <div className="absolute bottom-4 right-4 rounded-xl bg-white/90 px-5 py-3 text-center backdrop-blur-sm">
                <p className="text-xs uppercase tracking-widest text-[#8A6248]">
                  Made with Love
                </p>

                <p className="font-serif text-xl text-[#3D2B1F]">
                  Timeless Beauty
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#FCF6ED] px-5 py-3 sm:px-8 sm:py-4 lg:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="text-center lg:mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8A6248]">
              The Jewelora Promise
            </p>

            <h2
              className="mt-2 text-3xl font-bold text-[#3D2B1F] sm:text-4xl"
              data-aos="fade-up"
            >
              Why Choose Us?
            </h2>

            <p className="mt-2 text-sm text-[#8C7A6B]">
              Your trust is our priority.
            </p>

            <div className="mb-8 flex items-center justify-center gap-2">
              <span className="h-1 w-10 rounded-sm bg-[#DCC9AF]" />
              <span className="text-3xl text-[#B58A50]">✧</span>
              <span className="h-1 w-10 rounded-sm bg-[#DCC9AF]" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 py-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {[
              {
                icon: faAward,
                title: "Certified Jewellery",
                subtitle: "100% Authentic",
              },
              {
                icon: faShieldHalved,
                title: "Secure Payment",
                subtitle: "100% Encrypted",
              },
              {
                icon: faRotateLeft,
                title: "Easy Returns",
                subtitle: "Hassle Free",
              },
              {
                icon: faTruckFast,
                title: "Fast Delivery",
                subtitle: "On Time Delivery",
              },
              {
                icon: faGem,
                title: "Premium Quality",
                subtitle: "Long Lasting Shine",
              },
            ].map((feature, index) => (
              <div
                key={feature.title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-transparent bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#B58A50] transition-[width] duration-500 ease-in-out group-hover:w-full" />

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#F7EFE3] text-[#654332]">
                  <FontAwesomeIcon
                    icon={feature.icon}
                    className="text-lg"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#3D2B1F]">
                    {feature.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#8C7A6B]">
                    {feature.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="bg-[#FCF6ED] px-5 py-12 sm:px-8 lg:px-16 lg:py-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8A6248]">
              Customer Love
            </p>

            <h2
              className="mt-2 text-3xl font-bold text-[#3D2B1F] sm:text-4xl"
              data-aos="fade-up"
            >
              What Our Customers Say
            </h2>

            <div className="mb-8 flex items-center justify-center gap-2">
              <span className="h-1 w-10 rounded-sm bg-[#DCC9AF]" />
              <span className="text-3xl text-[#B58A50]">✧</span>
              <span className="h-1 w-10 rounded-sm bg-[#DCC9AF]" />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                name: "Priya S.",
                initial: "P",
                color: "bg-[#F0E3D2]",
                text: "Absolutely beautiful design! The premium finishing made my special occasion memorable.",
              },
              {
                name: "Ananya R.",
                initial: "A",
                color: "bg-[#E9DCCB]",
                text: "Elegant jewellery with amazing detailing. Even more beautiful in person!",
              },
              {
                name: "Neha P.",
                initial: "N",
                color: "bg-[#E5E8DD]",
                text: "Timeless designs that look beautiful with both traditional and modern outfits.",
              },
            ].map((review, index) => (
              <article
                key={review.name}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative overflow-hidden rounded-xl border border-transparent bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#B58A50] transition-[width] duration-500 ease-in-out group-hover:w-full" />

                <div className="mb-3 flex items-center justify-between">
                  <div className="flex gap-1 text-sm text-[#B58A50]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FontAwesomeIcon key={star} icon={faStar} />
                    ))}
                  </div>

                  <span className="font-serif text-3xl text-[#E9DCCB]">
                    “
                  </span>
                </div>

                <p className="text-sm leading-7 text-gray-600">
                  {review.text}
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-[#E9DCCB] pt-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${review.color} font-serif text-[#654332]`}
                  >
                    {review.initial}
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#3D2B1F]">
                      {review.name}
                    </h3>

                    <p className="text-xs text-gray-400">
                      Happy Customer
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;

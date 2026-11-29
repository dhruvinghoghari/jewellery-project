import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  faGem,
  faAward,
  faShieldHalved,
  faHeart,
  faHandSparkles,
  faTruckFast,
  faRotateLeft,
  faStar,
  faArrowRight,
  faUsers,
  faCertificate,
} from "@fortawesome/free-solid-svg-icons";

export default function About() {
  return (
    <main className="overflow-hidden bg-[#FCF6ED] text-[#3D2B1F] font-sans">
      {/* 1. LUXURY HERO SECTION */}
      <section
        data-aos="fade-down"
        className="relative bg-gradient-to-r from-[#1A110B] via-[#2D1F17] to-[#1A110B] text-white py-24 px-6 sm:px-10 lg:py-32 overflow-hidden border-b border-[#D9B77E]/30"
      >
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center bg-fixed scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=85')`,
          }}
        ></div>

        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#D9B77E]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#B58A50]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <span
            data-aos="fade-down"
            className="text-xs uppercase tracking-[0.35em] text-[#D9B77E] font-semibold bg-[#D9B77E]/15 px-5 py-2 rounded-full border border-[#D9B77E]/40 inline-block shadow-sm"
          >
            Welcome to Jewelora
          </span>

          <h1
            data-aos="fade-up"
            data-aos-delay="150"
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-wide"
          >
            Crafting Memories, <br />
            <span className="italic font-light text-[#E4C69C] drop-shadow-sm">
              Defining Timeless Elegance
            </span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="max-w-2xl mx-auto text-sm sm:text-base text-white/85 leading-relaxed font-light"
          >
            Discover the beauty of pure craftsmanship with Jewelora. We believe
            every piece of jewellery holds a feeling, celebrates a moment, and
            becomes a cherished part of your story.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="pt-4 flex flex-wrap justify-center gap-4"
          >
            <a
              href="/product"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#B58A50] to-[#9A7046] hover:from-[#9A7046] hover:to-[#654332] text-white text-sm font-semibold py-3.5 px-9 rounded-full shadow-xl transition-all duration-300 hover:scale-105"
            >
              Explore Collection <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="550"
            className="pt-6 flex flex-wrap justify-center gap-8 text-xs text-[#E4C69C]"
          >
            <span className="flex items-center gap-2 font-medium">
              <FontAwesomeIcon icon={faStar} className="text-[#D9B77E]" />{" "}
              Timeless Designs
            </span>
            <span className="flex items-center gap-2 font-medium">
              <FontAwesomeIcon icon={faGem} className="text-[#D9B77E]" /> 100%
              Certified Purity
            </span>
          </div>
        </div>
      </section>

      {/* 2. STATS / COUNTER CARDS SECTION */}
      <section className="border-b border-[#E9DCCB] bg-[#F7EFE3] px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:grid-cols-4">
          {/* Stat 1 */}
          <div
            data-aos="zoom-in"
            data-aos-delay="0"
            className="flex flex-col items-center rounded-2xl border border-[#E9DCCB] bg-white p-6 text-center shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7EFE3] text-[#A77843]">
              <FontAwesomeIcon icon={faUsers} className="text-xl" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-bold text-[#3D2B1F] sm:text-3xl">
              10K+
            </h3>
            <p className="mt-1 text-xs font-medium text-[#806D5D] sm:text-sm">
              Happy Customers
            </p>
          </div>

          {/* Stat 2 */}
          <div
            data-aos="zoom-in"
            data-aos-delay="100"
            className="flex flex-col items-center rounded-2xl border border-[#E9DCCB] bg-white p-6 text-center shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7EFE3] text-[#A77843]">
              <FontAwesomeIcon icon={faCertificate} className="text-xl" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-bold text-[#3D2B1F] sm:text-3xl">
              100%
            </h3>
            <p className="mt-1 text-xs font-medium text-[#806D5D] sm:text-sm">
              BIS Hallmarked
            </p>
          </div>

          {/* Stat 3 */}
          <div
            data-aos="zoom-in"
            data-aos-delay="200"
            className="flex flex-col items-center rounded-2xl border border-[#E9DCCB] bg-white p-6 text-center shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7EFE3] text-[#A77843]">
              <FontAwesomeIcon icon={faAward} className="text-xl" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-bold text-[#3D2B1F] sm:text-3xl">
              15+
            </h3>
            <p className="mt-1 text-xs font-medium text-[#806D5D] sm:text-sm">
              Years of Trust
            </p>
          </div>

          {/* Stat 4 */}
          <div
            data-aos="zoom-in"
            data-aos-delay="300"
            className="flex flex-col items-center rounded-2xl border border-[#E9DCCB] bg-white p-6 text-center shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7EFE3] text-[#A77843]">
              <FontAwesomeIcon icon={faGem} className="text-xl" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-bold text-[#3D2B1F] sm:text-3xl">
              500+
            </h3>
            <p className="mt-1 text-xs font-medium text-[#806D5D] sm:text-sm">
              Unique Designs
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR STORY */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-aos="zoom-in" className="relative mx-auto w-full max-w-xl">
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85"
              alt="Close-up of beautifully crafted jewellery"
              className="h-[300px] w-full rounded-2xl object-cover sm:h-[420px]"
            />
            <div className="absolute -bottom-4 -right-3 rounded-xl bg-[#F7EFE3] px-5 py-4 shadow-md sm:-right-5 sm:px-7">
              <FontAwesomeIcon
                icon={faGem}
                className="text-2xl text-[#A77843]"
              />
              <p className="mt-2 font-serif text-lg font-semibold">
                Beauty with Meaning
              </p>
            </div>
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="200"
            className="pt-3 lg:pt-0"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7046]">
              A Little About Us
            </p>

            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
              Our Story, Our Passion
            </h2>

            <div className="mt-5 h-1 w-16 rounded-full bg-[#B58A50]" />

            <p className="mt-6 text-sm leading-7 text-[#806D5D] sm:text-base">
              At Jewelora, jewellery is more than an accessory. It is a
              reflection of personality, a symbol of affection, and a keepsake
              for life's most beautiful moments.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#806D5D] sm:text-base">
              Our vision is to make discovering beautiful jewellery enjoyable
              and inspiring. We bring together elegant styles, thoughtful
              details, and a shopping experience designed around you.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#806D5D] sm:text-base">
              Whether you are celebrating something special or simply treating
              yourself, Jewelora is here to help you find a piece that feels
              uniquely yours.
            </p>

            <p className="mt-6 font-serif text-xl italic text-[#A77843]">
              Wear what makes you feel beautiful.
            </p>
          </div>
        </div>
      </section>

      {/* 4. OUR VALUES */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div data-aos="fade-up" className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7046]">
              What Matters to Us
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              The Values Behind Jewelora
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#806D5D] sm:text-base">
              Every detail reflects what we believe in: quality, care, trust,
              and the beauty of being yourself.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {/* Value 1 */}
            <div
              data-aos="fade-up"
              data-aos-delay="0"
              className="group relative overflow-hidden rounded-2xl border border-[#E9DCCB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#B58A50] transition-[width] duration-500 ease-in-out group-hover:w-full" />
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#F7EFE3] text-[#8A6248] transition-colors duration-300 group-hover:bg-[#654332] group-hover:text-white">
                <FontAwesomeIcon icon={faGem} className="text-xl" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold">
                Exceptional Quality
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#806D5D]">
                Every piece is thoughtfully selected to bring elegance, beauty,
                and lasting value to your collection.
              </p>
            </div>

            {/* Value 2 */}
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="group relative overflow-hidden rounded-2xl border border-[#E9DCCB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#B58A50] transition-[width] duration-500 ease-in-out group-hover:w-full" />
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#F7EFE3] text-[#8A6248] transition-colors duration-300 group-hover:bg-[#654332] group-hover:text-white">
                <FontAwesomeIcon icon={faShieldHalved} className="text-xl" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold">
                Trust & Transparency
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#806D5D]">
                We believe in honest service, transparent shopping, and making
                every purchase feel confident.
              </p>
            </div>

            {/* Value 3 */}
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="group relative overflow-hidden rounded-2xl border border-[#E9DCCB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#B58A50] transition-[width] duration-500 ease-in-out group-hover:w-full" />
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#F7EFE3] text-[#8A6248] transition-colors duration-300 group-hover:bg-[#654332] group-hover:text-white">
                <FontAwesomeIcon icon={faHeart} className="text-xl" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold">
                Made with Love
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#806D5D]">
                Jewellery should feel personal. We celebrate the moments,
                memories, and emotions behind every piece.
              </p>
            </div>

            {/* Value 4 */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="group relative overflow-hidden rounded-2xl border border-[#E9DCCB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#B58A50] transition-[width] duration-500 ease-in-out group-hover:w-full" />
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E9DCCB] bg-[#F7EFE3] text-[#8A6248] transition-colors duration-300 group-hover:bg-[#654332] group-hover:text-white">
                <FontAwesomeIcon icon={faHandSparkles} className="text-xl" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold">
                Timeless Elegance
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#806D5D]">
                From everyday favourites to special occasions, discover designs
                that complement your unique style.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BRAND PROMISE */}
      <section className="bg-[#654332] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div
          className="mx-auto max-w-7xl"
        >
          <div  data-aos="fade-up"
          data-aos-delay="0" className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E4C69C]">
              The Jewelora Promise
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              Your Happiness, Our Priority
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
              From the moment you browse to the moment your jewellery arrives,
              we want your experience to feel special.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {/* Promise 1 */}
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="group relative overflow-hidden rounded-xl border border-white/15 bg-white/[0.06] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#D9B77E] transition-[width] duration-500 ease-in-out group-hover:w-full" />
              <FontAwesomeIcon
                icon={faAward}
                className="text-2xl text-[#E4C69C]"
              />
              <h3 className="mt-4 font-serif text-lg font-semibold">
                Quality You Can Trust
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Carefully selected jewellery with attention to detail.
              </p>
            </div>

            {/* Promise 2 */}
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="group relative overflow-hidden rounded-xl border border-white/15 bg-white/[0.06] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#D9B77E] transition-[width] duration-500 ease-in-out group-hover:w-full" />
              <FontAwesomeIcon
                icon={faShieldHalved}
                className="text-2xl text-[#E4C69C]"
              />
              <h3 className="mt-4 font-serif text-lg font-semibold">
                Secure Shopping
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                A smooth and secure shopping experience.
              </p>
            </div>

            {/* Promise 3 */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="group relative overflow-hidden rounded-xl border border-white/15 bg-white/[0.06] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#D9B77E] transition-[width] duration-500 ease-in-out group-hover:w-full" />
              <FontAwesomeIcon
                icon={faTruckFast}
                className="text-2xl text-[#E4C69C]"
              />
              <h3 className="mt-4 font-serif text-lg font-semibold">
                Reliable Delivery
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Convenient delivery right to your doorstep.
              </p>
            </div>

            {/* Promise 4 */}
            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="group relative overflow-hidden rounded-xl border border-white/15 bg-white/[0.06] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              <span className="pointer-events-none absolute left-0 top-0 h-1.5 w-0 bg-[#D9B77E] transition-[width] duration-500 ease-in-out group-hover:w-full" />
              <FontAwesomeIcon
                icon={faRotateLeft}
                className="text-2xl text-[#E4C69C]"
              />
              <h3 className="mt-4 font-serif text-lg font-semibold">
                Customer First
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Helpful support throughout your shopping journey.
              </p>
            </div>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="mt-12 text-center"
          >
            <a
              href="/product"
              className="inline-flex items-center gap-3 rounded-full bg-[#F7EFE3] px-7 py-3.5 text-sm font-semibold text-[#654332] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
            >
              Find Your Favourite
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

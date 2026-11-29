import React, { useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faPaperPlane,
  faGem,
  faUser,
  faEnvelope,
  faTag,
  faMessage,
  faChevronDown,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import axios from "../axios/api";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Product Enquiry",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({
      type: "",
      message: "",
    });

    try {
      const response = await axios.post("/contact", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: form.subject,
        message: form.message.trim(),
      });

      setStatus({
        type: "success",
        message:
          response.data.message || "Your message has been sent successfully!",
      });

      setForm({
        name: "",
        email: "",
        subject: "Product Enquiry",
        message: "",
      });
    } catch (error) {
      console.error(
        "Contact form error:",
        error.response?.data || error.message,
      );

      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="overflow-hidden bg-[#FCF6ED] text-[#3D2B1F] font-sans">
      {/* CONTACT SECTION */}

      <section
        id="contact-form"
        className="px-5 py-12 sm:px-8 sm:pb-20 sm:pt-12 lg:px-12 lg:pb-24"
      >
        <div className="mx-auto grid max-w-7xl items-stretch gap-0 overflow-hidden rounded-3xl border border-[#E9DCCB] shadow-[0_15px_45px_rgba(61,43,31,0.12)] lg:grid-cols-2">
          {/* LEFT SIDE: JEWELLERY IMAGE */}

          <div   data-aos="fade-right" className="group relative min-h-[380px] overflow-hidden sm:min-h-[480px] lg:min-h-[650px]">
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=90"
              alt="Luxury gold jewellery collection"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#24170F]/90 via-[#3D2B1F]/15 to-black/10" />

            <div className="absolute left-5 top-5 sm:left-8 sm:top-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md">
                <FontAwesomeIcon icon={faGem} className="text-[#E4C69C]" />
                Jewelora Collection
              </span>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9 lg:p-10">
              <div className="mb-4 h-px w-16 bg-[#D9B77E]" />

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E4C69C]">
                Elegance in Every Detail
              </p>

              <h2 className="mt-4 max-w-md font-serif text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-5xl">
                Jewellery That Speaks Without Words.
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/80 sm:text-base">
                Discover timeless beauty, delicate details and pieces designed
                to make your special moments unforgettable.
              </p>

              <div className="mt-7 inline-flex items-center gap-3 text-sm font-medium text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4C69C]/70 text-[#E4C69C]">
                  <FontAwesomeIcon icon={faArrowRight} />
                </span>
                Made to be treasured
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: CONTACT FORM */}

          <div data-aos="fade-left" className="flex flex-col justify-center border-0 bg-white p-5 shadow-none sm:p-8 lg:p-10">
            <div>
              <p data-aos="fade-up" className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7046]">
                Contact Jewelora
              </p>

              <h2 data-aos="fade-up"
data-aos-delay="100" className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                How Can We Help?
              </h2>

              <p  data-aos="fade-up"
data-aos-delay="200" className="mt-3 max-w-lg text-sm leading-6 text-[#806D5D]">
                Send us your questions about jewellery, orders, shipping, or
                anything else. We'd love to hear from you.
              </p>
            </div>

            <form onSubmit={handleSubmit} data-aos="fade-up"
  data-aos-delay="250" className="mt-8 space-y-5">
              {/* SUCCESS / ERROR MESSAGE */}

              {status.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {status.message}
                </div>
              )}

              {/* NAME AND EMAIL */}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Your Name *
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E9DCCB] bg-[#FFFCF8] px-4 transition-all focus-within:border-[#B58A50] focus-within:ring-2 focus-within:ring-[#B58A50]/20">
                    <FontAwesomeIcon
                      icon={faUser}
                      className="text-sm text-[#9A7046]"
                    />

                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      required
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Enter your name"
                      className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-[#AA9A8B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address *
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E9DCCB] bg-[#FFFCF8] px-4 transition-all focus-within:border-[#B58A50] focus-within:ring-2 focus-within:ring-[#B58A50]/20">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="text-sm text-[#9A7046]"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      maxLength={254}
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-[#AA9A8B]"
                    />
                  </div>
                </div>
              </div>

              {/* SUBJECT */}

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  What Can We Help With? *
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[#E9DCCB] bg-[#FFFCF8] px-4 transition-all focus-within:border-[#B58A50] focus-within:ring-2 focus-within:ring-[#B58A50]/20">
                  <FontAwesomeIcon
                    icon={faTag}
                    className="text-sm text-[#9A7046]"
                  />

                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="w-full appearance-none bg-transparent py-3.5 text-sm outline-none"
                  >
                    <option>Product Enquiry</option>
                    <option>Order Support</option>
                    <option>Shipping & Delivery</option>
                    <option>Returns & Exchange</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>

                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className="pointer-events-none text-xs text-[#9A7046]"
                  />
                </div>
              </div>

              {/* pgone number */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Phone Number
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[#E9DCCB] bg-[#FFFCF8] px-4 transition-all focus-within:border-[#B58A50] focus-within:ring-2 focus-within:ring-[#B58A50]/20">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="text-sm text-[#9A7046]"
                  />

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={15}
                    autoComplete="tel"
                    placeholder="Enter your phone number"
                    className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-[#AA9A8B]"
                  />
                </div>
              </div>

              {/* MESSAGE */}

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Message *
                </label>

                <div className="flex items-start gap-3 rounded-xl border border-[#E9DCCB] bg-[#FFFCF8] px-4 transition-all focus-within:border-[#B58A50] focus-within:ring-2 focus-within:ring-[#B58A50]/20">
                  <FontAwesomeIcon
                    icon={faMessage}
                    className="mt-4 text-sm text-[#9A7046]"
                  />

                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    maxLength={5000}
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-y bg-transparent py-3.5 text-sm outline-none placeholder:text-[#AA9A8B]"
                  />
                </div>
              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#654332] px-6 py-4 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3D2B1F] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B58A50]/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FontAwesomeIcon icon={faPaperPlane} />

                {loading ? "Sending Message..." : "Send Message"}

                {!loading && (
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                )}
              </button>

              <p className="text-center text-xs leading-5 text-[#8C7A6B]">
                Thank you for choosing Jewelora. We look forward to hearing from
                you.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

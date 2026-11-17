
import React from "react";

function Footer() {
  return (
    <footer className="bg-[#241912] text-[#f8f1e7]">

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">

        {/* Brand */}
        <div>
          <h2 className="font-serif text-3xl tracking-widest text-[#d6b477]">
            LUXE JEWELS
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-7 text-gray-300">
            Discover timeless jewellery crafted to make every moment
            beautiful and unforgettable.
          </p>

          <div className="mt-5 flex gap-3">
            {[
              ["IG", "Instagram", "https://instagram.com"],
              ["FB", "Facebook", "https://facebook.com"],
              ["P", "Pinterest", "https://pinterest.com"],
            ].map(([label, name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8c704a] text-xs text-[#d6b477] transition hover:bg-[#d6b477] hover:text-[#241912]"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 font-serif text-xl text-[#d6b477]">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm text-gray-300">
            <li><a href="/" className="transition hover:text-[#d6b477]">Home</a></li>
            <li><a href="/Product" className="transition hover:text-[#d6b477]">Shop All</a></li>
            <li><a href="/about" className="transition hover:text-[#d6b477]">About Us</a></li>
            <li><a href="/contact" className="transition hover:text-[#d6b477]">Contact</a></li>
          </ul>
        </div>

        {/* Collections */}
        <div>
          <h3 className="mb-5 font-serif text-xl text-[#d6b477]">
            Collections
          </h3>

          <ul className="space-y-3 text-sm text-gray-300">
            <li><a href="/shop/rings" className="transition hover:text-[#d6b477]">Rings</a></li>
            <li><a href="/shop/necklaces" className="transition hover:text-[#d6b477]">Necklaces</a></li>
            <li><a href="/shop/earrings" className="transition hover:text-[#d6b477]">Earrings</a></li>
            <li><a href="/shop/bracelets" className="transition hover:text-[#d6b477]">Bracelets</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 font-serif text-xl text-[#d6b477]">
            Get In Touch
          </h3>

          <ul className="space-y-4 text-sm text-gray-300">
            <li>
              <span className="mr-2 text-[#d6b477]">✉</span>
              <a href="mailto:hello@example.com" className="hover:text-[#d6b477]">
                hello@example.com
              </a>
            </li>

            <li>
              <span className="mr-2 text-[#d6b477]">☎</span>
              <a href="tel:+910000000000" className="hover:text-[#d6b477]">
                +91 00000 00000
              </a>
            </li>

            <li className="leading-6">
              <span className="mr-2 text-[#d6b477]">⌖</span>
              Your Store Address, India
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#ffffff1a] px-6 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row lg:px-6">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Luxe Jewels. All rights reserved.
          </p>

          <p className="font-serif text-sm italic text-[#d6b477]">
            Crafted with ♥ for timeless elegance
          </p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;


import React from "react";
import { Link } from "react-router-dom";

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
            <li>
              <Link to="/" className="transition hover:text-[#d6b477]">
                Home
              </Link>
            </li>

            <li>
              <Link to="/product" className="transition hover:text-[#d6b477]">
                Shop All
              </Link>
            </li>

            <li>
              <Link to="/about" className="transition hover:text-[#d6b477]">
                About Us
              </Link>
            </li>

            <li>
              <Link to="/contact" className="transition hover:text-[#d6b477]">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Collections */}
        <div>
          <h3 className="mb-5 font-serif text-xl text-[#d6b477]">
            Collections
          </h3>

          <ul className="space-y-3 text-sm text-gray-300">
            <li>
              <Link to="/product?category=Rings" className="transition hover:text-[#d6b477]">
                Rings
              </Link>
            </li>

            <li>
              <Link to="/product?category=Necklaces" className="transition hover:text-[#d6b477]">
                Necklaces
              </Link>
            </li>

            <li>
              <Link to="/product?category=Earrings" className="transition hover:text-[#d6b477]">
                Earrings
              </Link>
            </li>

            <li>
              <Link to="/product?category=Bracelets" className="transition hover:text-[#d6b477]">
                Bracelets
              </Link>
            </li>

            <li>
              <Link to="/product?category=Pendants" className="transition hover:text-[#d6b477]">
                Pendants
              </Link>
            </li>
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
    </footer>
  );
}

export default Footer;

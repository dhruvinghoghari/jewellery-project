import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { toast } from "react-toastify";

import {
  faGem,
  faBars,
  faXmark,
  faUser,
  faCartShopping,
  faHeart,
  faBox,
  faEnvelope,
  faRightFromBracket,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

const API_URL = import.meta.env.VITE_API_URL?.split("/api")[0] || "";

function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setProfileMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      closeMenu();
       toast.success("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const linkClass =
    "relative block w-fit text-[#3D2B1F] font-bold transition-colors duration-300 hover:text-[#A88241] py-2 md:py-0 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#B58A50] after:transition-all after:duration-300 hover:after:w-full";

  const authLinkClass =
    "block text-center border border-[#A88241] text-[#A88241] hover:bg-[#A88241] hover:text-white px-5 py-2.5 rounded-lg font-medium transition duration-200";

  const iconClass =
    "group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E6DDD0] bg-transparent text-[13px] text-[#654332] transition-all duration-300 hover:border-[#A47743] hover:bg-[#FBF6EE] hover:text-[#A47743] hover:shadow-[0_4px_14px_rgba(164,119,67,0.18)] focus-visible:outline-none focus-visible:border-[#A47743] focus-visible:ring-2 focus-visible:ring-[#A47743]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F6] active:scale-95";

  const dropdownLinkClass =
    "flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-[#49382C] transition hover:bg-[#F7F1E8] hover:text-[#A47743]";

  // User Name
  const profileName =
    user?.firstName || user?.username || user?.name || "My Account";

  // Profile Image
  const profileImageUrl = (path) => {
    if (!path) return "";

    if (
      path.startsWith("http://") ||
      path.startsWith("https://") ||
      path.startsWith("blob:")
    ) {
      return path;
    }

    return `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  const profilePhoto = profileImageUrl(user?.profileImage);

  // Contact Messages Navigation
  const handleContactMessages = () => {
    closeMenu();

    navigate("/profiles", {
      state: { activeMenu: "Contact Messages" },
    });
  };

  // Profile Button
  const ProfileButton = ({ mobile = false }) => (
    <button
      type="button"
      onClick={mobile ? () => setProfileMenuOpen((prev) => !prev) : undefined}
      aria-label="Profile menu"
      aria-haspopup="true"
      aria-expanded={mobile ? profileMenuOpen : undefined}
      className={`flex items-center gap-2 rounded-full transition hover:bg-[#FBF6EE] ${
        mobile
          ? "border border-[#E6DDD0] px-2 py-1.5"
          : "group/profile px-2 py-1.5"
      }`}
    >
      {/* Profile Photo */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#DCC8A8] bg-[#F5EBDD] text-[#A47743]">
        {profilePhoto ? (
          <img
            src={profilePhoto}
            alt="Profile"
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <FontAwesomeIcon icon={faUser} />
        )}
      </div>

      {/* User Name - Desktop Only */}
      <span className="hidden max-w-[130px] truncate text-sm font-semibold text-[#3D2B1F] md:inline">
        {profileName}
      </span>

      {/* Down Arrow */}
      <FontAwesomeIcon
        icon={faChevronDown}
        className={`shrink-0 text-[10px] text-[#A47743] transition-transform duration-200 ${
          mobile
            ? profileMenuOpen
              ? "rotate-180"
              : ""
            : "group-hover/profile:rotate-180"
        }`}
      />
    </button>
  );

  // Profile Dropdown
  const ProfileDropdown = () => (
    <div className="overflow-hidden rounded-xl border border-[#E6DDD0] bg-white p-2 shadow-xl">
      {/* User Information */}
      <div className="border-b border-[#EEE7DE] px-4 py-3">
        <p className="text-xs font-medium text-gray-400">Welcome Back</p>

        <p className="mt-1 truncate text-sm font-bold text-[#3D2B1F]">
          {profileName}
        </p>
      </div>

      {/* Dropdown Links */}
      <div className="py-2">
        <Link to="/profiles" onClick={closeMenu} className={dropdownLinkClass}>
          <FontAwesomeIcon icon={faUser} className="w-4" />
          My Profile
        </Link>

        <Link to="/my-orders" onClick={closeMenu} className={dropdownLinkClass}>
          <FontAwesomeIcon icon={faBox} className="w-4" />
          My Orders
        </Link>

        <Link to="/wishlist" onClick={closeMenu} className={dropdownLinkClass}>
          <FontAwesomeIcon icon={faHeart} className="w-4" />
          My Wishlist
        </Link>

        <button
          type="button"
          onClick={handleContactMessages}
          className={dropdownLinkClass}
        >
          <FontAwesomeIcon icon={faEnvelope} className="w-4" />
          Contact Messages
        </button>
      </div>

      {/* Logout */}
      <div className="border-t border-[#EEE7DE] pt-2">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold text-red-500 transition hover:bg-red-50"
        >
          <FontAwesomeIcon icon={faRightFromBracket} className="w-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <nav className="relative z-50 border-b border-[#E5DCCB] bg-[#F8F6F0] shadow-[0_3px_15px_rgba(168,130,65,0.12)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Navbar Header */}
        <div className="flex min-h-18 items-center justify-between gap-3">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2"
          >
            <FontAwesomeIcon
              icon={faGem}
              className="text-xl text-[#B8860B] sm:text-2xl"
            />

            <span className="font-serif text-lg font-bold tracking-[0.12em] text-[#3D2B1F] sm:text-2xl sm:tracking-[0.2em]">
              JEWELORA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 md:flex lg:gap-8">
            <Link to="/" className={linkClass}>
              Home
            </Link>

            <Link to="/about" className={linkClass}>
              About
            </Link>

            <Link to="/product" className={linkClass}>
              Product
            </Link>

            <Link to="/contact" className={linkClass}>
              Contact
            </Link>

            {/* Wishlist, Cart and Profile */}
            <div className="flex items-center gap-2.5 border-l border-[#E6DDD0] pl-4 sm:gap-3 sm:pl-6">
              {/* Wishlist */}
              <Link
                to="/wishlist"
                aria-label="Wishlist"
                title="Wishlist"
                className={iconClass}
              >
                <FontAwesomeIcon icon={faHeart} />
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                aria-label={`Shopping Cart, ${cartCount} items`}
                title={`Shopping Cart (${cartCount})`}
                className={iconClass}
              >
                <FontAwesomeIcon icon={faCartShopping} />

                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#F8F6F0] bg-[#A47743] px-1 text-[10px] font-bold text-white">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>

              {/* Desktop Profile Dropdown */}
              {user ? (
                <div className="group relative">
                  <ProfileButton />

                  <div className="invisible absolute right-0 top-full z-50 w-60 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <ProfileDropdown />
                  </div>
                </div>
              ) : (
                <Link
                  to="/login"
                  aria-label="User Profile"
                  title="Login"
                  className={iconClass}
                >
                  <FontAwesomeIcon icon={faUser} />
                </Link>
              )}
            </div>

            {/* Login / Register / Logout */}
            {!user ? (
              <>
                <Link to="/login" className={authLinkClass}>
                  Login
                </Link>

                <Link
                  to="/register"
                  className="block rounded-lg bg-[#A88241] px-5 py-2.5 text-center font-medium text-white transition duration-200 hover:bg-[#8F6D35]"
                >
                  Register
                </Link>
              </>
            ) : null}
          </div>

          {/* Mobile Right Side */}
          <div className="relative flex items-center gap-2 md:hidden">
            {/* Mobile Profile - Photo + Arrow Only */}
            {user && <ProfileButton mobile />}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setProfileMenuOpen(false);
              }}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5DCCB] text-[#2F2A24] transition hover:bg-[#EEE7D9]"
            >
              <FontAwesomeIcon
                icon={menuOpen ? faXmark : faBars}
                className="text-xl"
              />
            </button>

            {/* Mobile Profile Dropdown */}
            {user && profileMenuOpen && (
              <div className="absolute right-0 top-full z-[60] mt-3 w-60">
                <ProfileDropdown />
              </div>
            )}

            {/* Mobile Guest Login */}
            {!user && (
              <Link to="/login" aria-label="Login" className={iconClass}>
                <FontAwesomeIcon icon={faUser} />
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="flex flex-col gap-3 border-t border-[#E5DCCB] py-4 md:hidden">
            <Link to="/" onClick={closeMenu} className={linkClass}>
              Home
            </Link>

            <Link to="/about" onClick={closeMenu} className={linkClass}>
              About
            </Link>

            <Link to="/product" onClick={closeMenu} className={linkClass}>
              Product
            </Link>

            <Link to="/contact" onClick={closeMenu} className={linkClass}>
              Contact
            </Link>

            {/* Mobile Wishlist and Cart */}
            <div className="flex items-center gap-3 border-t border-[#E5DCCB] pt-4">
              <Link
                to="/wishlist"
                onClick={closeMenu}
                aria-label="Wishlist"
                className={iconClass}
              >
                <FontAwesomeIcon icon={faHeart} />
              </Link>

              <Link
                to="/cart"
                onClick={closeMenu}
                aria-label="Cart"
                className={iconClass}
              >
                <FontAwesomeIcon icon={faCartShopping} />

                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#F8F6F0] bg-[#A47743] px-1 text-[10px] font-bold text-white">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile Guest Login / Register */}
            {!user && (
              <>
                <Link to="/login" onClick={closeMenu} className={authLinkClass}>
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="block rounded-lg bg-[#A88241] px-5 py-2.5 text-center font-medium text-white transition hover:bg-[#8F6D35]"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

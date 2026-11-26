import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGem,
  faBars,
  faXmark,
  faUser,
  faCartShopping,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";

function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    try {
      await logout();
      closeMenu();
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
    "group relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DDD0] bg-transparent text-[13px] text-[#654332] transition-all duration-300 hover:border-[#A47743] hover:bg-[#FBF6EE] hover:text-[#A47743] hover:shadow-[0_4px_14px_rgba(164,119,67,0.18)] focus-visible:outline-none focus-visible:border-[#A47743] focus-visible:ring-2 focus-visible:ring-[#A47743]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F6] active:scale-95";
  return (
    <nav className="relative z-50 bg-[#F8F6F0] border-b border-[#E5DCCB] shadow-[0_3px_15px_rgba(168,130,65,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navbar Header */}
        <div className="min-h-18 flex items-center justify-between gap-3">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 shrink-0"
          >
            <FontAwesomeIcon
              icon={faGem}
              className="text-[#B8860B] text-xl sm:text-2xl"
            />

            <span className="text-lg sm:text-2xl font-serif font-bold tracking-[0.12em] sm:tracking-[0.2em] text-[#3D2B1F]">
              JEWELORA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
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

            {/* Wishlist, Cart and User Icons */}
            <div className="flex items-center gap-2.5 border-l border-[#E6DDD0] pl-4 sm:gap-3 sm:pl-6">
              <Link
                to="/wishlist"
                aria-label="Wishlist"
                title="Wishlist"
                className={iconClass}
              >
                <FontAwesomeIcon icon={faHeart} />
              </Link>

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

              <Link
                to={user ? "/profiles" : "/login"}
                aria-label="User Profile"
                title={user ? "My Profile" : "Login"}
                className={iconClass}
              >
                <FontAwesomeIcon icon={faUser} />
              </Link>
            </div>

            {!user ? (
              <>
                <Link to="/login" className={authLinkClass}>
                  Login
                </Link>

                <Link
                  to="/register"
                  className="block text-center bg-[#A88241] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#8F6D35] transition duration-200"
                >
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="bg-[#2F2A24] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#A88241] transition duration-200 cursor-pointer"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5DCCB] text-[#2F2A24] hover:bg-[#EEE7D9] transition"
          >
            <FontAwesomeIcon
              icon={menuOpen ? faXmark : faBars}
              className="text-xl"
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#E5DCCB] py-4 flex flex-col gap-3">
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

            {/* Mobile Cart, Wishlist and Profile */}
            <Link to="/cart" onClick={closeMenu} className={linkClass}>
              <FontAwesomeIcon icon={faCartShopping} className="mr-2" />
              Cart ({cartCount})
            </Link>

            <Link to="/wishlist" onClick={closeMenu} className={linkClass}>
              <FontAwesomeIcon icon={faHeart} className="mr-2" />
              Wishlist
            </Link>

            <Link
              to={user ? "/profiles" : "/login"}
              onClick={closeMenu}
              className={linkClass}
            >
              <FontAwesomeIcon icon={faUser} className="mr-2" />
              Profile
            </Link>

            {!user ? (
              <>
                <Link to="/login" onClick={closeMenu} className={authLinkClass}>
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="block text-center bg-[#A88241] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#8F6D35] transition duration-200"
                >
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="w-full bg-[#2F2A24] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#A88241] transition duration-200 cursor-pointer"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

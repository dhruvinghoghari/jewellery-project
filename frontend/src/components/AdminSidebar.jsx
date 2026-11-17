import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGem,
  faHouse,
  faBox,
  faPlus,
  faCartShopping,
  faUsers,
  faSquareCaretLeft,
  faSquareCaretRight,
  faRightToBracket,
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";

function AdminSidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admindashboard",
      icon: faHouse,
    },
    {
      name: "Category",
      path: "/admindashboard/category",
      icon: faBox,
    },
    {
      name: "Add Product",
      path: "/admindashboard/addproduct",
      icon: faPlus,
    },
    {
      name: "Orders",
      path: "/admindashboard/orders",
      icon: faCartShopping,
    },
    {
      name: "Users",
      path: "/admindashboard/users",
      icon: faUsers,
    },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      setIsOpen(false);
      toast.success("Logout Successfully!");
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Logout failed. Please try again.");
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => {
            if (window.innerWidth < 768) {
              setIsOpen(false);
            }
          }}
          className="fixed inset-0 z-[55] bg-black/50 md:hidden"
        />
      )}

      {/* Desktop / Laptop / Tablet Toggle */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`fixed top-4 z-[70] hidden h-10 w-10
          items-center justify-center rounded-lg
          bg-[#0B1F3A] text-white shadow-lg
          transition-all duration-300 hover:bg-blue-700
          md:flex
          ${isOpen ? "left-[210px]" : "left-5"}`}
        aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
      >
        <FontAwesomeIcon
          icon={isOpen ? faSquareCaretLeft : faSquareCaretRight}
          className="text-2xl"
        />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-[60] flex h-dvh flex-col
          overflow-x-hidden overflow-y-auto border-r border-slate-800
          bg-slate-900 font-sans text-slate-100 shadow-xl
          transition-all duration-300 ease-in-out
          ${
            isOpen
              ? "w-64 translate-x-0"
              : "w-64 -translate-x-full md:w-20 md:translate-x-0"
          }
          ${isOpen ? "md:w-64" : ""}`}
      >
        {/* Logo */}
        <div
          className={`mt-16 flex min-h-[86px] shrink-0 items-center
            border-b border-slate-800/80 bg-slate-950/40 py-6
            ${isOpen ? "gap-3 px-6" : "justify-center px-2"}`}
        >
          <div
            className="flex h-10 w-10 shrink-0 items-center
              justify-center rounded-xl bg-blue-600 text-white
              shadow-md shadow-blue-500/20"
          >
            <FontAwesomeIcon icon={faGem} className="text-xl" />
          </div>

          {isOpen && (
            <div>
              <h1 className="text-xl font-bold tracking-wider text-white">
                JEWELORA
              </h1>

              <span
                className="mt-1 block text-[10px] font-semibold
                  uppercase tracking-widest text-blue-400"
              >
                Admin Panel
              </span>
            </div>
          )}
        </div>

        {/* Navigation Menu */}
        <nav
          className={`mt-5 flex-1 space-y-2 pb-5
            ${isOpen ? "px-3" : "px-2"}`}
        >
          {menuItems.map((item) => {
            const active =
              location.pathname === item.path ||
              (item.path !== "/admindashboard" &&
                location.pathname.startsWith(`${item.path}/`));

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => {
                  if (window.innerWidth < 768) {
                    setIsOpen(false);
                  }
                }}
                title={!isOpen ? item.name : undefined}
                aria-current={active ? "page" : undefined}
                className={`group relative flex min-h-[48px] items-center
                  rounded-xl border-l-4 py-3.5 text-sm
                  transition-all duration-200
                  ${isOpen ? "gap-3.5 px-3" : "justify-center px-0"}
                  ${
                    active
                      ? "border-blue-500 bg-blue-500/10 font-semibold text-white"
                      : "border-transparent font-medium text-slate-400 hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
                  }`}
              >
                {/* Icon */}
                <div
                  className={`flex h-8 w-8 shrink-0 items-center
                    justify-center rounded-lg transition-colors
                    ${
                      active
                        ? "text-blue-400"
                        : "text-slate-400 group-hover:text-blue-400"
                    }`}
                >
                  <FontAwesomeIcon icon={item.icon} className="text-base" />
                </div>

                {/* Menu Text */}
                {isOpen && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-slate-800/80 p-3">
          <div
            className={`flex items-center rounded-xl bg-slate-950/40
              ${isOpen ? "gap-3 p-3" : "justify-center py-3"}`}
            title={!isOpen ? "JEWELORA Admin Panel" : undefined}
          >
            <div
              className="flex h-9 w-9 shrink-0 items-center
                justify-center rounded-full bg-blue-600/20
                text-sm font-bold text-blue-400"
            >
              J
            </div>

            {isOpen && (
              <div>
                <p className="text-xs font-semibold text-white">
                  JEWELORA
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Admin Panel
                </p>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            title={!isOpen ? "Logout" : undefined}
            className={`group mt-3 flex min-h-[48px] w-full
              items-center rounded-xl border-l-4 border-transparent
              text-sm font-medium text-red-400
              transition-all duration-200
              hover:border-red-500 hover:bg-red-500/10 hover:text-red-300
              ${isOpen ? "gap-3.5 px-3" : "justify-center px-0"}`}
          >
            <div
              className="flex h-8 w-8 shrink-0 items-center
                justify-center rounded-lg transition-all duration-200
                group-hover:bg-red-500 group-hover:text-white"
            >
              <FontAwesomeIcon icon={faRightToBracket} className="text-xl" />
            </div>

            {isOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
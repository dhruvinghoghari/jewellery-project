import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGem,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import AdminSidebar from "../components/AdminSidebar";

function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(
    () => window.innerWidth >= 768
  );

  useEffect(() => {
    const handleResize = () => {
      setIsSidebarOpen(window.innerWidth >= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FA]">

      {/* Mobile Navbar Only */}
      <nav className="fixed left-0 right-0 top-0 z-30 flex h-16
        items-center justify-between border-b border-slate-200
        bg-white px-4 shadow-sm md:hidden">

        <div className="flex items-center gap-2">
          <FontAwesomeIcon
            icon={faGem}
            className="text-2xl text-[#0B1F3A]"
          />

          <span className="text-lg font-bold tracking-wide text-[#0B1F3A]">
            JEWELORA
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center
            rounded-lg bg-[#0B1F3A] text-white transition
            hover:bg-blue-800"
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          <FontAwesomeIcon
            icon={isSidebarOpen ? faXmark : faBars}
            className="text-xl"
          />
        </button>
      </nav>

      {/* Sidebar */}
      <AdminSidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content */}
      <main
        className={`min-h-screen px-4 pb-6 pt-20
          transition-all duration-300 md:px-6 md:pt-6
          ${isSidebarOpen ? "md:ml-64" : "md:ml-20"}`}
      >
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;
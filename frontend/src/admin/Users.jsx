import React, { useState, useEffect } from "react";
import axios from "../axios/api";
import Pagination from "../components/Pagination";
import AOS from "aos";
import "aos/dist/aos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faRotate,
  faUsers,
  faUserCheck,
  faUserXmark,
} from "@fortawesome/free-solid-svg-icons";
import useDebounce from "../hooks/useDebounce";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const debouncedSearch = useDebounce(search, 500);
  const [currentpage, setCurrentPage] = useState(1);
  const [totalpages, setTotalPages] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalActive, setTotalActive] = useState(0);
  const [totalInactive, setTotalInactive] = useState(0);
  const [rowPerPage, setRowPerPage] = useState(5);
  const [sortBy, setSortBy] = useState("");

  // GET ALL USERS
  const getUsers = async (page = currentpage) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/user/all-user?page=${page}&limit=${rowPerPage}&search=${encodeURIComponent(debouncedSearch)}&status=${statusFilter}&sortBy=${sortBy}`,
        { withCredentials: true },
      );

      const result = response.data;

      setUsers(result.user || []);
      setCurrentPage(result.pagination.currentPage);
      setTotalPages(result.pagination.totalPages);
      setTotalUsers(result.pagination.totalUsers);
      setTotalActive(result.totalActive || 0);
      setTotalInactive(result.totalInactive || 0);
    } catch (error) {
      console.error("Get Users Error:", error);
    }
  };

  const handleStatusChange = async (userId, newStatus) => {
    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_API_URL}/user/user-status/${userId}`,
        { status: newStatus },
        { withCredentials: true },
      );

      setUsers((prevUsers) =>
        prevUsers.map((item) =>
          item._id === userId ? { ...item, ...response.data.user } : item,
        ),
      );
    } catch (error) {
      console.log(
        "Status update error:",
        error.response?.data || error.message,
      );
      getUsers();
    }
  };

  useEffect(() => {
    getUsers(currentpage);
  }, [currentpage, rowPerPage, debouncedSearch, statusFilter, sortBy]);

  const currentUsers = users;
  const indexOfFirstUser = (currentpage - 1) * rowPerPage;

  return (
    <div className="min-h-screen w-full bg-slate-50 p-3 font-sans sm:p-5 lg:p-6">
      {/* Main Card */}
      <div
        data-aos="fade-up"
        className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        {/* Heading */}
        <div className="px-5 py-6 md:px-7">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            User Management
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Manage registered users, account status and activity.
          </p>
        </div>

        <div className="border-t border-slate-200" />

        {/* Stats Cards */}
        <div
          data-aos="zoom-in"
          data-aos-delay="0"
          className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:p-6 xl:grid-cols-3"
        >
          {/* Total Users */}
          <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Users
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  {totalUsers}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  All registered users
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                <FontAwesomeIcon icon={faUsers} className="text-lg" />
              </div>
            </div>
          </div>

          {/* Active Users */}
          <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Active Users
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-emerald-600">
                  {totalActive}
                </p>
                <p className="mt-1 text-xs text-slate-400">Currently active</p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                <FontAwesomeIcon icon={faUserCheck} className="text-lg" />
              </div>
            </div>
          </div>

          {/* Inactive Users */}
          <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg hover:shadow-rose-500/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Inactive Users
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-rose-500">
                  {totalInactive}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Currently inactive
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-500 transition-all duration-300 group-hover:bg-rose-500 group-hover:text-white">
                <FontAwesomeIcon icon={faUserXmark} className="text-lg" />
              </div>
            </div>
          </div>
        </div>

        {/* User List Section */}
        <div className="mx-3 mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:mx-5 md:mx-6 md:mb-6">
          {/* Toolbar */}
          <div className="flex flex-col gap-5 bg-white px-4 py-5 sm:px-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="shrink-0">
              <h2 className="text-lg font-bold tracking-tight text-slate-900">
                All Users
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage registered users
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
              {/* Search */}
              <div className="relative w-full sm:col-span-2 lg:w-64 xl:w-72">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <FontAwesomeIcon
                    icon={faMagnifyingGlass}
                    className="text-sm"
                  />
                </span>

                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by name or email..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-700 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 shadow-sm outline-none transition-all hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 lg:w-36"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 shadow-sm outline-none transition-all hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 lg:w-48"
              >
                <option value="">Sort By</option>
                <option value="username_asc">Name (A - Z)</option>
                <option value="username_desc">Name (Z - A)</option>
                <option value="email_asc">Email (A - Z)</option>
                <option value="email_desc">Email (Z - A)</option>
                <option value="lastLogin_desc">
                  Last Login (Newest First)
                </option>
                <option value="lastLogin_asc">Last Login (Oldest First)</option>
              </select>

              {/* Reset */}
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("All");
                  setSortBy("");
                  setCurrentPage(1);
                }}
                className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 active:scale-[0.98] lg:w-auto"
              >
                <FontAwesomeIcon icon={faRotate} className="text-xs" />
                Reset
              </button>
            </div>
          </div>

          <div className="border-t border-slate-200" />

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">User Name</th>
                  <th className="px-6 py-4">Email Address</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4">Last Login</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {currentUsers.length > 0 ? (
                  currentUsers.map((user) => (
                    <tr
                      key={user._id}
                      data-aos="fade-up"
                      className="group transition-colors duration-200 hover:bg-blue-50/30"
                    >
                      {/* User Details */}
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center gap-3.5">
                          {user.profileImage ? (
                            <img
                              src={user.profileImage}
                              alt={user.username || "User"}
                              className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover shadow-sm"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                                e.currentTarget.nextSibling.style.display =
                                  "flex";
                              }}
                            />
                          ) : null}

                          <div
                            className={`h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-sm font-bold uppercase text-white shadow-sm ${
                              user.profileImage ? "hidden" : "flex"
                            }`}
                          >
                            {(user.username || "U").charAt(0)}
                          </div>

                          <div>
                            <p className="font-semibold text-slate-800 transition-colors group-hover:text-blue-600">
                              {user.username}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="whitespace-nowrap px-6 py-4">
                        <span className="text-sm font-medium text-slate-600">
                          {user.email}
                        </span>
                      </td>

                      {/* Role */}
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700 ring-1 ring-inset ring-blue-600/10">
                          {user.role}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4 text-center">
                        <select
                          value={user.status || "active"}
                          onChange={(e) =>
                            handleStatusChange(user._id, e.target.value)
                          }
                          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold outline-none transition-all focus:ring-2 ${
                            user.status === "active"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700 focus:ring-emerald-100"
                              : "border-rose-200 bg-rose-50 text-rose-700 focus:ring-rose-100"
                          }`}
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </td>

                      {/* Last Login */}
                      <td className="whitespace-nowrap px-6 py-4">
                        <span className="text-sm text-slate-600">
                          {user.lastLogin
                            ? new Date(user.lastLogin).toLocaleString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })
                            : "Never"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                          <FontAwesomeIcon
                            icon={faMagnifyingGlass}
                            className="text-xl"
                          />
                        </div>

                        <h3 className="text-base font-semibold text-slate-700">
                          No users found
                        </h3>

                        <p className="mt-1.5 text-sm text-slate-400">
                          Try searching with a different username or email
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-800">
                {currentUsers.length > 0
                  ? `${indexOfFirstUser + 1}-${indexOfFirstUser + currentUsers.length}`
                  : "0"}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-800">{totalUsers}</span>{" "}
              users
            </p>
          </div>

          {/* Pagination */}
          <Pagination
            totalpages={totalpages}
            currentPage={currentpage}
            setCurrentPage={setCurrentPage}
            rowPerPage={rowPerPage}
            setRowPerPage={setRowPerPage}
          />
        </div>
      </div>
    </div>
  );
}

export default Users;

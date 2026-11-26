import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AuthRoute({ type, roles = [] }) {
  const { user, loading } = useAuth();

  if (loading) {
  return (
    <div className="min-h-screen bg-[#F5F7FB] flex items-center justify-center">
      <div className="text-center">
        <div className="w-14 h-14 border-4 border-gray-200 border-t-[#142F55] rounded-full animate-spin mx-auto"></div>

        <p className="text-gray-500 font-medium mt-5">
          Loading...
        </p>
      </div>
    </div>
  );
}

  // =========================
  // GUEST
  // =========================

  if (type === "guest") {

    if (user) {

      if (user.role === "admin") {
        return <Navigate to="/admindashboard" replace />;
      }

      return <Navigate to="/" replace />;
    }

    return <Outlet />;
  }


  // =========================
  // PROTECTED
  // =========================

  if (type === "protected") {

    // Login nathi
    if (!user) {
      return <Navigate to="/login" replace />;
    }


    // Role match nathi
    if (!roles.includes(user.role)) {

      if (user.role === "admin") {
        return <Navigate to="/admindashboard" replace />;
      }

      if (user.role === "user") {
        return <Navigate to="/" replace />;
      }
    }


    // Login + correct role
    return <Outlet />;
  }


  return <Navigate to="/" replace />;
}

export default AuthRoute;
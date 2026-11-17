import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AuthRoute({ type, roles = [] }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <h1>Loading...</h1>;
  }

  // =========================
  // GUEST
  // =========================

  if (type === "guest") {

    if (user) {

      if (user.role === "admin") {
        return <Navigate to="/admindashboard" replace />;
      }

      return <Navigate to="/userdashboard" replace />;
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
        return <Navigate to="/userdashboard" replace />;
      }
    }


    // Login + correct role
    return <Outlet />;
  }


  return <Navigate to="/" replace />;
}

export default AuthRoute;
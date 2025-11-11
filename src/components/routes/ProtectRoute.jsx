import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import paths from "@/utils/path";

const ProtectedRoute = () => {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to={paths.login} replace />;
};

export default ProtectedRoute;

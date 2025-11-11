import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import paths from "@/utils/path";

const GuestRoute = () => {
  const token = localStorage.getItem("token");
  return token ? <Navigate to={paths.home} replace /> : <Outlet />;
};

export default GuestRoute;

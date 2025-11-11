import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

const RootLayout = () => {
  return (
    <div>
      <Header />
      <div className="container mx-auto my-5 max-w-7xl">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default RootLayout;

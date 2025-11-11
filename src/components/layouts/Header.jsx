import { logout } from "@/api/services/auth";
import paths from "@/utils/path";
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    console.log("Logout token:", token);

    try {
      const response = await logout();
      if (response.success) {
        toast.success(response.message);
        localStorage.removeItem("token");
        navigate(paths.login);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  return (
    <header className="bg-black">
      <div className="flex justify-between items-center md:py-6 py-4 px-4 xl:px-0 text-white container mx-auto max-w-7xl">
        <h1 className="md:text-lg text-base">React + Vite + Django</h1>
        <nav className="flex gap-4">
          <NavLink
            className={({ isActive }) =>
              `py-2 px-6 rounded-sm font-bold cursor-pointer ${
                isActive ? "bg-white text-black" : "text-white"
              }`
            }
            to={paths.home}
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `py-2 px-6 rounded-sm font-bold cursor-pointer ${
                isActive ? "bg-white text-black" : "text-white"
              }`
            }
            to={paths.postList}
          >
            Post
          </NavLink>
          <button
            onClick={handleLogout}
            className="text-white py-2 px-6 rounded-sm font-bold cursor-pointer"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;

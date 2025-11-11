import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { me, logout } from "@/api/services/auth";
import paths from "@/utils/path";

const MyAccount = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const response = await me();
      setUser(response);
    } catch (error) {
      toast.error("Failed to load account info");
      navigate(paths.login);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      localStorage.removeItem("token");
      toast.success("Logged out successfully");
      navigate(paths.login);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.warning("Please login first!");
      navigate(paths.login);
      return;
    }
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center mt-20 text-gray-500">
        No user data found. Please{" "}
        <a href={paths.login} className="text-blue-600">
          login
        </a>
        .
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-xl p-8 max-w-md mx-auto mt-10">
      <div className="flex flex-col items-center">
        <img
          src={user.profile_image || "https://via.placeholder.com/100"}
          alt="Profile"
          className="w-24 h-24 rounded-full border-2 border-gray-300 object-cover"
        />
        <h2 className="text-2xl font-semibold mt-4">{user.username}</h2>
        <p className="text-gray-600">{user.email}</p>
        <p className="text-sm text-gray-400 mt-1">
          Joined: {new Date(user.date_joined).toLocaleDateString()}
        </p>
      </div>

      <hr className="my-6" />

      <div className="flex flex-col gap-3">
        <button
          onClick={() => navigate(paths.editProfile)}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Edit Profile
        </button>
        <button
          onClick={handleLogout}
          className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default MyAccount;

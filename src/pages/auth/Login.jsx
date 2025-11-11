import React, { useState } from "react";
import Form from "@/components/ui/Form";
import { Link, useNavigate } from "react-router-dom";
import paths from "@/utils/path";
import { toast } from "react-toastify";
import { login } from "@/api/services/auth";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const fields = [
    { name: "email", label: "Email", type: "email", required: true },
    { name: "password", label: "Password", type: "password", required: true },
  ];

  const handleLogin = async (data) => {
    const { email, password } = data;

    if (!email || !password) {
      toast.error("Please fill in all fields!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.warning("Please enter a valid email address!");
      return;
    }

    if (password.length < 6) {
      toast.warning("Password must be at least 6 characters!");
      return;
    }
    try {
      setLoading(true);
      const response = await login(data);
      if (response.success) {
        toast.success(response.message);
        localStorage.setItem("token", response.token);
        navigate(paths.home);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg p-8 w-full max-w-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      <Form
        fields={fields}
        onSubmit={handleLogin}
        buttonLabel={loading ? "Logging in..." : "Login"}
        disabled={loading}
      />
      <p className="text-center mt-4 text-gray-600">
        Don't have an account?{" "}
        <Link
          to={paths.register}
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          Register
        </Link>
      </p>
    </div>
  );
};

export default Login;

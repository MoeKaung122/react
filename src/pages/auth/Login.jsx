import React, { useState } from "react";
import InputBox from "@/components/ui/InputBox";
import { Link, useNavigate } from "react-router-dom";
import paths from "@/utils/path";
import { login } from "@/api/services/auth";
import { toast } from "sonner";
import Button from "@/components/ui/Button";
import { FaSpinner } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    if (!formData.password.trim()) newErrors.password = "Password is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the errors before submitting.");
      return;
    }

    try {
      setLoading(true);
      const response = await login(formData);
      if (response.success) {
        toast.success(response.message || "Login successful!");
        localStorage.setItem("token", response.token);
        navigate(paths.home);
      } else {
        toast.error(response.message || "Invalid credentials!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg w-full max-w-md shadow-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

      <form onSubmit={handleLogin}>
        <InputBox
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          error={errors.email}
          disabled={loading}
        />

        <InputBox
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          showToggle
          show={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
          error={errors.password}
          disabled={loading}
        />

        <Button type="submit" disabled={loading}>
          {loading ? <FaSpinner size={20} className="animate-spin" /> : "Login"}
        </Button>
      </form>

      <p className="text-center mt-4 text-gray-600">
        Don’t have an account?{" "}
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

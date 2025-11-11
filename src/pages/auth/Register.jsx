import React, { useState, useEffect, useRef } from "react";
import InputBox from "@/components/ui/InputBox";
import { register, verifyOTP } from "@/api/services/auth";
import { Link, useNavigate } from "react-router-dom";
import { numberValidate } from "@/helpers/validators";
import { toast } from "sonner";
import paths from "@/utils/path";
import Button from "@/components/ui/Button";
import { FaSpinner } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [showOtpForm, setShowOtpForm] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  useEffect(() => {
    const savedStep = localStorage.getItem("register_step");
    const savedEmail = localStorage.getItem("register_email");
    if (savedStep === "otp" && savedEmail) {
      setShowOtpForm(true);
      setEmail(savedEmail);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) newErrors.username = "Username is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    if (!formData.password.trim()) newErrors.password = "Password is required.";
    if (!formData.confirm_password.trim())
      newErrors.confirm_password = "Please confirm your password.";
    if (
      formData.password &&
      formData.confirm_password &&
      formData.password !== formData.confirm_password
    )
      newErrors.confirm_password = "Passwords do not match.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the errors before submitting.");
      return;
    }

    try {
      setLoading(true);
      const response = await register(formData);

      if (response.success) {
        toast.success(response.message || "OTP sent to your email.");
        setShowOtpForm(true);
        setEmail(formData.email);
        localStorage.setItem("register_step", "otp");
        localStorage.setItem("register_email", formData.email);
      } else {
        toast.error(response.message || "Registration failed.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (!numberValidate.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      handleVerifyOtp(newOtp.join(""));
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerifyOtp = async (otpValue) => {
    try {
      const payload = { email, otp: otpValue };
      const response = await verifyOTP(payload);

      if (response.success) {
        toast.success("Account verified successfully!");
        localStorage.setItem("token", response.token);
        localStorage.removeItem("register_step");
        localStorage.removeItem("register_email");
        navigate(paths.login);
      } else {
        toast.error(response.message || "Invalid OTP.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "OTP verification failed.");
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg w-full max-w-md shadow-xl mx-auto">
      {!showOtpForm ? (
        <>
          <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

          <form onSubmit={handleRegister}>
            <InputBox
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              error={errors.username}
              disabled={loading}
            />
            <InputBox
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              disabled={loading}
            />
            <InputBox
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              showToggle
              show={showPassword}
              onToggle={() => setShowPassword(!showPassword)}
              error={errors.password}
              disabled={loading}
            />
            <InputBox
              label="Confirm Password"
              name="confirm_password"
              type="password"
              value={formData.confirm_password}
              onChange={handleChange}
              showToggle
              show={showConfirm}
              onToggle={() => setShowConfirm(!showConfirm)}
              error={errors.confirm_password}
              disabled={loading}
            />

            <Button type="submit" disabled={loading}>
              {loading ? (
                <FaSpinner size={20} className="animate-spin" />
              ) : (
                "Register"
              )}
            </Button>
          </form>

          <p className="text-center mt-4 text-gray-600">
            Already have an account?{" "}
            <Link
              to={paths.login}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Login
            </Link>
          </p>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-bold mb-6 text-center">Verify Email</h2>
          <p className="text-gray-600 text-center mb-4">
            We’ve sent a 6-digit verification code to <b>{email}</b>
          </p>

          <div className="flex justify-center gap-3 mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-12 text-center text-lg border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
              />
            ))}
          </div>

          <p className="text-center text-gray-500 text-sm">
            Enter all 6 digits — it will auto submit when complete.
          </p>
        </>
      )}
    </div>
  );
};

export default Register;

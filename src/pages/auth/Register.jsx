import React, { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import Form from "@/components/ui/Form";
import { register, verifyOTP } from "@/api/services/auth";
import paths from "@/utils/path";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  useEffect(() => {
    const savedStep = localStorage.getItem("register_step");
    const savedEmail = localStorage.getItem("register_email");
    if (savedStep === "otp" && savedEmail) {
      setShowOtpForm(true);
      setEmail(savedEmail);
    }
  }, []);

  const handleRegister = async (data) => {
    try {
      setLoading(true);
      const response = await register(data);
      if (response.success) {
        toast.success(response.message);
        setShowOtpForm(true);
        setEmail(data.email);
        localStorage.setItem("register_step", "otp");
        localStorage.setItem("register_email", data.email);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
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
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "OTP verification failed");
    }
  };

  const handleChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      const otpValue = newOtp.join("");
      handleVerifyOtp(otpValue);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const fields = [
    { name: "username", label: "Username", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "password", label: "Password", type: "password", required: true },
  ];

  return (
    <div className="bg-white p-8 rounded-lg w-full max-w-md">
      {!showOtpForm ? (
        <>
          <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
          <Form
            fields={fields}
            onSubmit={handleRegister}
            buttonLabel={loading ? "Registering..." : "Register"}
            disabled={loading}
          />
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
                onChange={(e) => handleChange(index, e.target.value)}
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

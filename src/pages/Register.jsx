import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Swal from "sweetalert2";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUser,
  FaPhone,
  FaImage,
  FaGoogle,
} from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext";

const countryCodes = [
  { code: "+91", label: "India (+91)" },
  { code: "+1", label: "United States (+1)" },
  { code: "+44", label: "United Kingdom (+44)" },
  { code: "+61", label: "Australia (+61)" },
  { code: "+971", label: "UAE (+971)" },
];

const Signup = () => {
  const navigate = useNavigate();
  const { signUpWithEmail, signInWithGoogle } = useContext(AuthContext);

  const text = {
    title: "Sign Up",
    heading: "Create an Account",
    name: "Full Name",
    imageUrl: "Profile Image URL (optional)",
    email: "Email",
    countryCode: "Country Code",
    phoneNumber: "Phone Number",
    password: "Password",
    confirmPassword: "Confirm Password",
    signup: "Sign Up",
    haveAccount: "Already have an account?",
    login: "Login",
    success: "Account created successfully",
    failed: "Sign Up Failed",
    invalidEmail: "Please enter a valid email address.",
    emptyPassword: "Please enter your password.",
    passwordMismatch: "Passwords do not match.",
    shortPassword: "Password should be at least 6 characters.",
    emptyName: "Please enter your name.",
    emptyPhone: "Please enter your phone number.",
    backHome: "Back Home",
    or: "OR",
    googleSignup: "Continue with Google",
  };

  const [formData, setFormData] = useState({
    name: "",
    imageUrl: "",
    email: "",
    countryCode: "+91",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const {
      name,
      imageUrl,
      email,
      countryCode,
      phoneNumber,
      password,
      confirmPassword,
    } = formData;

    if (!name.trim()) {
      Swal.fire({ icon: "error", title: text.failed, text: text.emptyName });
      return;
    }

    if (!validateEmail(email)) {
      Swal.fire({ icon: "error", title: text.failed, text: text.invalidEmail });
      return;
    }

    if (!phoneNumber.trim()) {
      Swal.fire({ icon: "error", title: text.failed, text: text.emptyPhone });
      return;
    }

    if (!password) {
      Swal.fire({
        icon: "error",
        title: text.failed,
        text: text.emptyPassword,
      });
      return;
    }

    if (password.length < 6) {
      Swal.fire({
        icon: "error",
        title: text.failed,
        text: text.shortPassword,
      });
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire({
        icon: "error",
        title: text.failed,
        text: text.passwordMismatch,
      });
      return;
    }

    try {
      const fullPhone = `${countryCode}${phoneNumber}`;
      await signUpWithEmail(email, password, {
        name,
        imageUrl,
        phone: fullPhone,
        countryCode,
      });
      Swal.fire({ icon: "success", title: text.success });
      navigate("/profile");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: text.failed,
        text: error.message,
      });
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await signInWithGoogle();
      Swal.fire({ icon: "success", title: "Signed up with Google" });
      navigate("/profile");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Google Sign Up Failed",
        text: error.message,
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>{text.title}</title>
      </Helmet>

      <div className="absolute top-4 left-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg 
          bg-slate-900/70 text-slate-200 border border-slate-700 
          text-sm hover:bg-slate-800 transition"
        >
          <FiHome className="text-lg" />
          {text.backHome}
        </Link>
      </div>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-xl p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-100">
              {text.heading}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                name="name"
                type="text"
                placeholder={text.name}
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-slate-800 text-slate-200 
                border border-slate-700 rounded-lg focus:ring-2 
                focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <div className="relative">
              <FaImage className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                name="imageUrl"
                type="url"
                placeholder={text.imageUrl}
                value={formData.imageUrl}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-slate-800 text-slate-200 
                border border-slate-700 rounded-lg focus:ring-2 
                focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                name="email"
                type="email"
                placeholder={text.email}
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-slate-800 text-slate-200 
                border border-slate-700 rounded-lg focus:ring-2 
                focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <div className="flex gap-2">
              <div className="w-28">
                <label className="block text-[11px] text-slate-400 mb-1">
                  {text.countryCode}
                </label>
                <select
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleChange}
                  className="w-full bg-slate-800 text-slate-200 border border-slate-700 rounded-lg py-2 px-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                >
                  {countryCodes.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 relative">
                <FaPhone className="absolute left-3 top-[26px] -translate-y-1/2 text-slate-400" />
                <label className="block text-[11px] text-slate-400 mb-1">
                  {text.phoneNumber}
                </label>
                <input
                  name="phoneNumber"
                  type="tel"
                  placeholder={text.phoneNumber}
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-800 text-slate-200 
                  border border-slate-700 rounded-lg focus:ring-2 
                  focus:ring-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder={text.password}
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-10 pr-10 py-3 bg-slate-800 text-slate-200 
                border border-slate-700 rounded-lg focus:ring-2 
                focus:ring-sky-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder={text.confirmPassword}
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full pl-10 pr-10 py-3 bg-slate-800 text-slate-200 
                border border-slate-700 rounded-lg focus:ring-2 
                focus:ring-sky-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showConfirm ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-500 text-white py-3 
              rounded-lg transition font-semibold"
            >
              {text.signup}
            </button>
          </form>

          {/* OR separator */}
          <div className="flex items-center my-5">
            <hr className="flex-grow border-slate-700" />
            <span className="mx-3 text-sm text-slate-400">{text.or}</span>
            <hr className="flex-grow border-slate-700" />
          </div>

          {/* Google Signup Button */}
          <button
            type="button"
            onClick={handleGoogleSignup}
            className="w-full flex items-center justify-center gap-3 border 
            border-slate-600 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 
            transition text-slate-100"
          >
            <FaGoogle className="text-red-400" />
            <span>{text.googleSignup}</span>
          </button>

          <p className="text-center text-sm text-slate-400 mt-6">
            {text.haveAccount}{" "}
            <Link to="/login" className="text-sky-400 hover:underline">
              {text.login}
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Signup;

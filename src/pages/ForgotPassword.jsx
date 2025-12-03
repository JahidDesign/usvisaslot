import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Swal from "sweetalert2";
import { FaEnvelope } from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext";

const ForgotPassword = () => {
  const { resetPassword } = useContext(AuthContext); 
  const [email, setEmail] = useState("");

  const text = {
    title: "Forgot Password",
    heading: "Reset Your Password",
    description:
      "Enter your registered email address and we will send you a password reset link.",
    email: "Email",
    sendLink: "Send Reset Link",
    backToLogin: "Back to Login",
    success: "Password reset email sent. Please check your inbox.",
    failed: "Failed to send reset email.",
    invalidEmail: "Please enter a valid email address.",
    backHome: "Back Home",
  };

  const validateEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      Swal.fire({
        icon: "error",
        title: text.failed,
        text: text.invalidEmail,
      });
      return;
    }

    try {
      await resetPassword(email);
      Swal.fire({
        icon: "success",
        title: "Success",
        text: text.success,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: text.failed,
        text: error.message,
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>{text.title}</title>
      </Helmet>

      {/* Back Home Button */}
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
            <p className="mt-2 text-sm text-slate-400">
              {text.description}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                placeholder={text.email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-800 text-slate-200 
                border border-slate-700 rounded-lg focus:ring-2 
                focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-500 text-white py-3 
              rounded-lg transition font-semibold"
            >
              {text.sendLink}
            </button>
          </form>

          <p className="text-center text-sm text-slate-400 mt-6">
            <Link to="/login" className="text-sky-400 hover:underline">
              {text.backToLogin}
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;

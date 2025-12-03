import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Swal from "sweetalert2";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { signInWithEmail, signInWithGoogle } = useContext(AuthContext);

  const text = {
    title: "Login",
    welcome: "Welcome Back",
    email: "Email",
    password: "Password",
    login: "Login",
    or: "OR",
    google: "Login with Google",
    noAccount: "Don't have an account?",
    register: "Register",
    success: "Login Successful",
    failed: "Login Failed",
    googleFailed: "Google Sign-In Failed",
    invalidEmail: "Please enter a valid email address.",
    emptyPassword: "Please enter your password.",
    backHome: "Back Home",
    forgotPassword: "Forgot password?",
  };

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!validateEmail(email)) {
      Swal.fire({ icon: "error", title: text.failed, text: text.invalidEmail });
      return;
    }

    if (!password) {
      Swal.fire({ icon: "error", title: text.failed, text: text.emptyPassword });
      return;
    }

    try {
      await signInWithEmail(email, password);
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

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      navigate("/profile");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: text.googleFailed,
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
            <h2 className="text-2xl font-bold text-slate-100">{text.welcome}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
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

            {/* Password */}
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

            {/* Forgot Password Link */}
            <div className="flex justify-end -mt-2">
              <Link
                to="/forgot-password"
                className="text-xs text-sky-400 hover:underline"
              >
                {text.forgotPassword}
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-500 text-white py-3 
              rounded-lg transition font-semibold"
            >
              {text.login}
            </button>
          </form>

          {/* OR separator */}
          <div className="flex items-center my-6">
            <hr className="flex-grow border-slate-700" />
            <span className="mx-3 text-sm text-slate-400">{text.or}</span>
            <hr className="flex-grow border-slate-700" />
          </div>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 border 
            border-slate-600 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 
            transition text-slate-200"
          >
            <img
              src="https://img.icons8.com/color/16/000000/google-logo.png"
              alt="Google"
            />
            <span>{text.google}</span>
          </button>

          {/* Register Link */}
          <p className="text-center text-sm text-slate-400 mt-6">
            {text.noAccount}{" "}
            <Link to="/signup" className="text-sky-400 hover:underline">
              {text.register}
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;

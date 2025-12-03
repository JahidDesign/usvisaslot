import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FiHome, FiZap } from "react-icons/fi";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>404 • Page Not Found</title>
        <meta
          name="description"
          content="The page you are looking for does not exist or has been moved."
        />
      </Helmet>

      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-emerald-400 text-slate-950 shadow-lg">
              <FiZap className="text-2xl" />
            </div>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 mb-2">
            US Visa Slot Snatcher v3
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold mb-3 bg-gradient-to-r from-sky-400 to-pink-400 bg-clip-text text-transparent">
            404
          </h1>

          <h2 className="text-lg md:text-xl font-semibold mb-2">
            Page Not Found
          </h2>

          <p className="text-sm text-slate-400 mb-8">
            The page you’re trying to reach doesn’t exist, has been moved, or never
            had any slots to begin with. Let’s get you back to a safe route.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-sky-400 transition"
            >
              <FiHome className="text-base" />
              Back to Home
            </Link>

            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition"
            >
              View Dashboard
            </Link>
          </div>

          <p className="mt-6 text-[11px] text-slate-500">
            If you believe this is an error, double-check the URL or navigate using
            the menu.
          </p>
        </div>
      </div>
    </>
  );
};

export default NotFound;

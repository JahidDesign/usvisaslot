import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiLogOut, FiZap } from "react-icons/fi";
import { FaTelegramPlane } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Dashboard" },
    { to: "/about", label: "About" },
    { to: "/help", label: "Help" },
  ];

  const isActive = (path) =>
    location.pathname === path
      ? "text-sky-400 font-semibold"
      : "text-slate-300 hover:text-sky-300";

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
  };

  const displayName =
    user?.displayName || user?.email?.split("@")[0] || "User";

  return (
    <header className="sticky top-0 z-50">
      {/* Top strip */}
      <div className="bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 h-9 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-slate-300">
          <div className="flex items-center gap-2 min-w-0">
            <FiZap className="text-emerald-400 shrink-0" />
            <span className="hidden sm:inline truncate">
              1.8s Auto-Booking UI Concept • Multi-Account Dashboard
            </span>
            <span className="sm:hidden truncate">
              1.8s UI Concept • Multi-Account
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline text-sky-300 font-medium truncate">
              24×7 VIP Telegram Support • 100% Slot or Money Back
            </span>
            <a
              href="#"
              className="inline-flex items-center gap-1 rounded-full border border-sky-500/60 bg-sky-500/10 px-2.5 py-1 text-[10px] font-semibold text-sky-300 hover:bg-sky-500/20"
            >
              <FaTelegramPlane className="text-xs" />
              <span className="hidden xs:inline">Join VIP Telegram</span>
              <span className="xs:hidden">VIP</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-slate-950/95 border-b border-slate-800 backdrop-blur">
        <nav className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          {/* Main bar */}
          <div className="flex h-16 items-center justify-between">
            {/* Logo / Brand */}
            <Link to="/" className="flex items-center gap-2 min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 via-indigo-500 to-emerald-400 text-xs font-bold text-slate-950 shadow-lg shrink-0">
                <FiZap className="text-base" />
              </div>
              <div className="hidden xs:block">
                <p className="text-sm font-bold text-slate-50 tracking-wide truncate max-w-[160px] sm:max-w-none">
                  US Visa Slot Snatcher v3
                </p>
                <p className="text-[11px] text-slate-400 leading-tight truncate max-w-[190px] sm:max-w-none">
                  India 2025–2026 • Nuclear Version UI
                </p>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6 text-sm">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} className={isActive(link.to)}>
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Auth / User */}
            <div className="hidden md:flex items-center gap-4 text-sm">
              {user ? (
                <>
                  <div className="text-right max-w-[180px]">
                    <p className="truncate text-slate-50 font-medium text-sm">
                      {displayName}
                    </p>
                    <p className="truncate text-slate-400 text-[11px]">
                      {user.email}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-500/70 bg-red-500/90 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-red-600 hover:border-red-600 transition"
                  >
                    <FiLogOut className="text-xs" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className={isActive("/login")}>
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="inline-flex items-center rounded-full bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow-sm hover:bg-sky-400 transition"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button (always visible on small screens) */}
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-200 md:hidden"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <FiX className="h-6 w-6" />
              ) : (
                <FiMenu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile panel */}
          {mobileOpen && (
            <div className="md:hidden border-t border-slate-800 pb-3 bg-slate-950">
              <div className="pt-3 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm ${isActive(
                      link.to
                    )}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-3 border-t border-slate-800 pt-3">
                {user ? (
                  <>
                    <div className="px-3 mb-2">
                      <p className="text-sm font-medium text-slate-50">
                        {displayName}
                      </p>
                      <p className="text-xs text-slate-400">{user.email}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded-full border border-red-500/70 bg-red-500/90 px-4 py-2 text-xs font-semibold text-white hover:bg-red-600 hover:border-red-600 transition"
                    >
                      <FiLogOut className="text-xs" />
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 px-3">
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm text-slate-200 hover:text-sky-300"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-full bg-sky-500 px-3 py-2 text-center text-xs font-semibold text-slate-950 hover:bg-sky-400"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

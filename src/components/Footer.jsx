import React from "react";
import { FiZap } from "react-icons/fi";
import { FaFacebookF, FaYoutube, FaInstagram, FaTelegramPlane } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo + Short Description */}
        <div>
          <a href="/" className="flex items-center gap-2 mb-3">
            <img
              src="/logo.png" 
              alt="US Visa Slot Snatcher Logo"
              className="h-10"
            />
            <span className="font-semibold text-slate-100 text-lg">
              Slot Snatcher v3
            </span>
          </a>

          <p className="text-sm text-slate-400 leading-relaxed">
            High-speed US visa slot tracking UI concept for India.
            Multi-account, smart city priority, and ultra-fast dashboard design.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h3 className="text-slate-100 text-sm font-semibold mb-4 uppercase tracking-wide">
            Product
          </h3>

          <ul className="space-y-2 text-sm">
            <li><a href="/overview" className="hover:text-sky-400">Overview</a></li>
            <li><a href="/features" className="hover:text-sky-400">Features</a></li>
            <li><a href="/dashboard" className="hover:text-sky-400">Live Dashboard</a></li>
            <li><a href="/languages" className="hover:text-sky-400">Language Support</a></li>
            <li><a href="/updates" className="hover:text-sky-400">Updates</a></li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h3 className="text-slate-100 text-sm font-semibold mb-4 uppercase tracking-wide">
            Support
          </h3>

          <ul className="space-y-2 text-sm">
            <li><a href="/faq" className="hover:text-sky-400">FAQ</a></li>
            <li><a href="/guide" className="hover:text-sky-400">Setup Guide</a></li>
            <li><a href="/contact" className="hover:text-sky-400">Contact</a></li>
            <li><a href="/terms" className="hover:text-sky-400">Terms & Conditions</a></li>
            <li><a href="/privacy" className="hover:text-sky-400">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-slate-100 text-sm font-semibold mb-4 uppercase tracking-wide">
            Follow Us
          </h3>

          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-blue-500 transition"
            >
              <FaFacebookF size={20} />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-pink-500 transition"
            >
              <FaInstagram size={20} />
            </a>

            <a
              href="https://youtube.com/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-red-500 transition"
            >
              <FaYoutube size={20} />
            </a>

            <a
              href="https://t.me/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-sky-400 transition"
            >
              <FaTelegramPlane size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 text-center">
          <p className="text-[11px] md:text-xs flex items-center justify-center gap-2 flex-wrap text-slate-400">
            <span className="flex items-center gap-1">
              <FiZap className="text-emerald-400 text-sm" />
              <span>US Visa Slot Snatcher v3 • {year}</span>
            </span>

            <span className="text-slate-600 hidden md:inline">•</span>

            <span>1.8s UI Concept • Multi-Account Dashboard</span>

            <span className="text-slate-600 hidden md:inline">•</span>

            <span className="font-medium text-sky-300">
              24×7 VIP Telegram Support • 100% Slot or Money Back
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

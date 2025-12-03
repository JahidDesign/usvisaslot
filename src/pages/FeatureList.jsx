import React from "react";
import { FiZap, FiBell, FiGlobe, FiClock, FiSettings } from "react-icons/fi";
import { FaUsers, FaCity, FaRobot } from "react-icons/fa";

const featureData = [
  {
    icon: <FiZap className="text-pink-500 text-2xl" />,
    title: "Full Auto-Booking",
    detail: "1–2 second end-to-end booking (concept flow).",
  },
  {
    icon: <FaUsers className="text-emerald-400 text-2xl" />,
    title: "Multi-Account (up to 50)",
    detail: "Run all family and friends accounts in parallel.",
  },
  {
    icon: <FaCity className="text-sky-400 text-2xl" />,
    title: "Smart City Priority",
    detail: "Mumbai → Delhi → Hyderabad → Chennai → Kolkata.",
  },
  {
    icon: <FiSettings className="text-amber-300 text-2xl" />,
    title: "Target Date Setting",
    detail: `Rules like: “Book anything before 30 Jun 2026”.`,
  },
  {
    icon: <FiClock className="text-indigo-300 text-2xl" />,
    title: "24×7 Background Running",
    detail: "Designed to keep scanning even if Chrome is minimized.",
  },
  {
    icon: <FiBell className="text-rose-400 text-2xl" />,
    title: "Instant WhatsApp + Sound Alert",
    detail: "Know the exact second a slot is booked.",
  },
  {
    icon: <FaRobot className="text-fuchsia-400 text-2xl" />,
    title: "Auto Captcha Solving",
    detail: "Concept integration with 2Captcha / Anti-Captcha.",
  },
  {
    icon: <FiGlobe className="text-teal-300 text-2xl" />,
    title: "Hindi + English + Gujarati + Telugu",
    detail: "Multi-language labels for family members.",
  },
];

const FeatureList = () => {
  return (
    <section className="py-16 px-4 bg-slate-950 text-slate-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-sky-400 to-pink-400 bg-clip-text text-transparent">
          Complete Feature List
        </h2>
        <p className="text-center text-sm text-slate-400 mb-10">
          US Visa Slot Snatcher v3 • 2025–2026 Nuclear Version UI Concept
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureData.map((item, idx) => (
            <div
              key={idx}
              className="h-full rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg hover:shadow-xl hover:-translate-y-1 transition"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900">
                  {item.icon}
                </div>
                <h3 className="text-sm font-semibold leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-[10px] text-center text-slate-500 max-w-3xl mx-auto">
          This is a product and UI concept only. Any real implementation must follow
          all applicable laws, website terms of use, and platform policies.
        </p>
      </div>
    </section>
  );
};

export default FeatureList;

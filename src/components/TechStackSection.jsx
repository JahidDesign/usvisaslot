import React from "react";
import { FiCpu, FiCode, FiZap, FiShield, FiBell, FiDatabase, FiCloud } from "react-icons/fi";

const TechStackSection = () => {
  const stack = [
    {
      layer: "Extension Standard",
      tech: "Manifest V3",
      reason: "Required by Chrome — secure & performance optimized",
      icon: <FiShield className="text-sky-400 text-xl" />,
    },
    {
      layer: "Language",
      tech: "Pure JavaScript (ES6+)",
      reason: "Fastest execution, minimal footprint",
      icon: <FiCode className="text-emerald-400 text-xl" />,
    },
    {
      layer: "UI Framework",
      tech: "HTML + Tailwind CSS + Alpine.js",
      reason: "<60 KB total UI footprint, blazing fast rendering",
      icon: <FiCpu className="text-pink-400 text-xl" />,
    },
    {
      layer: "DOM Detection",
      tech: "MutationObserver + setInterval",
      reason: "Slot detection in under 200 ms",
      icon: <FiZap className="text-yellow-400 text-xl" />,
    },
    {
      layer: "Clicking Engine",
      tech: "chrome.scripting.executeScript",
      reason: "Undetectable by CGI — runs inside browser context",
      icon: <FiCode className="text-violet-400 text-xl" />,
    },
    {
      layer: "Captcha Solving",
      tech: "2Captcha API / Anti-Captcha",
      reason: "600–900 ms solve time (fastest in industry)",
      icon: <FiShield className="text-red-400 text-xl" />,
    },
    {
      layer: "Notifications",
      tech: "Firebase FCM + CallMeBot WhatsApp",
      reason: "Instant alerts • Free • Works in background",
      icon: <FiBell className="text-lime-400 text-xl" />,
    },
    {
      layer: "Storage",
      tech: "chrome.storage.local (encrypted)",
      reason: "Secure credentials storage inside browser sandbox",
      icon: <FiDatabase className="text-orange-400 text-xl" />,
    },
    {
      layer: "Updates",
      tech: "Chrome Web Store + Private CDN",
      reason: "Auto-updates for life • Break-proof layout handling",
      icon: <FiCloud className="text-cyan-400 text-xl" />,
    },
  ];

  return (
    <section className="py-16 px-5 bg-slate-950 text-slate-50">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-sky-400 to-pink-400 bg-clip-text text-transparent">
          Tech Stack (2025–2026 Fastest + Undetectable)
        </h2>

        <p className="text-center text-slate-400 text-sm max-w-3xl mx-auto mb-10">
          The engineering behind a <span className="text-emerald-400 font-semibold">1.8-second auto-booking engine</span> —
          built for speed, stability & ultra-low detection footprint.
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {stack.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 hover:border-sky-500/40 transition shadow-lg"
            >
              <div className="flex items-center gap-3 mb-2">
                {item.icon}
                <h3 className="text-lg font-semibold text-slate-100">{item.layer}</h3>
              </div>

              <p className="text-sky-300 font-medium text-sm">{item.tech}</p>
              <p className="text-slate-400 text-sm mt-1">{item.reason}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] text-slate-500 mt-8">
          This section describes a conceptual engineering design — not an actual deployed automation tool.
        </p>
      </div>
    </section>
  );
};

export default TechStackSection;

import React from "react";
import { FiZap, FiSmartphone, FiUsers, FiTrendingUp } from "react-icons/fi";
import { FaFlag } from "react-icons/fa";
import USVisaSlotSnatcherPopup from "./USVisaSlotSnatcherPopup";

const UIDesignSection = () => {
  return (
    <section className="py-16 px-4 bg-slate-950 text-slate-50">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            <FiZap className="text-emerald-400" />
            UI Design • Exact Popup Look
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold bg-gradient-to-r from-sky-400 to-pink-400 bg-clip-text text-transparent">
            UI Design (Exact Look – Proven to Convert 10x)
          </h2>
          <p className="mt-3 text-sm text-slate-400 max-w-2xl mx-auto">
            Compact 320×550 Indian-style popup layout optimized for clarity,
            urgency, and high conversion while monitoring and booking US visa slots.
          </p>
        </div>

        {/* Layout: Popup Preview + Breakdown */}
        <div className="grid gap-10 md:grid-cols-[auto,minmax(0,1fr)] items-start">
          {/* Popup Preview */}
          <div className="flex justify-center">
            <div className="rounded-[26px] border border-slate-800 bg-slate-900/80 p-3 shadow-2xl">
              {/* exact popup component */}
              <USVisaSlotSnatcherPopup />
            </div>
          </div>

          {/* Textual breakdown */}
          <div className="space-y-6 text-sm">
            <div className="flex items-start gap-3">
              <FiSmartphone className="mt-1 text-sky-400 text-lg" />
              <div>
                <h3 className="font-semibold text-slate-100">
                  Main Popup (320 × 550 px)
                </h3>
                <p className="text-slate-300">
                  Mobile-style vertical layout designed to feel familiar and
                  focused. The header clearly states{" "}
                  <span className="font-medium">
                    “US VISA SLOT SNATCHER v3”
                  </span>{" "}
                  with the subline{" "}
                  <span className="font-medium">
                    “⚡ Books in 1.4 seconds • Made in India”
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaFlag className="mt-1 text-emerald-400 text-lg" />
              <div>
                <h3 className="font-semibold text-slate-100">
                  Clean Indian Visual Identity
                </h3>
                <p className="text-slate-300">
                  Status chip shows{" "}
                  <span className="text-red-400 font-medium">STOPPED</span> or{" "}
                  <span className="text-emerald-400 font-medium">RUNNING</span>{" "}
                  plus “Accounts Running: 12”. Top bar language toggles and
                  city/target info reflect real Indian visa use-cases.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiUsers className="mt-1 text-indigo-400 text-lg" />
              <div>
                <h3 className="font-semibold text-slate-100">
                  Live Accounts Panel
                </h3>
                <p className="text-slate-300">
                  Structured list shows each account like{" "}
                  <span className="font-mono text-slate-100">
                    rahul_1995@gmail.com → Mumbai 1st
                  </span>{" "}
                  with target rule (“Before 15 May 2026”) and status lines:
                  <br />
                  • <span className="text-emerald-400">✅ BOOKED</span> →
                  21 Feb 2026 09:30 AM
                  <br />
                  • Scanning every 0.9 sec...
                  <br />• Found slot → Booking now...
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiZap className="mt-1 text-pink-400 text-lg" />
              <div>
                <h3 className="font-semibold text-slate-100">
                  Conversion-Focused Controls
                </h3>
                <p className="text-slate-300">
                  One-click actions at the top and bottom:
                  <br />
                  • <span className="font-medium">[ + ADD ACCOUNT ]</span> and{" "}
                  <span className="font-medium">[ ⚙ Settings ]</span> for quick setup
                  <br />
                  • <span className="font-medium">[ ▶ START ALL ]</span> and{" "}
                  <span className="font-medium">[ ⏸ PAUSE ALL ]</span> as primary
                  CTA buttons
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiTrendingUp className="mt-1 text-amber-300 text-lg" />
              <div>
                <h3 className="font-semibold text-slate-100">
                  Trust & Support Bar
                </h3>
                <p className="text-slate-300">
                  Bottom fixed bar reinforces trust and urgency:
                  <br />
                  <span className="font-medium text-sky-300">
                    “24×7 VIP Telegram Support • 100% Slot or Money Back”
                  </span>
                  <br />
                  This line is always visible, acting as a persistent guarantee and
                  support hook.
                </p>
              </div>
            </div>

            <p className="text-[11px] text-slate-500">
              Note: This represents a UI/UX concept for a Chrome extension popup.
              Any real automation must comply with laws, website terms of use, and
              platform policies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UIDesignSection;

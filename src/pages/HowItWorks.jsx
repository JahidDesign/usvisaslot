import React from "react";
import { FiLock, FiClock, FiEye, FiBell, FiPlay } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const steps = [
  {
    step: 1,
    title: "Secure Account Setup",
    detail: "User adds UID, password, and security answer. All fields are stored in encrypted form (concept).",
    icon: <FiLock className="text-emerald-400 text-lg" />,
  },
  {
    step: 2,
    title: "Background Auto Login",
    detail: "Extension logs in automatically in the background so you don’t need the page open manually.",
    icon: <FiPlay className="text-sky-400 text-lg" />,
  },
  {
    step: 3,
    title: "24×7 Session Keep-Alive",
    detail: "Session is kept alive continuously to avoid repeated logins and missed availability windows.",
    icon: <FiClock className="text-amber-300 text-lg" />,
  },
  {
    step: 4,
    title: "High-Frequency Calendar Checks",
    detail: `Every ~800–1200 ms it navigates: “Reschedule Appointment” → “View Calendar” to refresh availability (conceptual behavior).`,
    icon: <FiClock className="text-pink-400 text-lg" />,
  },
  {
    step: 5,
    title: "Instant Slot Detection",
    detail: "MutationObserver-style logic detects the exact moment any calendar date turns green / available.",
    icon: <FiEye className="text-indigo-300 text-lg" />,
  },
  {
    step: 6,
    title: "Auto-Pick Best Slot",
    detail: "Automatically clicks the earliest available date and then the earliest available time slot.",
    icon: <FiPlay className="text-emerald-300 text-lg" />,
  },
  {
    step: 7,
    title: "One-Click Confirmation Flow",
    detail: "Runs through the flow: Continue → Confirm → Done, finalizing the booking as fast as possible.",
    icon: <FiLock className="text-sky-300 text-lg" />,
  },
  {
    step: 8,
    title: "Instant Alerts",
    detail: `Plays a loud alarm and fires a WhatsApp-style message like: “SLOT BOOKED – 18 Feb 2026 Mumbai”.`,
    icon: <FaWhatsapp className="text-green-400 text-lg" />,
  },
  {
    step: 9,
    title: "Next Accounts Handling",
    detail: "Can either stop or continue scanning other linked accounts, depending on your configuration.",
    icon: <FiPlay className="text-rose-400 text-lg" />,
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 px-4 bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-sky-400 to-pink-400 bg-clip-text text-transparent">
          Exact Working (Concept Flow)
        </h2>
        <p className="text-center text-sm text-slate-400 mb-10">
          US Visa Slot Snatcher v3 • Designed as a 1.8 second end-to-end booking UI concept.
        </p>

        <ol className="space-y-4">
          {steps.map((item) => (
            <li
              key={item.step}
              className="flex gap-4 items-start bg-slate-900/70 border border-slate-800 rounded-2xl p-4 md:p-5 shadow-lg"
            >
              <div className="flex flex-col items-center mr-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 border border-slate-700 text-xs font-semibold">
                  {item.step}
                </div>
                {item.step !== steps.length && (
                  <div className="flex-1 w-px bg-slate-700 mt-1 mb-[-10px] hidden md:block" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span>{item.icon}</span>
                  <h3 className="text-sm md:text-base font-semibold">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs md:text-sm text-slate-300">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 text-center text-xs text-slate-400">
          Total time from slot detection to confirmation in this concept:{" "}
          <span className="font-semibold text-emerald-400">
            approximately 1.2–1.8 seconds.
          </span>
          <br />
          <span className="text-[10px] text-slate-500">
            This describes a conceptual automation flow. Any real implementation must
            fully comply with laws, website terms of use, and platform policies.
          </span>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

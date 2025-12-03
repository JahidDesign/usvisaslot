import React from "react";
import { FiTarget, FiZap } from "react-icons/fi";

const PurposeSection = () => {
  return (
    <section className="py-16 px-4 bg-slate-950 text-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 via-indigo-500 to-emerald-400 text-slate-950 shadow-lg">
            <FiZap className="text-lg" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Purpose of the Extension
          </span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-sky-400 to-pink-400 bg-clip-text text-transparent">
          US Visa India Auto-Booker (2025–2026 Nuclear Version)
        </h2>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 md:p-6 shadow-xl">
          <p className="text-sm md:text-base text-slate-200 leading-relaxed mb-4">
            The core purpose of this concept extension is to automatically grab any
            newly opened US visa interview slot in India on{" "}
            <span className="font-semibold text-sky-300">ustraveldocs.com</span>{" "}
            the split-second it appears — even when the official wait time shows{" "}
            <span className="font-semibold">600+ days</span> — and confirm the
            booking before anyone else can manually click it.
          </p>

          <div className="mt-3 flex items-start gap-3 text-xs md:text-sm text-slate-400">
            <FiTarget className="mt-[2px] text-emerald-400" />
            <p>
              In other words, it is designed as a{" "}
              <span className="text-emerald-300 font-medium">
                sub-2 second, end-to-end auto-booking UI concept
              </span>{" "}
              focusing on speed, clarity, and multi-account control for US visa slots
              in India.
            </p>
          </div>

          <p className="mt-4 text-[11px] text-slate-500">
            Disclaimer: This describes a conceptual Chrome extension/UX. Any real
            implementation must strictly follow all applicable laws, website terms of
            use, and platform policies.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PurposeSection;

import React, { useState } from "react";

const USVisaSlotSnatcherPopup = () => {
  const [isRunning, setIsRunning] = useState(false);

  const accounts = [
    {
      id: 1,
      email: "rahul_1995@gmail.com",
      city: "Mumbai",
      priority: "1st",
      target: "Before 15 May 2026",
      status: "✅ BOOKED → 21 Feb 2026 09:30 AM",
      booked: true,
    },
    {
      id: 2,
      email: "priya.patel@yahoo.com",
      city: "Delhi",
      priority: "2nd",
      target: "Before 30 Jun 2026",
      status: "Scanning every 0.9 sec...",
      booked: false,
    },
    {
      id: 3,
      email: "akash_shah@hotmail.com",
      city: "Hyderabad",
      priority: "3rd",
      target: "ASAP",
      status: "Found slot → Booking now...",
      booked: false,
    },
  ];

  return (
    <div className="w-[320px] h-[550px] max-w-full bg-slate-900 text-slate-50 rounded-2xl shadow-xl overflow-hidden flex flex-col border border-slate-800">
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
        <div className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-100 flex items-center gap-2">
          <span className="text-lg">🛂</span>
          <span>US VISA SLOT SNATCHER v3</span>
        </div>
        <div className="text-[11px] text-slate-100/90 mt-1 flex items-center gap-2">
          <span className="text-base">⚡</span>
          <span>Books in 1.4 seconds • Made in India</span>
        </div>
      </div>

      {/* Status + Controls */}
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/40">
        <div className="flex items-center justify-between mb-2">
          <span
            className={`px-2 py-[2px] rounded-full text-[11px] font-semibold flex items-center gap-1 ${
              isRunning
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/40"
                : "bg-red-500/10 text-red-400 border border-red-500/40"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isRunning ? "bg-emerald-400" : "bg-red-400"
              }`}
            />
            {isRunning ? "RUNNING" : "STOPPED"}
          </span>
          <div className="text-[11px] text-slate-300">
            Accounts Running:{" "}
            <span className="font-semibold">
              {isRunning ? accounts.length : 0}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex-1 text-[11px] py-1.5 rounded-lg border border-slate-700 bg-slate-800/60">
            ＋ ADD ACCOUNT
          </button>
          <button className="px-3 text-[11px] py-1.5 rounded-lg border border-slate-700 bg-slate-900/80">
            ⚙ Settings
          </button>
        </div>
      </div>

      {/* Live Accounts */}
      <div className="px-4 pt-3 pb-1 text-[11px] text-slate-300">
        <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-1">
          ─ LIVE ACCOUNTS ─
        </div>
      </div>

      <div className="px-3 flex-1 overflow-auto pb-3">
        <div className="space-y-2">
          {accounts.map((acc) => (
            <div
              key={acc.id}
              className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-[11px]"
            >
              <div className="flex justify-between">
                <div className="font-medium text-slate-100 truncate max-w-[65%]">
                  {acc.id}. {acc.email}
                </div>
                <div className="text-sky-300 text-[11px] whitespace-nowrap">
                  → {acc.city} {acc.priority}
                </div>
              </div>
              <div className="text-slate-400 mt-[2px]">
                Target: <span className="text-slate-200">{acc.target}</span>
              </div>
              <div className="mt-1 text-[11px] text-slate-200">
                {acc.status}
              </div>
              {acc.booked && (
                <div className="text-[10px] text-emerald-400 mt-[2px]">
                  Slot locked • 21 Feb 2026 • 09:30 AM
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom controls */}
      <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/70">
        <div className="flex items-center gap-2 mb-2">
          <button
            onClick={() => setIsRunning(true)}
            className="flex-1 py-1.5 rounded-lg text-[12px] font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-sm"
          >
            ▶ START ALL
          </button>
          <button
            onClick={() => setIsRunning(false)}
            className="flex-1 py-1.5 rounded-lg text-[12px] font-semibold bg-amber-400 hover:bg-amber-300 text-slate-900 shadow-sm"
          >
            ⏸ PAUSE ALL
          </button>
        </div>

        <div className="text-[10px] text-center text-slate-400 border-t border-slate-800 pt-1.5">
          24×7 VIP Telegram Support • 100% Slot or Money Back
        </div>
      </div>
    </div>
  );
};

export default USVisaSlotSnatcherPopup;

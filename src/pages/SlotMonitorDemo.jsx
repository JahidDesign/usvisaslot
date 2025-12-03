import React, { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const createId = () => Math.random().toString(36).slice(2, 10);

const createFakeSlotTime = () => {
  const date = new Date();
  return date.toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const SlotMonitorDemo = () => {
  const [accounts, setAccounts] = useState([]);
  const [globalRunning, setGlobalRunning] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formEmail, setFormEmail] = useState("");
  const [formCity, setFormCity] = useState("");
  const [formTarget, setFormTarget] = useState("");
  const [scanSpeed, setScanSpeed] = useState(4000);
  const [successRate, setSuccessRate] = useState(30);
  const [totalScans, setTotalScans] = useState(0);
  const [totalBookings, setTotalBookings] = useState(0);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [showMap, setShowMap] = useState(false);

  const SCAN_INTERVAL = scanSpeed;

  const runningCount = useMemo(
    () => accounts.filter((a) => a.status === "scanning").length,
    [accounts]
  );

  const bookedCount = useMemo(
    () => accounts.filter((a) => a.status === "booked").length,
    [accounts]
  );

  // Get current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toLocaleString(),
          });
          setLocationError(null);
        },
        (error) => {
          setLocationError(error.message);
        }
      );

      // Watch position for live updates
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toLocaleString(),
          });
        },
        (error) => {
          setLocationError(error.message);
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    } else {
      setLocationError("Geolocation is not supported by your browser");
    }
  }, []);

  // Fake scanner effect
  useEffect(() => {
    if (!globalRunning || !accounts.length) return;

    const interval = setInterval(() => {
      setAccounts((prev) => {
        const scanning = prev.filter((a) => a.status === "scanning");
        if (!scanning.length) return prev;

        setTotalScans((s) => s + 1);

        if (Math.random() * 100 > successRate) return prev;

        const target = scanning[Math.floor(Math.random() * scanning.length)];
        const when = createFakeSlotTime();

        const updated = prev.map((acc) =>
          acc.id === target.id
            ? {
                ...acc,
                status: "booked",
                lastMessage: "✅ Slot successfully booked!",
                lastSlotTime: when,
                bookingCount: (acc.bookingCount || 0) + 1,
              }
            : acc
        );

        setTotalBookings((b) => b + 1);

        Swal.fire({
          icon: "success",
          title: "🎉 Slot Booked!",
          html: `<div class="text-sm"><strong>${target.email}</strong><br/>${when}</div>`,
          timer: 2500,
          showConfirmButton: false,
          timerProgressBar: true,
          position: "top-end",
          toast: true,
        });

        return updated;
      });
    }, SCAN_INTERVAL);

    return () => clearInterval(interval);
  }, [globalRunning, accounts.length, scanSpeed, successRate]);

  const openAddModal = () => {
    setFormEmail("");
    setFormCity("");
    setFormTarget("");
    setShowAddModal(true);
  };

  const handleAddAccountSubmit = () => {
    const email = formEmail.trim();
    const city = formCity.trim();
    const targetBefore = formTarget.trim();

    if (!email || !city || !targetBefore) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please fill all fields",
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }

    setAccounts((prev) => [
      ...prev,
      {
        id: createId(),
        email,
        city,
        targetBefore,
        status: globalRunning ? "scanning" : "stopped",
        lastMessage: globalRunning ? "🔍 Scanning for slots..." : "⏸ Stopped",
        lastSlotTime: null,
        bookingCount: 0,
        addedAt: new Date().toLocaleString(),
      },
    ]);

    setShowAddModal(false);

    Swal.fire({
      icon: "success",
      title: "Account Added!",
      text: `${email} is now being monitored`,
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const handleRemoveAccount = (id, email) => {
    Swal.fire({
      title: "Remove Account?",
      text: `Remove ${email} from monitoring?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Remove",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#ef4444",
    }).then((result) => {
      if (result.isConfirmed) {
        setAccounts((prev) => prev.filter((a) => a.id !== id));
        Swal.fire({
          icon: "success",
          title: "Removed!",
          timer: 1200,
          showConfirmButton: false,
        });
      }
    });
  };

  const handleResetAccount = (id) => {
    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === id
          ? {
              ...acc,
              status: globalRunning ? "scanning" : "stopped",
              lastMessage: globalRunning ? "🔍 Scanning for slots..." : "⏸ Stopped",
              lastSlotTime: null,
            }
          : acc
      )
    );
  };

  const handleStartAll = () => {
    if (!accounts.length) {
      Swal.fire({
        icon: "info",
        title: "No Accounts",
        text: "Add at least one account to start monitoring",
        timer: 1600,
        showConfirmButton: false,
      });
      return;
    }

    setGlobalRunning(true);
    setAccounts((prev) =>
      prev.map((acc) => ({
        ...acc,
        status: "scanning",
        lastMessage: "🔍 Scanning for slots...",
      }))
    );

    Swal.fire({
      icon: "success",
      title: "Monitoring Started!",
      text: "All accounts are now being monitored",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const handlePauseAll = () => {
    setGlobalRunning(false);
    setAccounts((prev) =>
      prev.map((acc) => ({
        ...acc,
        status: "stopped",
        lastMessage: "⏸ Monitoring paused",
      }))
    );

    Swal.fire({
      icon: "info",
      title: "Monitoring Paused",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const handleClearAll = () => {
    Swal.fire({
      title: "Clear All Data?",
      text: "This will remove all accounts and reset statistics",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Clear All",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#ef4444",
    }).then((result) => {
      if (result.isConfirmed) {
        setAccounts([]);
        setTotalScans(0);
        setTotalBookings(0);
        setGlobalRunning(false);
        Swal.fire({
          icon: "success",
          title: "Cleared!",
          timer: 1200,
          showConfirmButton: false,
        });
      }
    });
  };

  const successRatePercent =
    totalScans > 0 ? ((totalBookings / totalScans) * 100).toFixed(1) : 0;

  return (
    <>
      <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 text-slate-100">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="bg-slate-900/90 rounded-2xl shadow-lg shadow-black/40 p-6 mb-6 border border-slate-800">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-sky-400 bg-clip-text text-transparent">
                  Slot Monitor Pro
                </h1>
                <p className="text-sm text-slate-400 mt-1">
                  Automated appointment slot monitoring system • Demo Mode
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className={`px-4 py-2 rounded-full font-semibold text-sm shadow-md ${
                    globalRunning
                      ? "bg-emerald-500/90 text-slate-950 animate-pulse"
                      : "bg-rose-500/90 text-slate-50"
                  }`}
                >
                  {globalRunning ? "● LIVE" : "● STOPPED"}
                </div>
              </div>
            </div>

            {/* Location Info */}
            <div className="mt-4 pt-4 border-t border-slate-800">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="flex-1">
                  {currentLocation ? (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-emerald-400 font-semibold">
                          📍 Live Location:
                        </span>
                        <span className="text-slate-200">
                          {currentLocation.lat.toFixed(6)},{" "}
                          {currentLocation.lng.toFixed(6)}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">
                        Accuracy: ±{currentLocation.accuracy.toFixed(0)}m •
                        Updated: {currentLocation.timestamp}
                      </div>
                    </div>
                  ) : locationError ? (
                    <div className="text-sm text-rose-400">
                      ⚠️ Location Error: {locationError}
                    </div>
                  ) : (
                    <div className="text-sm text-slate-400">
                      📍 Getting location...
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setShowMap(!showMap)}
                  className="px-4 py-2 bg-sky-600 text-white rounded-lg text-sm font-semibold hover:bg-sky-500 transition-colors shadow-md"
                >
                  {showMap ? "Hide Map" : "Show Live Map"}
                </button>
              </div>
            </div>
          </div>

          {/* Live Map Section */}
          {showMap && currentLocation && (
            <div className="bg-slate-900/90 rounded-2xl shadow-lg shadow-black/40 p-6 mb-6 border border-slate-800">
              <h2 className="text-lg font-semibold text-slate-100 mb-4">
                🗺️ Live Location Map
              </h2>
              <div className="relative w-full h-96 bg-slate-900 rounded-xl overflow-hidden">
                <iframe
                  className="w-full h-full"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps/embed/v1/view?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&center=${currentLocation.lat},${currentLocation.lng}&zoom=15&maptype=roadmap`}
                />
                <div className="absolute top-4 left-4 bg-slate-900/90 px-4 py-2 rounded-lg shadow-lg border border-slate-700">
                  <div className="text-xs font-semibold text-slate-100">
                    Current Position
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    Lat: {currentLocation.lat.toFixed(6)}
                    <br />
                    Lng: {currentLocation.lng.toFixed(6)}
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="w-6 h-6 bg-red-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                    <div className="absolute inset-0 w-6 h-6 bg-red-500 rounded-full animate-ping opacity-75"></div>
                  </div>
                </div>
              </div>

              {/* Journey Tracking */}
              <div className="mt-4 p-4 bg-sky-950/60 rounded-lg border border-sky-800">
                <h3 className="text-sm font-semibold text-sky-300 mb-2">
                  📍 Journey Tracking
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div>
                    <div className="text-slate-400">Latitude</div>
                    <div className="font-semibold text-slate-100">
                      {currentLocation.lat.toFixed(6)}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Longitude</div>
                    <div className="font-semibold text-slate-100">
                      {currentLocation.lng.toFixed(6)}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Accuracy</div>
                    <div className="font-semibold text-slate-100">
                      ±{currentLocation.accuracy.toFixed(0)}m
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Last Update</div>
                    <div className="font-semibold text-slate-100">
                      {new Date().toLocaleTimeString()}
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-sky-900">
                  <a
                    href={`https://www.google.com/maps?q=${currentLocation.lat},${currentLocation.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 font-semibold"
                  >
                    🧭 Open in Google Maps
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-slate-900/90 rounded-xl shadow-md shadow-black/40 p-4 border border-slate-800">
              <div className="text-2xl font-bold text-indigo-400">
                {accounts.length}
              </div>
              <div className="text-xs text-slate-400 mt-1">Total Accounts</div>
            </div>

            <div className="bg-slate-900/90 rounded-xl shadow-md shadow-black/40 p-4 border border-slate-800">
              <div className="text-2xl font-bold text-emerald-400">
                {runningCount}
              </div>
              <div className="text-xs text-slate-400 mt-1">Scanning Now</div>
            </div>

            <div className="bg-slate-900/90 rounded-xl shadow-md shadow-black/40 p-4 border border-slate-800">
              <div className="text-2xl font-bold text-sky-400">
                {bookedCount}
              </div>
              <div className="text-xs text-slate-400 mt-1">Booked</div>
            </div>

            <div className="bg-slate-900/90 rounded-xl shadow-md shadow-black/40 p-4 border border-slate-800">
              <div className="text-2xl font-bold text-fuchsia-400">
                {totalScans}
              </div>
              <div className="text-xs text-slate-400 mt-1">Total Scans</div>
            </div>

            <div className="bg-slate-900/90 rounded-xl shadow-md shadow-black/40 p-4 border border-slate-800">
              <div className="text-2xl font-bold text-amber-400">
                {successRatePercent}%
              </div>
              <div className="text-xs text-slate-400 mt-1">Success Rate</div>
            </div>
          </div>

          {/* Control Panel */}
          <div className="bg-slate-900/90 rounded-2xl shadow-lg shadow-black/40 p-6 mb-6 border border-slate-800">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">
              Control Panel
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Scan Speed: {scanSpeed / 1000}s
                </label>
                <input
                  type="range"
                  min="1000"
                  max="10000"
                  step="1000"
                  value={scanSpeed}
                  onChange={(e) => setScanSpeed(Number(e.target.value))}
                  className="w-full accent-sky-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Success Rate: {successRate}%
                </label>
                <input
                  type="range"
                  min="10"
                  max="90"
                  step="10"
                  value={successRate}
                  onChange={(e) => setSuccessRate(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={openAddModal}
                className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-900"
              >
                <span className="text-xl">+</span> Add Account
              </button>

              <button
                onClick={handleStartAll}
                disabled={globalRunning}
                className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-500 transition-colors shadow-md shadow-emerald-900 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ▶ Start All
              </button>

              <button
                onClick={handlePauseAll}
                disabled={!globalRunning}
                className="flex items-center gap-2 px-6 py-2.5 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-400 transition-colors shadow-md shadow-amber-900 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ⏸ Pause All
              </button>

              <button
                onClick={handleClearAll}
                className="flex items-center gap-2 px-6 py-2.5 bg-rose-600 text-white rounded-lg font-semibold hover:bg-rose-500 transition-colors shadow-md shadow-rose-900"
              >
                🗑 Clear All
              </button>
            </div>
          </div>

          {/* Accounts List */}
          <div className="bg-slate-900/90 rounded-2xl shadow-lg shadow-black/40 p-6 border border-slate-800">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">
              Monitored Accounts ({accounts.length})
            </h2>

            {!accounts.length ? (
              <div className="text-center py-12 border-2 border-dashed border-slate-700 rounded-xl bg-slate-950/60">
                <div className="text-6xl mb-4">📭</div>
                <p className="text-slate-200 mb-2">
                  No accounts added yet
                </p>
                <p className="text-sm text-slate-500">
                  Click &quot;Add Account&quot; to start monitoring
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {accounts.map((acc, index) => {
                  const isScanning = acc.status === "scanning";
                  const isBooked = acc.status === "booked";

                  return (
                    <div
                      key={acc.id}
                      className={`border-2 rounded-xl p-4 transition-all ${
                        isScanning
                          ? "border-emerald-500/70 bg-emerald-900/30 shadow-md shadow-emerald-900"
                          : isBooked
                          ? "border-sky-500/70 bg-sky-900/30 shadow-md shadow-sky-900"
                          : "border-slate-700 bg-slate-950/60"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-slate-300">
                              #{index + 1}
                            </span>
                            <span
                              className="font-semibold text-slate-100 truncate"
                              title={acc.email}
                            >
                              {acc.email}
                            </span>
                          </div>
                          <div className="text-sm text-slate-400">
                            📍 {acc.city}
                          </div>
                        </div>

                        <div
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            isScanning
                              ? "bg-emerald-500/20 text-emerald-300"
                              : isBooked
                              ? "bg-sky-500/20 text-sky-300"
                              : "bg-slate-600/40 text-slate-100"
                          }`}
                        >
                          {isScanning
                            ? "SCANNING"
                            : isBooked
                            ? "BOOKED"
                            : "STOPPED"}
                        </div>
                      </div>

                      <div className="space-y-2 mb-3">
                        <div className="text-sm">
                          <span className="text-slate-400">Target:</span>{" "}
                          <span className="font-medium text-slate-100">
                            {acc.targetBefore}
                          </span>
                        </div>

                        <div className="text-sm">
                          <span className="text-slate-400">Status:</span>{" "}
                          <span
                            className={`font-medium ${
                              isBooked
                                ? "text-sky-300"
                                : isScanning
                                ? "text-emerald-300"
                                : "text-slate-300"
                            }`}
                          >
                            {acc.lastMessage}
                          </span>
                        </div>

                        {isBooked && acc.lastSlotTime && (
                          <div className="text-sm p-2 bg-sky-900/60 rounded-lg border border-sky-700">
                            <div className="font-semibold text-sky-200">
                              ✅ Booking Time: {acc.lastSlotTime}
                            </div>
                          </div>
                        )}

                        {acc.bookingCount > 0 && (
                          <div className="text-sm text-slate-300">
                            🎯 Bookings:{" "}
                            <span className="font-semibold">
                              {acc.bookingCount}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        {isBooked && (
                          <button
                            onClick={() => handleResetAccount(acc.id)}
                            className="flex-1 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-500 transition-colors"
                          >
                            Reset
                          </button>
                        )}
                        <button
                          onClick={() =>
                            handleRemoveAccount(acc.id, acc.email)
                          }
                          className="flex-1 px-3 py-1.5 bg-rose-600 text-white rounded-lg text-sm font-semibold hover:bg-rose-500 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-slate-500">
            <p>🚀 Slot Monitor Pro • Demo Mode • All bookings are simulated</p>
          </div>
        </div>
      </div>

      {/* Add Account Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700">
            <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-100">
                Add New Account
              </h2>
              <button
                className="text-slate-400 hover:text-slate-200 text-2xl"
                onClick={() => setShowAddModal(false)}
              >
                ×
              </button>
            </div>

            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full rounded-lg border-2 border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="user@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  City Preference
                </label>
                <input
                  type="text"
                  value={formCity}
                  onChange={(e) => setFormCity(e.target.value)}
                  className="w-full rounded-lg border-2 border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Mumbai, Delhi, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  Target Date
                </label>
                <input
                  type="text"
                  value={formTarget}
                  onChange={(e) => setFormTarget(e.target.value)}
                  className="w-full rounded-lg border-2 border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Before 2026-06-30"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-2.5 rounded-lg border-2 border-slate-600 text-slate-200 font-semibold hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddAccountSubmit}
                  className="px-6 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-900"
                >
                  Add Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SlotMonitorDemo;

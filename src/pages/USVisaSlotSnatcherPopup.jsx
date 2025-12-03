import React, { useState } from "react";

const initialAccounts = [
  {
    id: 1,
    email: "rahul_1995@gmail.com",
    city: "Mumbai",
    priorityLabel: "1st",
    target: "Before 15 May 2026",
    status: "booked",
    statusText: "✅ BOOKED → 21 Feb 2026 09:30 AM",
    bookedDate: "21 Feb 2026",
    bookedTime: "09:30 AM",
  },
  {
    id: 2,
    email: "priya.patel@yahoo.com",
    city: "Delhi",
    priorityLabel: "2nd",
    target: "Before 30 Jun 2026",
    status: "scanning",
    statusText: "Scanning every 0.9 sec...",
  },
  {
    id: 3,
    email: "akash_shah@hotmail.com",
    city: "Hyderabad",
    priorityLabel: "3rd",
    target: "ASAP",
    status: "booking",
    statusText: "Found slot → Booking now...",
  },
];

const USVisaSlotSnatcherPopup = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [language, setLanguage] = useState("en"); // "en" | "hi" | "gu" | "te"
  const [accounts, setAccounts] = useState(initialAccounts);
  const [activeTab, setActiveTab] = useState("dashboard"); // "dashboard" | "features" | "tech"

  const accountsRunning = isRunning ? accounts.length : 0;

  const handleStartAll = () => {
    setIsRunning(true);
  };

  const handlePauseAll = () => {
    setIsRunning(false);
  };

  const handleAddAccount = () => {
    const nextId = accounts.length + 1;
    const newAccount = {
      id: nextId,
      email: `new_user_${nextId}@example.com`,
      city: "Mumbai",
      priorityLabel: "",
      target: "Before 30 Jun 2026",
      status: "idle",
      statusText: "Idle - waiting to start...",
    };
    setAccounts((prev) => [...prev, newAccount]);
  };

  const labelsByLang = {
    en: {
      title: "US VISA SLOT SNATCHER v3",
      subtitle: "Books in 1.4 seconds • Made in India",
      stopped: "STOPPED",
      running: "RUNNING",
      accountsRunning: "Accounts Running",
      addAccount: "ADD ACCOUNT",
      settings: "Settings",
      liveAccounts: "LIVE ACCOUNTS",
      startAll: "START ALL",
      pauseAll: "PAUSE ALL",
      footer: "24×7 VIP Telegram Support • 100% Slot or Money Back",
      dashboard: "Dashboard",
      features: "Features",
      tech: "Tech Stack",
      purposeTitle: "Purpose",
      purposeBody:
        "Auto-detect and instantly book any newly opened US visa interview slot in India within ~1.8 seconds (UI demo only).",
      filterTitle: "Smart City Priority",
      filterBody: "Mumbai → Delhi → Hyderabad → Chennai → Kolkata",
      targetTitle: "Target Date Setting",
      targetBody: `"Book anything before 30 Jun 2026" for each account.`,
      multiAccountTitle: "Multi-Account",
      multiAccountBody: "Run up to 50 family & friends accounts in parallel.",
      bgScanTitle: "24×7 Background Running",
      bgScanBody: "Works even if Chrome is minimized (design intent).",
      notifyTitle: "Alerts",
      notifyBody:
        'Sound + WhatsApp-style text like "SLOT BOOKED – 18 Feb 2026 Mumbai".',
      captchaTitle: "Captcha",
      captchaBody:
        "Placeholder for 2Captcha / Anti-Captcha integration (not implemented).",
      techExtension: "Extension",
      techExtensionBody: "Manifest V3, pure JavaScript (ES6+).",
      techUI: "UI Framework",
      techUIBody: "HTML + Tailwind CSS + Alpine-style interactions.",
      techDom: "DOM Detection",
      techDomBody: "MutationObserver + setInterval (conceptual).",
      techClick: "Clicking",
      techClickBody: "chrome.scripting.executeScript (conceptual).",
      techNotify: "Notifications",
      techNotifyBody:
        "Firebase FCM / CallMeBot-style WhatsApp alerts (conceptual).",
      techStorage: "Storage",
      techStorageBody:
        "chrome.storage.local (encrypted login saving – conceptual).",
      techUpdates: "Updates",
      techUpdatesBody: "Chrome Web Store + private CDN (design spec).",
    },
    hi: {
      title: "US VISA SLOT SNATCHER v3",
      subtitle: "1.4 सेकंड में बुक • मेड इन इंडिया",
      stopped: "रुका हुआ",
      running: "चल रहा है",
      accountsRunning: "चल रहे अकाउंट",
      addAccount: "अकाउंट जोड़ें",
      settings: "सेटिंग्स",
      liveAccounts: "लाइव अकाउंट",
      startAll: "सभी शुरू करें",
      pauseAll: "सभी रोकें",
      footer: "24×7 VIP टेलीग्राम सपोर्ट • 100% स्लॉट या पैसे वापस",
      dashboard: "डैशबोर्ड",
      features: "फ़ीचर्स",
      tech: "टेक स्टैक",
      purposeTitle: "उद्देश्य",
      purposeBody:
        "भारत में खुलते ही नया US वीज़ा इंटरव्यू स्लॉट ~1.8 सेकंड में पकड़ना (सिर्फ UI डेमो)।",
      filterTitle: "स्मार्ट सिटी प्रायोरिटी",
      filterBody: "मुंबई → दिल्ली → हैदराबाद → चेन्नई → कोलकाता",
      targetTitle: "टार्गेट डेट सेटिंग",
      targetBody:
        `"30 Jun 2026 से पहले कुछ भी बुक करो" जैसा नियम।`,
      multiAccountTitle: "मल्टी-अकाउंट",
      multiAccountBody: "एक साथ 50 तक फैमिली/फ्रेंड्स अकाउंट चलाएँ।",
      bgScanTitle: "24×7 बैकग्राउंड",
      bgScanBody: "क्रोम मिनिमाइज़ होने पर भी कॉन्सेप्ट डिज़ाइन।",
      notifyTitle: "अलर्ट",
      notifyBody:
        'लाउड साउंड + मैसेज जैसे "SLOT BOOKED – 18 Feb 2026 Mumbai".',
      captchaTitle: "कैप्चा",
      captchaBody:
        "2Captcha / Anti-Captcha जैसा इंटीग्रेशन (इम्प्लीमेंट नहीं)।",
      techExtension: "एक्सटेंशन",
      techExtensionBody: "Manifest V3, प्योर JavaScript (ES6+).",
      techUI: "UI फ्रेमवर्क",
      techUIBody: "HTML + Tailwind CSS + हल्के इंटरैक्शन।",
      techDom: "DOM डिटेक्शन",
      techDomBody: "MutationObserver + setInterval (कॉन्सेप्ट)।",
      techClick: "क्लिकिंग",
      techClickBody: "chrome.scripting.executeScript (कॉन्सેપ्ट)।",
      techNotify: "नोटिफिकेशन",
      techNotifyBody:
        "Firebase FCM / WhatsApp-स्टाइल अलर्ट (कॉन्सेप्ट)।",
      techStorage: "स्टोरेज",
      techStorageBody:
        "chrome.storage.local (एन्क्रिप्टेड – कॉन्सेप्ट)।",
      techUpdates: "अपडेट्स",
      techUpdatesBody: "Chrome Web Store + प्राइवेट CDN (डिज़ाइन)।",
    },
    gu: {
      title: "US VISA SLOT SNATCHER v3",
      subtitle: "1.4 સેકન્ડમાં બુક • મેડ ઇન ઇન્ડિયા",
      stopped: "બંધ",
      running: "ચાલું",
      accountsRunning: "રનિંગ એકાઉન્ટ્સ",
      addAccount: "એકાઉન્ટ ઉમેરો",
      settings: "સેટિંગ્સ",
      liveAccounts: "લાઇવ એકાઉન્ટ્સ",
      startAll: "બધું શરૂ કરો",
      pauseAll: "બધું રોકો",
      footer:
        "24×7 VIP ટેલિગ્રામ સપોર્ટ • 100% સ્લોટ અથવા પૈસા પાછા",
      dashboard: "ડૅશબોર્ડ",
      features: "ફીચર્સ",
      tech: "ટેક સ્ટૅક",
      purposeTitle: "હેતુ",
      purposeBody:
        "ભારતમાં જેમ જ નવો US વિસા સ્લોટ ખુલે તેમ ~1.8 સેકન્ડમાં પકડી લેવા માટે (UI ડેમો).",
      filterTitle: "સ્માર્ટ સિટી પ્રાયોરિટી",
      filterBody: "મુંબઈ → દિલ્હી → હૈદરાબાદ → ચેન્નાઈ → કોલકાતા",
      targetTitle: "ટારગેટ તારીખ સેટિંગ",
      targetBody:
        `"30 Jun 2026 પહેલા કંઈ પણ બુક કરવું" જેવું રૂલ.`,
      multiAccountTitle: "મલ્ટી-એકાઉન્ટ",
      multiAccountBody:
        "એક સાથે 50 પરિવાર / મિત્રોના એકાઉન્ટ ચલાવો.",
      bgScanTitle: "24×7 બૅક્ગ્રાઉન્ડ",
      bgScanBody:
        "ક્રોમ minimize હોવા છતાં UI ડિઝાઇન મુજબ.",
      notifyTitle: "અલર્ટ",
      notifyBody:
        'લાઉડ સાઉન્ડ + મેસેજ "SLOT BOOKED – 18 Feb 2026 Mumbai".',
      captchaTitle: "કેપ્ચા",
      captchaBody:
        "2Captcha / Anti-Captcha જેવી સર્વિસ (અહીં ફક્ત લખેલું).",
      techExtension: "એક્સ્ટેન્શન",
      techExtensionBody:
        "Manifest V3, શુદ્ધ JavaScript (ES6+).",
      techUI: "UI ફ્રેમવર્ક",
      techUIBody: "HTML + Tailwind CSS.",
      techDom: "DOM ડિટેક્શન",
      techDomBody: "MutationObserver + setInterval (કોન્સેપ્ટ).",
      techClick: "ક્લિકિંગ",
      techClickBody:
        "chrome.scripting.executeScript (કોન્સેપ્ટ).",
      techNotify: "નોટિફિકેશન",
      techNotifyBody:
        "FCM / WhatsApp સ્ટાઇલ અલર્ટ (કોન્સેપ્ટ).",
      techStorage: "સ્ટોરેજ",
      techStorageBody:
        "chrome.storage.local (એન્ક્રિપ્ટેડ – વિચાર).",
      techUpdates: "અપડેટ્સ",
      techUpdatesBody:
        "Chrome Web Store + પ્રાઇવેટ CDN.",
    },
    te: {
      title: "US VISA SLOT SNATCHER v3",
      subtitle: "1.4 సెకన్లలో బుక్ • మేడ్ ఇన్ ఇండియా",
      stopped: "ఆపబడింది",
      running: "రన్ అవుతోంది",
      accountsRunning: "రన్నింగ్ అకౌంట్స్",
      addAccount: "అకౌంట్ జోడించు",
      settings: "సెట్టింగ్స్",
      liveAccounts: "లైవ్ అకౌంట్స్",
      startAll: "అన్నీ స్టార్ట్",
      pauseAll: "అన్నీ పాజ్",
      footer:
        "24×7 VIP టెలిగ్రామ్ సపోర్ట్ • 100% స్లాట్ లేదా మనీ బ్యాక్",
      dashboard: "డ్యాష్‌బోర్డ్",
      features: "ఫీచర్స్",
      tech: "టెక్ స్టాక్",
      purposeTitle: "పర్పస్",
      purposeBody:
        "ఇండియాలో కొత్త US వీసా స్లాట్ ఓపెన్ అయిన వెంటనే ~1.8 సెకన్లలో బుక్ అయ్యేలా (UI డెమో మాత్రమే).",
      filterTitle: "స్మార్ట్ సిటీ ప్రియారిటీ",
      filterBody:
        "Mumbai → Delhi → Hyderabad → Chennai → Kolkata",
      targetTitle: "టార్గెట్ డేట్ సెట్టింగ్",
      targetBody:
        `"30 Jun 2026 లోపు ఏదైనా బుక్కు చెయ్యి" అన్నట్టు.`,
      multiAccountTitle: "మల్టీ అకౌంట్",
      multiAccountBody:
        "ఒక్కసారిగా 50 ఫ్యామిలీ/ఫ్రెండ్స్ అకౌంట్‌లు.",
      bgScanTitle: "24×7 బ్యాక్‌గ్రౌండ్",
      bgScanBody:
        "Chrome minimize ఉన్నా డిజైన్ స్థాయిలో.",
      notifyTitle: "అలర్ట్స్",
      notifyBody:
        'లౌడ్ సౌండ్ + మెసేజ్ "SLOT BOOKED – 18 Feb 2026 Mumbai".',
      captchaTitle: "క్యాప్చా",
      captchaBody:
        "2Captcha / Anti-Captcha కాన్సెప్ట్ (ఇక్కడ కోడ్ లేదు).",
      techExtension: "ఎక్స్‌టెన్షన్",
      techExtensionBody:
        "Manifest V3, Pure JavaScript (ES6+).",
      techUI: "UI Framework",
      techUIBody: "HTML + Tailwind CSS.",
      techDom: "DOM Detection",
      techDomBody:
        "MutationObserver + setInterval (కాన్సెప్ట్).",
      techClick: "Clicking",
      techClickBody:
        "chrome.scripting.executeScript (కాన్సెప్ట్).",
      techNotify: "Notifications",
      techNotifyBody:
        "FCM / WhatsApp స్టైల్ అలర్ట్స్ (కాన్సెప్ట్).",
      techStorage: "Storage",
      techStorageBody:
        "chrome.storage.local (ఎన్క్రిప్షన్ – ఐడియా).",
      techUpdates: "Updates",
      techUpdatesBody:
        "Chrome Web Store + ప్రైవేట్ CDN.",
    },
  };

  const labelText = labelsByLang[language] || labelsByLang.en;

  return (
    <div className="w-[320px] h-[550px] max-w-full bg-slate-900 text-slate-50 rounded-2xl shadow-xl overflow-hidden flex flex-col border border-slate-800">
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-100 flex items-center gap-2">
              <span className="text-lg">🛂</span>
              <span>{labelText.title}</span>
            </div>
            <div className="text-[11px] text-slate-100/90 mt-1 flex items-center gap-2">
              <span className="text-base">⚡</span>
              <span>{labelText.subtitle}</span>
            </div>
          </div>

          {/* Language toggle */}
          <div className="flex flex-col items-end gap-1">
            <span className="text-[9px] uppercase tracking-[0.16em] text-slate-100/80">
              भाषा / ભાષા / భాష
            </span>
            <div className="flex gap-1">
              {["en", "hi", "gu", "te"].map((lng) => (
                <button
                  key={lng}
                  onClick={() => setLanguage(lng)}
                  className={`px-1.5 py-[2px] rounded-full text-[9px] border ${
                    language === lng
                      ? "bg-slate-900/90 border-slate-50 text-slate-50"
                      : "bg-slate-100/10 border-slate-200/30 text-slate-50/80"
                  }`}
                >
                  {lng.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Status + Controls */}
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/40">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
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
              {isRunning ? labelText.running : labelText.stopped}
            </span>
          </div>
          <div className="text-[11px] text-slate-300">
            {labelText.accountsRunning}:{" "}
            <span className="font-semibold">{accountsRunning}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAddAccount}
            className="flex-1 text-[11px] py-1.5 rounded-lg border border-slate-700 bg-slate-800/60 hover:bg-slate-700/80 transition flex items-center justify-center gap-1"
          >
            <span className="text-sm">＋</span>
            <span>{labelText.addAccount}</span>
          </button>
          <button className="px-3 text-[11px] py-1.5 rounded-lg border border-slate-700 bg-slate-900/80 hover:bg-slate-800/90 transition flex items-center justify-center gap-1">
            <span className="text-sm">⚙</span>
            <span>{labelText.settings}</span>
          </button>
        </div>

        {/* Top Tabs */}
        <div className="mt-3 flex text-[10px] bg-slate-900/60 rounded-lg p-1 border border-slate-800">
          {[
            { id: "dashboard", label: labelText.dashboard },
            { id: "features", label: labelText.features },
            { id: "tech", label: labelText.tech },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-1 rounded-md transition text-center ${
                activeTab === tab.id
                  ? "bg-slate-200 text-slate-900 text-[10px] font-semibold"
                  : "text-slate-300 hover:text-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* BODY */}
      {activeTab === "dashboard" && (
        <>
          <div className="px-4 pt-3 pb-1 text-[11px] text-slate-300">
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-1">
              ─ {labelText.liveAccounts} ─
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
                      → {acc.city} {acc.priorityLabel}
                    </div>
                  </div>

                  {acc.target && (
                    <div className="text-slate-400 mt-[2px]">
                      Target:{" "}
                      <span className="text-slate-200">{acc.target}</span>
                    </div>
                  )}

                  <div className="mt-1 text-[11px] text-slate-200">
                    {acc.statusText}
                  </div>

                  {acc.status === "booked" && acc.bookedDate && (
                    <div className="text-[10px] text-emerald-400 mt-[2px]">
                      Slot locked • {acc.bookedDate} • {acc.bookedTime}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === "features" && (
        <div className="flex-1 overflow-auto px-3 py-3 space-y-2 text-[11px]">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.18em] mb-1">
              {labelText.purposeTitle}
            </div>
            <p className="text-slate-200 text-[11px]">
              {labelText.purposeBody}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  {labelText.multiAccountTitle}
                </span>
                <span className="text-[10px] text-emerald-400">
                  Up to 50 accounts
                </span>
              </div>
              <p className="text-slate-200 text-[11px]">
                {labelText.multiAccountBody}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  {labelText.filterTitle}
                </span>
                <span className="text-[10px] text-sky-300">
                  Smart Priority
                </span>
              </div>
              <p className="text-slate-200 text-[11px]">
                {labelText.filterBody}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  {labelText.targetTitle}
                </span>
                <span className="text-[10px] text-amber-300">
                  Date Rules
                </span>
              </div>
              <p className="text-slate-200 text-[11px]">
                {labelText.targetBody}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  {labelText.bgScanTitle}
                </span>
                <span className="text-[10px] text-lime-300">
                  Always-On
                </span>
              </div>
              <p className="text-slate-200 text-[11px]">
                {labelText.bgScanBody}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  {labelText.notifyTitle}
                </span>
                <span className="text-[10px] text-rose-300">
                  Alerts
                </span>
              </div>
              <p className="text-slate-200 text-[11px]">
                {labelText.notifyBody}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  {labelText.captchaTitle}
                </span>
                <span className="text-[10px] text-fuchsia-300">
                  Concept
                </span>
              </div>
              <p className="text-slate-200 text-[11px]">
                {labelText.captchaBody}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "tech" && (
        <div className="flex-1 overflow-auto px-3 py-3 space-y-2 text-[11px]">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.18em] mb-1">
              {labelText.techExtension}
            </div>
            <p className="text-slate-200 text-[11px]">
              {labelText.techExtensionBody}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.18em] mb-1">
              {labelText.techUI}
            </div>
            <p className="text-slate-200 text-[11px]">
              {labelText.techUIBody}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.18em] mb-1">
              {labelText.techDom}
            </div>
            <p className="text-slate-200 text-[11px]">
              {labelText.techDomBody}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.18em] mb-1">
              {labelText.techClick}
            </div>
            <p className="text-slate-200 text-[11px]">
              {labelText.techClickBody}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.18em] mb-1">
              {labelText.techNotify}
            </div>
            <p className="text-slate-200 text-[11px]">
              {labelText.techNotifyBody}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.18em] mb-1">
              {labelText.techStorage}
            </div>
            <p className="text-slate-200 text-[11px]">
              {labelText.techStorageBody}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.18em] mb-1">
              {labelText.techUpdates}
            </div>
            <p className="text-slate-200 text-[11px]">
              {labelText.techUpdatesBody}
            </p>
          </div>
        </div>
      )}

      {/* Bottom controls */}
      <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/70">
        <div className="flex items-center gap-2 mb-2">
          <button
            onClick={handleStartAll}
            className="flex-1 py-1.5 rounded-lg text-[12px] font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-sm active:scale-[0.98] transition"
          >
            ▶ {labelText.startAll}
          </button>
          <button
            onClick={handlePauseAll}
            className="flex-1 py-1.5 rounded-lg text-[12px] font-semibold bg-amber-400 hover:bg-amber-300 text-slate-900 shadow-sm active:scale-[0.98] transition"
          >
            ⏸ {labelText.pauseAll}
          </button>
        </div>

        <div className="text-[10px] text-center text-slate-400 border-t border-slate-800 pt-1.5">
          {labelText.footer}
        </div>
      </div>
    </div>
  );
};

export default USVisaSlotSnatcherPopup;

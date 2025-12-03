// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";
import LanguageContext from "./context/LanguageContext";
import AppRouter from "./Router/AppRouter";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AutoGoogleAuthGate from "./context/AutoGoogleAuthGate"; 
import "./App.css";

const AppContent = () => {
  const location = useLocation();

  const hiddenRoutes = ["/login", "/signup", "/forgot-password"];
  const hideLayout = hiddenRoutes.includes(location.pathname);

  return (
    <div className="app-wrapper min-h-screen flex flex-col bg-slate-950 text-slate-50">
      {!hideLayout && <Navbar />}

      <div className="flex-1">
        <AutoGoogleAuthGate>
          <AppRouter />
        </AutoGoogleAuthGate>
      </div>

      {!hideLayout && <Footer />}
    </div>
  );
};

const App = () => {
  const [language, setLanguage] = useState("bn");

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </LanguageContext.Provider>
  );
};

export default App;

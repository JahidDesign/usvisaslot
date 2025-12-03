import React, { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AuthContext } from "./AuthContext";

const AutoGoogleAuthGate = ({ children }) => {
  const { user, loading, signInWithGoogle } = useContext(AuthContext);
  const location = useLocation();

  // Routes where we do NOT want auto Google login
  const skipAutoLoginRoutes = ["/login", "/signup", "/forgot-password"];

  useEffect(() => {
    // 1) Still checking auth → wait
    if (loading) return;

    // 2) Already logged in → do nothing
    if (user) return;

    // 3) On login/signup/forgot pages → don't auto-login
    if (skipAutoLoginRoutes.includes(location.pathname)) return;

    // 4) Avoid infinite popup loops – only try once per tab
    const alreadyTried = sessionStorage.getItem("autoGoogleTried");
    if (alreadyTried === "true") return;

    (async () => {
      try {
        await signInWithGoogle();
      } catch (error) {
        console.error("Auto Google login failed:", error);
      } finally {
        // Mark that we've already attempted auto-login this session
        sessionStorage.setItem("autoGoogleTried", "true");
      }
    })();
  }, [loading, user, location.pathname, signInWithGoogle]);

  return <>{children}</>;
};

export default AutoGoogleAuthGate;

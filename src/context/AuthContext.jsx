// src/context/AuthContext.jsx
import React, {
  createContext,
  useEffect,
  useState,
  useContext,
} from "react";
import {
  getAuth,
  onAuthStateChanged,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import app from "../firebase";

export const AuthContext = createContext();

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const LOCAL_USER_KEY = "slotUser";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const saveUserToLocal = (firebaseUser) => {
    if (!firebaseUser) return;
    const { uid, email, displayName, photoURL } = firebaseUser;
    const data = { uid, email, displayName, photoURL };
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(data));
  };

  const clearLocalUser = () => {
    localStorage.removeItem(LOCAL_USER_KEY);
  };

  // 🔄 Auto Google login + monitor auth state (simple version)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        saveUserToLocal(currentUser);
        setLoading(false);
        return;
      }

      try {
        const result = await signInWithPopup(auth, googleProvider);
        setUser(result.user);
        saveUserToLocal(result.user);
      } catch (err) {
        console.warn("Auto Google login failed:", err?.message);
        clearLocalUser();
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // email signup
  const signUpWithEmail = async (email, password) => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      setUser(result.user);
      saveUserToLocal(result.user);
      return result.user;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateUserProfile = async (profile) => {
    try {
      await updateProfile(auth.currentUser, profile);
      setUser({ ...auth.currentUser });
      saveUserToLocal(auth.currentUser);
    } catch (error) {
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      saveUserToLocal(result.user);
      return result.user;
    } catch (error) {
      console.error("Google sign-in error:", error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setUser(null);
      clearLocalUser();
    } catch (error) {
      console.error("Logout error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const authInfo = {
    user,
    loading,
    signUpWithEmail,
    updateUserProfile,
    signInWithGoogle,
    logout,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
export const useAuth = () => useContext(AuthContext);

// src/api.js
import axios from "axios";
import { getAuth } from "firebase/auth";
import app from "./firebase"; // correct path

const api = axios.create({
  baseURL: "http://localhost:5000/api", // your backend URL
});

// Attach Firebase token to requests
api.interceptors.request.use(async (config) => {
  const auth = getAuth(app);
  const user = auth.currentUser;

  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

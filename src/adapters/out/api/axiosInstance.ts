import axios from "axios";
import { auth } from "../firebase/firebaseConfig";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_PETS_API_URL || "http://localhost:8000/api",
});

axiosInstance.interceptors.request.use(async (config) => {
  try {
    const user = auth?.currentUser;
    console.log("[axios] currentUser:", user?.uid ?? "null");
    if (user) {
      const token = await user.getIdToken(true);
      console.log("[axios] token attached:", token.slice(0, 20) + "...");
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (err) {
    console.error("[axios] token error:", err);
  }
  return config;
});

export default axiosInstance;

import axios from "axios";
import { auth } from "../firebase/firebaseConfig";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_PETS_API_URL || "http://localhost:8000/api",
});

axiosInstance.interceptors.request.use(async (config) => {
  try {
    const user = auth?.currentUser;
    if (user) {
      const token = await user.getIdToken(true);
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (err) {
    console.error("[axios] token error:", err);
  }
  return config;
});

export default axiosInstance;

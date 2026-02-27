import axios from "axios";
import { auth } from "../firebase/firebaseConfig";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_PETS_API_URL || "http://localhost:8000/api",
});

axiosInstance.interceptors.request.use(async (config) => {
  const user = auth?.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;

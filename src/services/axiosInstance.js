import axios from "axios";
import { router } from "../Routing/AppRoutes";

const axiosInstance = axios.create({
  baseURL: "https://route-posts.routemisr.com",
});

// Attach token to every request automatically
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("userToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle expired/invalid token globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("userToken");
      router.navigate("/auth");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

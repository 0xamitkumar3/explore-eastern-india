import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"}/api`,
});

// Attach JWT token to outgoing requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      const adminDetails = JSON.parse(
        localStorage.getItem("adminDetails") || "{}"
      );

      config.headers.Authorization = `${
        adminDetails.tokenType || "Bearer"
      } ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

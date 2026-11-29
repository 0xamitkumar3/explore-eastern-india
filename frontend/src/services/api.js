
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to outgoing requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      const adminDetails = JSON.parse(
        localStorage.getItem("adminDetails") || "{}"
      );

      config.headers.Authorization = `${adminDetails.tokenType || "Bearer"} ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

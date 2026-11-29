
import { createContext, useContext, useEffect, useState } from "react";
import { loginAdmin } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore admin session after page refresh
  useEffect(() => {
    const storedToken = localStorage.getItem("adminToken");
    const storedAdmin = localStorage.getItem("adminDetails");

    if (storedToken && storedAdmin) {
      try {
        setToken(storedToken);
        setAdmin(JSON.parse(storedAdmin));
      } catch (error) {
        console.error("Invalid stored admin details:", error);
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminDetails");
      }
    }

    setLoading(false);
  }, []);

  // Admin login
  const login = async (username, password) => {
    const data = await loginAdmin(username, password);

    if (!data.token) {
      throw new Error("Authentication token was not returned.");
    }

    // Normalize Spring Security role
const normalizedRole = data.role
  ?.replace(/^ROLE_/, "")
  .toUpperCase();

if (normalizedRole !== "ADMIN") {
  throw new Error("You are not authorized as an admin.");
}

const adminDetails = {
  username: data.username,
  role: normalizedRole,
  tokenType: data.tokenType || "Bearer",
};

    localStorage.setItem("adminToken", data.token);
    localStorage.setItem("adminDetails", JSON.stringify(adminDetails));

    setToken(data.token);
    setAdmin(adminDetails);

    return data;
  };

  // Admin logout
  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminDetails");

    setToken(null);
    setAdmin(null);
  };

  const isAuthenticated = Boolean(token && admin);

  return (
    <AuthContext.Provider
      value={{
        admin,
        token,
        loading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

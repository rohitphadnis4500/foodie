import {
  createContext,
  useState,
  useEffect,
} from "react";

import {
  loginUser,
  registerUser,
  getCurrentUser,
  logoutUser,
} from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const initializeAuth = async () => {
      const token = localStorage.getItem("access_token");

      if (!token) {
        if (active) setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();

        if (active) setUser(response.user);
      } catch (error) {
        if (error.response?.status === 401 ||
            error.response?.status === 404) {
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
        }

        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    const handleSessionExpired = () => {
      setUser(null);
    };

    window.addEventListener(
      "auth:logout",
      handleSessionExpired
    );

    initializeAuth();

    return () => {
      active = false;

      window.removeEventListener(
        "auth:logout",
        handleSessionExpired
      );
    };
  }, []);

  const register = async (userData) => {
    return await registerUser(userData);
  };

  const login = async (credentials) => {
    const response = await loginUser(credentials);

    localStorage.setItem(
      "access_token",
      response.access_token
    );

    localStorage.setItem(
      "refresh_token",
      response.refresh_token
    );

    setUser(response.user);

    return response.user;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch {
      // Clear the local session even if Flask is unavailable.
    } finally {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");

      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
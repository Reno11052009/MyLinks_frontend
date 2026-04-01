import { createContext, useState, useEffect } from "react";
import api from "../api/axiosConfig";
import { jwtDecode } from "jwt-decode";
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUserLogged();
  }, []);

  const checkUserLogged = async () => {
    try {
      const accessToken = localStorage.getItem("access_token");
      if (accessToken) {
        // Just decode token for user identifier, but we fetch profile to get actual data
        const decoded = jwtDecode(accessToken);
        if (decoded.exp * 1000 < Date.now()) {
          // Token expired, let axios interceptor try to refresh on next request
          setUser(null);
        } else {
          // Fetch full profile info
          const res = await api.get("/auth/profile");
          setUser(res.data);
        }
      }
    } catch (e) {
      console.error(e);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    try {
      const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
      const res = await axios.post(`${BASE_URL}/auth/login`, {
        email: username,
        password,
      });
      localStorage.setItem("access_token", res.data.accessToken);
      localStorage.setItem("refresh_token", res.data.refreshToken);
      await checkUserLogged();
      return { success: true };
    } catch (err) {
      let msg = "Invalid credentials";
      if (err.response?.data?.error) msg = err.response.data.error;
      return { success: false, error: msg };
    }
  };

  const register = async (userData) => {
    try {
      const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
      await axios.post(`${BASE_URL}/auth/register`, {
        username: userData.username,
        email: userData.email,
        password: userData.password
      });
      // login automatically after registration
      return await login(userData.email, userData.password);
    } catch (err) {
      let msg = "Registration failed";
      if (err.response?.data?.error) {
        msg = err.response.data.error;
      } else if (err.response?.data) {
        msg = Object.values(err.response.data).join(", ");
      }
      return { success: false, error: msg };
    }
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

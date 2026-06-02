import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const api = axios.create({ baseURL: API });

// Always attach Bearer token if present (avoids CORS credentialed cookies)
api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("iphs_token");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("iphs_token");
    }
    return Promise.reject(err);
  }
);

export { api };

function formatApiError(detail) {
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail))
    return detail
      .map((e) => (e && typeof e.msg === "string" ? e.msg : JSON.stringify(e)))
      .filter(Boolean)
      .join(" ");
  if (detail && typeof detail.msg === "string") return detail.msg;
  return String(detail);
}

const DEMO = {
  student: { email: "student@iphs.edu", password: "student123" },
  teacher: { email: "teacher@iphs.edu", password: "teacher123" },
  admin: { email: "admin@iphs.edu", password: "admin123" },
};

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const token = localStorage.getItem("iphs_token");
      if (!token) {
        setReady(true);
        return;
      }
      try {
        const { data } = await api.get("/auth/me");
        setUser(data);
      } catch {
        setUser(null);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const login = async (_role, email, password) => {
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("iphs_token", data.access_token);
      if (data.refresh_token) localStorage.setItem("iphs_refresh", data.refresh_token);
      setUser(data.user);
      return data.user;
    } catch (e) {
      const msg = formatApiError(e.response?.data?.detail) || e.message;
      throw new Error(msg);
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}
    localStorage.removeItem("iphs_token");
    localStorage.removeItem("iphs_refresh");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, ready, login, logout, demo: DEMO }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

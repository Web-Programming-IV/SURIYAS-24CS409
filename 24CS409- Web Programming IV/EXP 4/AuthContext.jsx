import { createContext, useContext, useMemo, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("suriya-user") || "null");
    } catch {
      localStorage.removeItem("suriya-user");
      return null;
    }
  });

  const authenticate = (result) => {
    localStorage.setItem("suriya-token", result.token);
    localStorage.setItem("suriya-user", JSON.stringify(result.user));
    setUser(result.user);
  };
  const login = async (credentials) => authenticate((await api.post("/auth/login", credentials)).data);
  const register = async (details) => authenticate((await api.post("/auth/register", details)).data);
  const logout = () => {
    localStorage.removeItem("suriya-token");
    localStorage.removeItem("suriya-user");
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

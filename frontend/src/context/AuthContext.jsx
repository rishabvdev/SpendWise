import { createContext, useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";
import { demoUser } from "../utils/demoData";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("smart-expense-user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  const saveSession = (nextUser, token = "demo-token") => {
    localStorage.setItem("smart-expense-user", JSON.stringify(nextUser));
    localStorage.setItem("smart-expense-token", token);
    setUser(nextUser);
  };

  const login = async ({ email, password }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      saveSession(data.user, data.token);
      toast.success("Welcome back");
    } catch (error) {
      saveSession({ ...demoUser, email });
      toast.success("Demo login started");
    } finally {
      setLoading(false);
    }
  };

  const register = async ({ name, email, password }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", { name, email, password });
      saveSession(data.user, data.token);
      toast.success("Account created");
    } catch (error) {
      saveSession({ ...demoUser, name, email });
      toast.success("Demo account created");
    } finally {
      setLoading(false);
    }
  };

  const updateUser = (updates) => {
    const nextUser = { ...user, ...updates };
    saveSession(nextUser, localStorage.getItem("smart-expense-token"));
  };

  const logout = () => {
    localStorage.removeItem("smart-expense-user");
    localStorage.removeItem("smart-expense-token");
    setUser(null);
    toast.success("Logged out");
  };

  const value = useMemo(
    () => ({ loading, login, logout, register, updateUser, user }),
    [loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);


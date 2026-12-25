import { useCallback, useEffect, useState } from "react";
import api from "../api";

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem("cra_token");

    if (!token) {
      setUser(null);
      setLoading(false);
      return null;
    }

    try {
      const response = await api.get("/auth/me");
      const currentUser = response.data.user || response.data;
      setUser(currentUser);
      return currentUser;
    } catch {
      localStorage.removeItem("cra_token");
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const logout = useCallback(() => {
    localStorage.removeItem("cra_token");
    setUser(null);
  }, []);

  return { user, loading, refreshUser, logout, isAuthenticated: !!user };
}

import { createContext, useCallback, useEffect, useState } from "react";

export const AppContext = createContext(null);

const API = import.meta.env.VITE_API_URL ;

export function AppProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);
  const [user, setUser] = useState(null);      
  const [authLoading, setAuthLoading] = useState(true); 

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch(`${API}/auth/profile`, {
          credentials: "include", 
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch {
      } finally {
        setAuthLoading(false);
      }
    };
    checkSession();
  }, []);

  const login = useCallback((userData) => setUser(userData), []);

  const logout = useCallback(async () => {
    try {
      await fetch(`${API}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setUser(null);
    }
  }, []);

  const toggleWatchlist = useCallback((id) => {
    setWatchlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  return (
    <AppContext.Provider value={{ watchlist, toggleWatchlist, user, authLoading, login, logout, API }}>
      {children}
    </AppContext.Provider>
  );
}

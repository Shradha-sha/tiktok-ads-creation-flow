import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("tiktok_token");
    if (savedToken) setToken(savedToken);
  }, []);

  const saveToken = (newToken) => {
    localStorage.setItem("tiktok_token", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("tiktok_token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, saveToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

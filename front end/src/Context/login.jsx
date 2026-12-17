import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {
  const storedToken = localStorage.getItem("userToken");
  const [token, setToken] = useState(storedToken);

  const user = JSON.parse(localStorage.getItem("user"));
  const userName = token ? user?.name : null;

  return (
    <AuthContext.Provider value={{ userName, token, setToken }}>
      {children}
    </AuthContext.Provider>
  );
}
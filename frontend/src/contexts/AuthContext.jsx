import { useState, createContext } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
  name: "Deepak Kumar Verma",
  role: "Admin",
  isAuthenticated: true,
});

  const login = (data) => {
    setUser(data);
  };
  const logout = () => {
    setUser(null);
  };
  return (
    <UserContext.Provider value={{ login, logout, user }}>
      {children}
    </UserContext.Provider>
  );
};

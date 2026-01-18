import { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/LocalStorage";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  // localStorage.clear();
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    setLocalStorage();
    // Initialize localStorage only once
    if (!localStorage.getItem("employees")) {
      setLocalStorage();
    }

    const data = getLocalStorage();
    setEmployees(data.employees);
  }, []);

  return (
    <AuthContext.Provider value={{ employees }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

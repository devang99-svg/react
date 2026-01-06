import { createContext, useContext, useState } from "react";

// 1. Create Context
const ThemeContext = createContext();

// 2. Provider variable
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light"); // default: light mode

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  // 3. Value for provider
  const value = { theme, toggleTheme };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

// 4. Custom hook (function to use all variables inside createContext)
export const useTheme = () => {
  return useContext(ThemeContext);
};

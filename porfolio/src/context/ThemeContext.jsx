import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
  theme: "light",
  themeToggle: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  //   initialized the theme
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    setTheme(stored);
  }, []);

  //   update localStorage after updates
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const themeToggle = () => {
    setTheme(theme == "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, themeToggle }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme is outside the provider");
  return context;
};

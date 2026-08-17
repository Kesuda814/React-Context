import { createContext, useContext, useState, useEffect } from "react";

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("app-settings");
    if (saved) {
      try {
        return JSON.parse(saved).theme || "light";
      } catch {
        return "light";
      }
    }
    return "light";
  });

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("app-settings");
    if (saved) {
      try {
        return JSON.parse(saved).language || "en";
      } catch {
        return "en";
      }
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("app-settings", JSON.stringify({ theme, language }));
  }, [theme, language]);

  const resetSettings = () => {
    setTheme("light");
    setLanguage("en");
  };

  return (
    <SettingsContext.Provider value={{ theme, language, setTheme, setLanguage, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSettings = () => useContext(SettingsContext);
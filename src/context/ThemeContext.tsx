import React, { createContext, useContext, useState, useEffect } from "react";
import { Theme } from "../types";
import { lightTheme, darkTheme } from "../styles/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setThemeState] = useState<Theme>(lightTheme);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem("theme");
      if (savedTheme === "dark") {
        setThemeState(darkTheme);
        setIsDark(true);
      }
    } catch (error) {
      console.log("Error loading theme:", error);
    }
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    setIsDark(newTheme.id === "dark");
    AsyncStorage.setItem("theme", newTheme.id);
  };

  const toggleTheme = () => {
    const newTheme = isDark ? lightTheme : darkTheme;
    setTheme(newTheme);
  };

  const value: ThemeContextType = {
    theme,
    isDark,
    toggleTheme,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

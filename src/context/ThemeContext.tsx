import React, { createContext, useState, useEffect } from "react";

export type ThemeColor = "blue" | "green" | "purple" | "red" | "orange";

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  primaryHover: string;
  secondaryHover: string;
}

interface ThemeContextType {
  themeColor: ThemeColor;
  setThemeColor: (color: ThemeColor) => void;
  themeColors: ThemeColors;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export { ThemeContext };

const themeColorMap: Record<ThemeColor, ThemeColors> = {
  blue: {
    primary: "bg-blue-600",
    secondary: "bg-blue-500",
    accent: "text-blue-600",
    primaryHover: "hover:bg-blue-700",
    secondaryHover: "hover:bg-blue-600",
  },
  green: {
    primary: "bg-green-600",
    secondary: "bg-green-500",
    accent: "text-green-600",
    primaryHover: "hover:bg-green-700",
    secondaryHover: "hover:bg-green-600",
  },
  purple: {
    primary: "bg-purple-600",
    secondary: "bg-purple-500",
    accent: "text-purple-600",
    primaryHover: "hover:bg-purple-700",
    secondaryHover: "hover:bg-purple-600",
  },
  red: {
    primary: "bg-red-600",
    secondary: "bg-red-500",
    accent: "text-red-600",
    primaryHover: "hover:bg-red-700",
    secondaryHover: "hover:bg-red-600",
  },
  orange: {
    primary: "bg-orange-600",
    secondary: "bg-orange-500",
    accent: "text-orange-600",
    primaryHover: "hover:bg-orange-700",
    secondaryHover: "hover:bg-orange-600",
  },
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [themeColor, setThemeColor] = useState<ThemeColor>(() => {
    const saved = localStorage.getItem("theme-color");
    return (saved as ThemeColor) || "blue";
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("dark-mode");
    return saved ? JSON.parse(saved) : false;
  });

  // Apply theme changes
  useEffect(() => {
    localStorage.setItem("theme-color", themeColor);
    document.documentElement.setAttribute("data-theme", themeColor);
  }, [themeColor]);

  // Apply dark mode changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("dark-mode", JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const themeColors = themeColorMap[themeColor];

  return (
    <ThemeContext.Provider
      value={{
        themeColor,
        setThemeColor,
        themeColors,
        isDarkMode,
        setIsDarkMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

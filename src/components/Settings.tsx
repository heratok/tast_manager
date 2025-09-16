import React, { useState, useEffect } from "react";

type ThemeColor = "blue" | "green" | "purple" | "red" | "orange";

interface ThemeOption {
  name: ThemeColor;
  label: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

const themeOptions: ThemeOption[] = [
  {
    name: "blue",
    label: "Blue",
    primaryColor: "bg-blue-600",
    secondaryColor: "bg-blue-500",
    accentColor: "text-blue-600",
  },
  {
    name: "green",
    label: "Green",
    primaryColor: "bg-green-600",
    secondaryColor: "bg-green-500",
    accentColor: "text-green-600",
  },
  {
    name: "purple",
    label: "Purple",
    primaryColor: "bg-purple-600",
    secondaryColor: "bg-purple-500",
    accentColor: "text-purple-600",
  },
  {
    name: "red",
    label: "Red",
    primaryColor: "bg-red-600",
    secondaryColor: "bg-red-500",
    accentColor: "text-red-600",
  },
  {
    name: "orange",
    label: "Orange",
    primaryColor: "bg-orange-600",
    secondaryColor: "bg-orange-500",
    accentColor: "text-orange-600",
  },
];

const Settings: React.FC = () => {
  const [selectedTheme, setSelectedTheme] = useState<ThemeColor>(() => {
    const saved = localStorage.getItem("theme-color");
    return (saved as ThemeColor) || "blue";
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("dark-mode");
    return saved ? JSON.parse(saved) : false;
  });

  // Apply theme changes
  useEffect(() => {
    localStorage.setItem("theme-color", selectedTheme);
    document.documentElement.setAttribute("data-theme", selectedTheme);
  }, [selectedTheme]);

  // Apply dark mode changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("dark-mode", JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const handleThemeChange = (theme: ThemeColor) => {
    setSelectedTheme(theme);
  };

  const handleDarkModeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  const getCurrentTheme = () => {
    return (
      themeOptions.find((theme) => theme.name === selectedTheme) ||
      themeOptions[0]
    );
  };

  return (
    <main className="flex-1 p-4 md:p-6 bg-gray-100 dark:bg-gray-900 overflow-y-auto">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
            Settings
          </h1>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Customize your Task Manager experience
          </p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6 md:space-y-8">
          {/* Theme Color Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Theme Color
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Choose your preferred color theme for buttons and highlights
              throughout the app.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {themeOptions.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => handleThemeChange(theme.name)}
                  className={`relative p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedTheme === theme.name
                      ? "border-gray-900 dark:border-white shadow-lg scale-105"
                      : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
                  }`}
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div
                      className={`w-8 h-8 rounded-full ${theme.primaryColor} shadow-md`}
                    ></div>
                    <span
                      className={`text-sm font-medium ${
                        selectedTheme === theme.name
                          ? "text-gray-900 dark:text-white"
                          : "text-gray-600 dark:text-gray-300"
                      }`}
                    >
                      {theme.label}
                    </span>
                  </div>
                  {selectedTheme === theme.name && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-2.5 h-2.5 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Dark Mode Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Appearance
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Toggle between light and dark mode for better visibility.
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-12 h-6 rounded-full p-1 transition-colors ${
                    isDarkMode ? "bg-gray-700" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full transition-transform transform ${
                      isDarkMode
                        ? "translate-x-6 bg-white"
                        : "translate-x-0 bg-white"
                    }`}
                  ></div>
                </div>
                <span className="text-gray-900 dark:text-white font-medium">
                  {isDarkMode ? "Dark Mode" : "Light Mode"}
                </span>
              </div>
              <button
                onClick={handleDarkModeToggle}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? "bg-gray-700 text-white hover:bg-gray-600"
                    : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                }`}
              >
                {isDarkMode ? "Switch to Light" : "Switch to Dark"}
              </button>
            </div>
          </div>

          {/* Preview Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Preview
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              See how your theme choices look in action.
            </p>

            <div className="space-y-4">
              {/* Button Preview */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Buttons
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    className={`px-4 py-2 rounded-lg font-medium text-white ${
                      getCurrentTheme().primaryColor
                    } hover:${
                      getCurrentTheme().secondaryColor
                    } transition-colors`}
                  >
                    Primary Button
                  </button>
                  <button className="px-4 py-2 rounded-lg font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                    Secondary Button
                  </button>
                </div>
              </div>

              {/* Highlight Preview */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Highlights
                </h3>
                <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                  <p className="text-gray-600 dark:text-gray-300">
                    This text contains a{" "}
                    <span
                      className={`${
                        getCurrentTheme().accentColor
                      } font-semibold`}
                    >
                      highlighted word
                    </span>{" "}
                    using your selected theme color.
                  </p>
                </div>
              </div>

              {/* Status Preview */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status Indicators
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      getCurrentTheme().accentColor
                    } bg-opacity-10`}
                  >
                    Active
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-green-800 bg-green-100 dark:bg-green-900 dark:text-green-300">
                    Success
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-yellow-800 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300">
                    Warning
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-red-800 bg-red-100 dark:bg-red-900 dark:text-red-300">
                    Error
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Save Confirmation */}
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-medium text-green-800 dark:text-green-300">
                  Settings Saved
                </h3>
                <p className="text-sm text-green-700 dark:text-green-400">
                  Your theme preferences are automatically saved and applied
                  throughout the app.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Settings;

import React, { createContext, useContext } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const theme = {
    // 🌈 Brand Core
    primary: "#1E90FF", // clean blue accent
    secondary: "#4F46E5", // indigo / deep blue for contrast
    accent: "#14B8A6", // teal highlight (used in gradients, hover)
    background: "#F8FAFC", // light neutral background
    surface: "#FFFFFF", // card/white panels

    // 🎨 Text colors
    text: "#1E293B", // dark slate for titles
    textSecondary: "#475569", // soft gray for descriptions
    textMuted: "#94A3B8", // muted labels

    // 🧱 Border + Shadows
    border: "#E2E8F0",
    shadow: "rgba(15, 23, 42, 0.1)",

    // ✅ Semantic colors
    success: "#22C55E",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",

    // 🌤️ Navbar / Header gradient
    gradient:
      "linear-gradient(90deg, #06B6D4 0%, #3B82F6 50%, #8B5CF6 100%)",

    // 💫 Sidebar and card themes
    sidebarBg: "#FFFFFF",
    cardBg: "#FFFFFF",

    // ✨ Hero Header
    heroGradient:
      "linear-gradient(135deg, #06B6D4 0%, #3B82F6 50%, #8B5CF6 100%)",

    // 🌊 Optional background wave pattern color
    waveBlue: "#1E3A8A",
  };

  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context)
    throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};

export default ThemeContext;

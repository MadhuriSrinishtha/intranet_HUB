import React from "react";
import { useTheme } from "../../contexts/ThemeContext";

const Loader = () => {
  const { theme } = useTheme();
  return (
    <div className="flex justify-center items-center h-48">
      <div
        className="h-10 w-10 border-4 border-t-transparent rounded-full animate-spin"
        style={{
          borderColor: `${theme.primary} transparent ${theme.primary} transparent`,
        }}
      ></div>
    </div>
  );
};

export default Loader;

import React from "react";
import { useTheme } from "../../contexts/ThemeContext";

const AlertBox = ({ type = "info", message }) => {
  const { theme } = useTheme();

  const colorMap = {
    success: theme.success,
    error: theme.error,
    warning: theme.warning,
    info: theme.info,
  };

  return (
    <div
      className="p-3 rounded-md text-sm font-medium mb-3"
      style={{
        background: `${colorMap[type]}22`,
        color: colorMap[type],
        border: `1px solid ${colorMap[type]}55`,
      }}
    >
      {message}
    </div>
  );
};

export default AlertBox;

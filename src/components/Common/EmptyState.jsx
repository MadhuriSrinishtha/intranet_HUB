import React from "react";
import { useTheme } from "../../contexts/ThemeContext";

const EmptyState = ({ message = "No data available", icon: Icon }) => {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      {Icon && <Icon size={40} color={theme.textMuted} />}
      <p className="mt-2 text-sm" style={{ color: theme.textMuted }}>
        {message}
      </p>
    </div>
  );
};

export default EmptyState;

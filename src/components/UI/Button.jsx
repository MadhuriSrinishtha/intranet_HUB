import React from "react";
import { useTheme } from "../../contexts/ThemeContext";

const Button = ({
  label,
  onClick,
  type = "button",
  variant = "primary",
  full = false,
  disabled = false,
}) => {
  const { theme } = useTheme();

  const styles = {
    primary: {
      background: theme.primary,
      hover: theme.secondary,
      text: "#fff",
    },
    secondary: {
      background: theme.surface,
      hover: theme.border,
      text: theme.text,
    },
  };

  const color = styles[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg font-medium transition-all ${
        full ? "w-full" : ""
      } ${disabled ? "opacity-50 cursor-not-allowed" : "hover:shadow-md"}`}
      style={{
        backgroundColor: color.background,
        color: color.text,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = color.hover)}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = color.background)}
    >
      {label}
    </button>
  );
};

export default Button;

import React from "react";
import { useTheme } from "../../contexts/ThemeContext";

const CustomHeading = ({ children, level = 2 }) => {
  const { theme } = useTheme();
  const Tag = `h${level}`;
  return (
    <Tag className="font-semibold mb-4" style={{ color: theme.primary }}>
      {children}
    </Tag>
  );
};

export default CustomHeading;

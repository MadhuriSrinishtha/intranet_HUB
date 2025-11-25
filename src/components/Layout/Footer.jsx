import React from "react";
import { useTheme } from "../../contexts/ThemeContext";

const Footer = () => {
  const { theme } = useTheme();

  return (
    <footer
      className="text-center py-3 text-sm border-t mt-auto"
      style={{ background: theme.surface, color: theme.textMuted }}
    >
      © {new Date().getFullYear()} Srinishtha 
    </footer>
  );
};

export default Footer;

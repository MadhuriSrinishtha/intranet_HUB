import React from "react";
import { Search } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";

const SearchBar = ({ value, onChange, placeholder }) => {
  const { theme } = useTheme();

  return (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded-lg border"
      style={{
        borderColor: theme.border,
        background: theme.background,
      }}
    >
      <Search size={18} color={theme.textMuted} />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none text-sm"
        style={{ color: theme.text }}
      />
    </div>
  );
};

export default SearchBar;

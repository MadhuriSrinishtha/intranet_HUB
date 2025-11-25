import React from "react";
import { useTheme } from "../../contexts/ThemeContext";

const Input = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  ...props
}) => {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col space-y-1">
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-medium"
          style={{ color: theme.text }}
        >
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}            
        onChange={onChange}     
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#DD5353] focus:border-transparent transition-all"
        style={{
          borderColor: theme.border,
          color: theme.text,
          backgroundColor: theme.cardBg,
        }}
        {...props}
      />
    </div>
  );
};

export default Input;

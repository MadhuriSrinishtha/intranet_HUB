import React from "react";
import { useTheme } from "../../contexts/ThemeContext";

const Card = ({ title, subtitle, icon: Icon, children, className = "" }) => {
  const { theme } = useTheme();

  return (
    <div
      className={`rounded-2xl p-5 md:p-6 shadow-md border transition-all 
      duration-300 hover:shadow-lg hover:-translate-y-1 bg-white ${className}`}
      style={{
        background: theme.cardBg,
        borderColor: theme.border,
        boxShadow: `0 2px 6px ${theme.shadow}`,
      }}
    >
      {/* Header Section */}
      {(title || Icon || subtitle) && (
        <div className="flex items-center gap-3 mb-4">
          {/* Optional Icon */}
          {Icon && (
            <div
              className="h-10 w-10 flex items-center justify-center rounded-full"
              style={{ background: theme.primary + "20" }}
            >
              <Icon size={20} style={{ color: theme.primary }} />
            </div>
          )}

          <div className="flex flex-col">
            {title && (
              <h2
                className="text-lg md:text-xl font-semibold"
                style={{ color: theme.primary }}
              >
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>
      )}

      {/* Body */}
      <div className="text-gray-700 text-base">{children}</div>
    </div>
  );
};

export default Card;

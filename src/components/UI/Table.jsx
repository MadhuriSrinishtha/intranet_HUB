import React from "react";
import { useTheme } from "../../contexts/ThemeContext";

const Table = ({ headers, data }) => {
  const { theme } = useTheme();

  return (
    <div className="overflow-x-auto rounded-lg border" style={{ borderColor: theme.border }}>
      <table className="min-w-full text-sm">
        <thead style={{ background: theme.accent }}>
          <tr>
            {headers.map((head, index) => (
              <th
                key={index}
                className="px-4 py-2 text-left font-semibold"
                style={{ color: theme.text }}
              >
                {head.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, i) => (
              <tr key={i} className="border-t hover:bg-gray-50" style={{ borderColor: theme.border }}>
                {headers.map((col, j) => (
                  <td key={j} className="px-4 py-2" style={{ color: theme.textSecondary }}>
                    {col.render ? col.render(row[col.key], row, i) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={headers.length}
                className="text-center py-4 text-gray-500"
              >
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

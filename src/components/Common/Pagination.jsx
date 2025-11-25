import React from "react";
import { useTheme } from "../../contexts/ThemeContext";
//import Button from "../Ui/Button";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const { theme } = useTheme();

  return (
    <div className="flex justify-center items-center gap-2 py-3">
      <Button
        label="Prev"
        variant="secondary"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      />
      <span style={{ color: theme.text }}>
        Page {currentPage} of {totalPages}
      </span>
      <Button
        label="Next"
        variant="secondary"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      />
    </div>
  );
};

export default Pagination;

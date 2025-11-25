import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useTheme } from "../../contexts/ThemeContext";

const EmployeeLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <div className="flex w-full h-screen overflow-hidden bg-gray-50">

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* MAIN AREA */}
      <div className="flex flex-col flex-1 lg:ml-64">

        {/* Navbar */}
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Scrollable Content Wrapper */}
        <div
          className="flex-1 overflow-y-auto px-4 md:px-8 pt-[110px] pb-20"
          style={{
            background: theme.background,
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {/* Hide Chrome scrollbar */}
          <style>
            {`
              div::-webkit-scrollbar { 
                display: none;
              }
            `}
          </style>

          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>

        {/* Footer (fixed bottom) */}
        <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-20">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default EmployeeLayout;

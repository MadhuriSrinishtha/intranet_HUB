import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  CalendarDays,
} from "lucide-react";

import {
  FaHeadset,
  FaTasks,
  FaChartLine,
  FaProjectDiagram,
  FaBook,
  FaPalette,
  FaMoneyCheckAlt,
  FaPlane,
} from "react-icons/fa";

import { useTheme } from "../../contexts/ThemeContext";

const Sidebar = ({ open, toggleSidebar }) => {
  const { theme } = useTheme();

  const navItems = [
    { name: "Dashboard", path: "/employee/dashboard", icon: LayoutDashboard },
    { name: "Company Policies", path: "/employee/company-policies", icon: FileText },
    { name: "HR Zone", path: "/employee/hr-zone", icon: CalendarDays },
  ];

  const disabledItems = [
    { name: "IT Helpdesk", icon: <FaHeadset /> },
    { name: "Projects & Tasks", icon: <FaTasks /> },
    { name: "Performance Tracker", icon: <FaChartLine /> },
    { name: "PMO / Execution", icon: <FaProjectDiagram /> },
    { name: "Knowledge Base", icon: <FaBook /> },
    { name: "Brand Assets", icon: <FaPalette /> },
    { name: "Finance Tools", icon: <FaMoneyCheckAlt /> },
    { name: "Regional & Travel", icon: <FaPlane /> },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-lg flex flex-col
        border-r transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
        style={{ borderRightColor: "#e5e7eb" }}
      >

        {/* HEADER */}
        <div
          className="h-20 flex items-center px-6 border-b"
          style={{ borderColor: "#e5e7eb" }}
        >
          <img
            src="/image.png"
            alt="Logo"
            className="h-10 w-10 rounded-full object-cover mr-3"
          />
          <h1 className="text-lg font-semibold text-gray-800 tracking-wide">
            Hub.Srinishtha
          </h1>
        </div>

        {/* MENU — scrollable but hidden scrollbar */}
        <div
          className="flex-1 px-3 py-2 space-y-1 overflow-y-auto"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <style>
            {`
              div::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>

          {/* ACTIVE MENU ITEMS */}
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive ? "text-white shadow-sm" : "text-gray-700"
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? theme.primary : "transparent",
              })}
              onClick={() => window.innerWidth < 1024 && toggleSidebar()}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </NavLink>
          ))}

          {/* DISABLED ITEMS */}
          {disabledItems.map((item) => (
            <div
              key={item.name}
              className="flex items-center px-4 py-3 rounded-lg text-sm font-medium
              text-gray-700 cursor-not-allowed select-none"
            >
              <span className="h-5 w-5 mr-3 text-gray-500">
                {item.icon}
              </span>
              {item.name}
            </div>
          ))}
        </div>

        {/* FOOTER (always bottom-aligned) */}
        <div
          className="p-4 border-t text-center"
          style={{ borderColor: "#e5e7eb" }}
        >
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Srinishtha
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

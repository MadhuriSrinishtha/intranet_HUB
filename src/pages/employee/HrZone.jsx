import React from "react";
import { useNavigate } from "react-router-dom";
import CustomHeading from "../../components/Ui/CustomHeading";
import { useTheme } from "../../contexts/ThemeContext";

import {
  FaBuilding,
  FaUsers,
  FaMoneyBillWave,
  FaClock,
  FaCalendarAlt,
} from "react-icons/fa";

const HrZone = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const cardData = [
    {
      icon: <FaBuilding size={30} />,
      title: "Company Policies",
      description: "HR policies & guidelines",
      path: "/employee/company-policies",
    },
    {
      icon: <FaUsers size={30} />,
      title: "Employee Directory",
      description: "Team member information",
      path: "/employee/employee-directory",
    },
    {
      icon: <FaMoneyBillWave size={30} />,
      title: "Compensation & Benefits",
      description: "Salary and benefits information",
      path: "/employee/compensation-benefits",
    },
    {
      icon: <FaClock size={30} />,
      title: "Apply Leave",
      description: "Submit leave requests",
      path: "/employee/leave-management",
    },
    {
      icon: <FaClock size={30} />,
      title: "Leave History",
      description: "View previous leave logs",
      path: "/employee/leave-management",
    },
    {
      icon: <FaCalendarAlt size={30} />,
      title: "Holidays Calendar",
      description: "Company holidays & events",
      path: "/employee/holidays-calendar",
    },
  ];

  return (
    <div className="space-y-8">

      {/* PAGE TITLE */}
      <CustomHeading level={2}>HR Zone</CustomHeading>

      {/* CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {cardData.map((item, index) => (
          <div
            key={index}
            onClick={() => navigate(item.path)}
            className="group rounded-xl cursor-pointer border shadow-sm 
            hover:shadow-xl hover:-translate-y-1 transition-all duration-300 
            flex flex-col justify-center items-center text-center p-6 h-46"
            style={{
              background: theme.cardBg,
              borderColor: theme.border,
              boxShadow: `0 2px 5px ${theme.shadow}`,
            }}
          >
            {/* ICON */}
            <div
              className="p-3 rounded-full mb-3 transition-all group-hover:scale-110"
              style={{
                background: theme.primary + "22",
                color: theme.primary,
              }}
            >
              {item.icon}
            </div>

            {/* TITLE */}
            <h3
              className="text-lg font-semibold mb-1 group-hover:translate-y-1 transition-all"
              style={{ color: theme.primary }}
            >
              {item.title}
            </h3>

            {/* DESCRIPTION */}
            <p
              className="text-sm opacity-80 leading-relaxed"
              style={{ color: theme.textSecondary }}
            >
              {item.description}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
};

export default HrZone;

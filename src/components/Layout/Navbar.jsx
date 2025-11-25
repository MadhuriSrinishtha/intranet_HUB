import React from "react";
import { Menu } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";

const Navbar = ({ toggleSidebar }) => {
  const { theme } = useTheme();
  const employeeName =
    localStorage.getItem("employeeName") ||
    sessionStorage.getItem("employeeName") ||
    "Guest";

  const firstName = employeeName.split(" ")[0];

  return (
    <nav className="fixed top-0 left-0 lg:left-64 right-0 z-30">

      {/* Compact Gradient Banner */}
      <div
        className="relative w-full h-20 bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600
        flex flex-col justify-center items-center text-center overflow-hidden shadow-md"
      >
        {/* Mobile Menu Button */}
        <button
          onClick={toggleSidebar}
          className="absolute top-3 left-4 lg:hidden bg-white/30 p-2 rounded-md hover:bg-white/50 transition"
        >
          <Menu className="text-white" size={20} />
        </button>

        {/* Welcome Text */}
        <h1 className="text-xl md:text-2xl font-semibold text-white drop-shadow">
          Welcome, {firstName}
        </h1>
        

        {/* Smaller Wave */}
        <div className="absolute bottom-0 w-full rotate-180 overflow-hidden leading-[0]">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-[50px]"
          >
            <path
              d="M0,0V46.29c47.75,22,103.9,29,158.36,17.39C254,46,320,2,400,0s153.44,34.21,231.94,49.08C744,78,813,57,875,38.67c60.86-18,112.17-26,169-1.22V0Z"
              fill="#1e3a8a"
            />
          </svg>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;

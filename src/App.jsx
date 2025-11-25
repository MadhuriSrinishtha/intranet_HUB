import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { ThemeProvider } from "./contexts/ThemeContext";
import { useAuthStore } from "./store/authStore";

import AdminRoutes from "./routes/AdminRoutes";
import EmployeeRoutes from "./routes/EmployeeRoutes";
import AuthRoutes from "./routes/AuthRoutes";
import Loader from "./components/Ui/Loader";

const App = () => {
  const { isAuthenticated, user } = useAuthStore();
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timeout);
  }, []);

  // ✅ Move Loader *inside* ThemeProvider
  if (loading)
    return (
      <ThemeProvider>
        <Loader />
      </ThemeProvider>
    );

  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* 🔐 Auth routes */}
          <Route path="/*" element={<AuthRoutes />} />

          {/* 👨‍💼 Employee routes */}
          {isAuthenticated && user?.role === "employee" && (
            <Route path="/employee/*" element={<EmployeeRoutes />} />
          )}

          {/* 🧑‍💼 Admin routes */}
          {isAuthenticated && user?.role === "admin" && (
            <Route path="/admin/*" element={<AdminRoutes />} />
          )}

          {/* 🚀 Default redirect */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to={`/${user?.role}/dashboard`} replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../components/Layout/AdminLayout";
import ProtectedRoute from "../components/Layout/ProtectedRoute";

import Dashboard from "../pages/admin/Dashboard";
import EmployeeDirectory from "../pages/admin/EmployeeDirectory";
import CompanyPolicies from "../pages/admin/CompanyPolicies";
import HrZone from "../pages/admin/HrZone";

const AdminRoutes = () => {
  return (
    <ProtectedRoute role="admin">
      <AdminLayout>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employee-directory" element={<EmployeeDirectory />} />
          <Route path="/company-policies" element={<CompanyPolicies />} />
          <Route path="/hr-zone" element={<HrZone />} />
          {/* Redirect base admin route */}
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </AdminLayout>
    </ProtectedRoute>
  );
};

export default AdminRoutes;

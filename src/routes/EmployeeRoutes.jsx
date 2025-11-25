import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import EmployeeLayout from "../components/Layout/EmployeeLayout";
import ProtectedRoute from "../components/Layout/ProtectedRoute";

import Dashboard from "../pages/employee/Dashboard";
import CompanyPolicies from "../pages/employee/CompanyPolicies";
import CompensationBenefits from "../pages/employee/CompensationBenefits";
import EmployeeDirectory from "../pages/employee/EmployeeDirectory";
import HrZone from "../pages/employee/HrZone";

const EmployeeRoutes = () => {
  return (
    <ProtectedRoute role="employee">
      <EmployeeLayout>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/company-policies" element={<CompanyPolicies />} />
          <Route path="/compensation-benefits" element={<CompensationBenefits />} />
          <Route path="/employee-directory" element={<EmployeeDirectory />} />
          <Route path="/hr-zone" element={<HrZone />} />
          {/* Redirect base employee route */}
          <Route path="*" element={<Navigate to="/employee/dashboard" replace />} />
        </Routes>
      </EmployeeLayout>
    </ProtectedRoute>
  );
};

export default EmployeeRoutes;

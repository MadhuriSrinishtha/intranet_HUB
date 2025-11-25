import React, { useEffect, useState } from "react";
import SearchBar from "../../components/Ui/SearchBar";
import Table from "../../components/Ui/Table";
import CustomHeading from "../../components/Ui/CustomHeading";
import Loader from "../../components/Ui/Loader";
import EmptyState from "../../components/Common/EmptyState";
import { useTheme } from "../../contexts/ThemeContext";
import { api } from "../../store/api";

const EmployeeDirectory = () => {
  const { theme } = useTheme();
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all employees
  const fetchEmployees = async () => {
    try {
      const res = await api.get("employee/employees", { auth: true });
      setEmployees(res.data || []);
      setFilteredEmployees(res.data || []);
    } catch (error) {
      console.error("Error fetching employee data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // ✅ Filter employees by name
  useEffect(() => {
    const results = employees.filter((emp) =>
      emp.name?.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredEmployees(results);
  }, [search, employees]);

  if (loading) return <Loader />;

  const headers = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "designation", label: "Designation" },
    { key: "department", label: "Department" },
    { key: "email", label: "Email" },
  ];

  return (
    <div className="space-y-6">
      {/* Heading */}
      <CustomHeading level={2}>Employee Directory</CustomHeading>

      {/* Search */}
      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search employees by name..."
      />

      {/* Table or Empty State */}
      {filteredEmployees.length > 0 ? (
        <div className="overflow-x-auto">
          <Table headers={headers} data={filteredEmployees} />
        </div>
      ) : (
        <EmptyState message="No employees found." />
      )}
    </div>
  );
};

export default EmployeeDirectory;

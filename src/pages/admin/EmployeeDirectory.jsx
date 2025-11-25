import React, { useEffect, useState } from "react";
import Table from "../../components/Ui/Table";
import SearchBar from "../../components/Ui/SearchBar";
import CustomHeading from "../../components/Ui/CustomHeading";
import Loader from "../../components/Ui/Loader";
import { useTheme } from "../../contexts/ThemeContext";
import { api } from "../../store/api";

const EmployeeDirectory = () => {
  const { theme } = useTheme();
  const [employees, setEmployees] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchEmployees = async () => {
    try {
      const res = await api.get("admin/employees", { auth: true });
      setEmployees(res.data || []);
      setFiltered(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    setFiltered(
      employees.filter((emp) =>
        emp.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, employees]);

  if (loading) return <Loader />;

  const headers = [
    { key: "name", label: "Name" },
    { key: "department", label: "Department" },
    { key: "email", label: "Email" },
  ];

  return (
    <div className="space-y-6">
      <CustomHeading level={2}>Employee Directory</CustomHeading>

      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search employees..."
      />

      <Table headers={headers} data={filtered} />
    </div>
  );
};

export default EmployeeDirectory;

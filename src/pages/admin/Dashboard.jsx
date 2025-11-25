import React, { useEffect, useState } from "react";
import Card from "../../components/Ui/Card";
import CustomHeading from "../../components/Ui/CustomHeading";
import Table from "../../components/Ui/Table";
import Loader from "../../components/Ui/Loader";
import { useTheme } from "../../contexts/ThemeContext";
import { api } from "../../store/api";

const Dashboard = () => {
  const { theme } = useTheme();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await api.get("admin/dashboard", { auth: true });
      setStats(res.data || {});
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  const headers = [
    { key: "name", label: "Department" },
    { key: "count", label: "Employees" },
  ];

  return (
    <div className="space-y-6">
      <CustomHeading level={2}>Admin Dashboard</CustomHeading>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Total Employees">
          <p style={{ color: theme.secondary, fontWeight: 600 }}>
            {stats?.employees || 0}
          </p>
        </Card>
        <Card title="Active Projects">
          <p style={{ color: theme.primary, fontWeight: 600 }}>
            {stats?.projects || 0}
          </p>
        </Card>
        <Card title="Pending Leave Requests">
          <p style={{ color: theme.warning, fontWeight: 600 }}>
            {stats?.pendingLeaves || 0}
          </p>
        </Card>
      </div>

      {/* Employee Distribution */}
      <Card title="Employee Distribution by Department">
        <Table headers={headers} data={stats?.departments || []} />
      </Card>
    </div>
  );
};

export default Dashboard;

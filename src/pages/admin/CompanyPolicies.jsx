import React, { useEffect, useState } from "react";
import Card from "../../components/Ui/Card";
import CustomHeading from "../../components/Ui/CustomHeading";
import Loader from "../../components/Ui/Loader";
import { useTheme } from "../../contexts/ThemeContext";
import { api } from "../../store/api";

const CompanyPolicies = () => {
  const { theme } = useTheme();
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPolicies = async () => {
    try {
      const res = await api.get("admin/policies", { auth: true });
      setPolicies(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <CustomHeading level={2}>Company Policies</CustomHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {policies.map((policy, i) => (
          <Card key={i} title={policy.title}>
            <p style={{ color: theme.textSecondary }}>{policy.description}</p>
            <a
              href={policy.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-sm font-medium"
              style={{ color: theme.primary }}
            >
              View Policy →
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CompanyPolicies;

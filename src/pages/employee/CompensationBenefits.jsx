import React, { useEffect, useState } from "react";
import Card from "../../components/Ui/Card";
import CustomHeading from "../../components/Ui/CustomHeading";
import Loader from "../../components/Ui/Loader";
import { useTheme } from "../../contexts/ThemeContext";
import { api } from "../../store/api";

const CompensationBenefits = () => {
  const { theme } = useTheme();
  const [benefits, setBenefits] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBenefits = async () => {
    try {
      const res = await api.get("employee/benefits", { auth: true });
      setBenefits(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBenefits();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <CustomHeading level={2}>Compensation & Benefits</CustomHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {benefits.map((b, i) => (
          <Card key={i} title={b.title}>
            <p style={{ color: theme.textSecondary }}>{b.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CompensationBenefits;

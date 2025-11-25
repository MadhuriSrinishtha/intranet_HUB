import React from "react";
import Card from "../../components/Ui/Card";
import CustomHeading from "../../components/Ui/CustomHeading";
import Button from "../../components/Ui/Button";
import { useTheme } from "../../contexts/ThemeContext";

const HrZone = () => {
  const { theme } = useTheme();

  return (
    <div className="space-y-6">
      <CustomHeading level={2}>HR Zone</CustomHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Leave Requests">
          <p style={{ color: theme.textSecondary }}>
            Review employee leave requests and approve/reject.
          </p>
          <Button label="View Requests" />
        </Card>

        <Card title="Performance Reviews">
          <p style={{ color: theme.textSecondary }}>
            Manage performance evaluations and goals.
          </p>
          <Button label="Open Dashboard" />
        </Card>
      </div>
    </div>
  );
};

export default HrZone;

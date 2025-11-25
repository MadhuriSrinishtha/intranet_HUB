import React, { useEffect, useState } from "react";
import Card from "../../components/Ui/Card";
import CustomHeading from "../../components/Ui/CustomHeading";
import Loader from "../../components/Ui/Loader";
import { useTheme } from "../../contexts/ThemeContext";

const Dashboard = () => {
  const { theme } = useTheme();

  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({});
  const [notifications, setNotifications] = useState([]);
  const [events, setEvents] = useState([]);

  // Dummy Data
  useEffect(() => {
    setTimeout(() => {
      setMetrics({
        leaves: 5,
        events: 2,
        projects: 4,
      });

      setNotifications([
        { title: "HR Policy Updated: Remote Work Options", time: "2 hours ago" },
        { title: "New Announcement: Quarterly Townhall", time: "5 hours ago" },
        { title: "Your Leave Request is Approved", time: "Yesterday" },
      ]);

      setEvents([
        { name: "Team Lunch", date: "Feb 28, 2025" },
        { name: "Annual Day", date: "Mar 10, 2025" },
      ]);

      setLoading(false);
    }, 900);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-10">

      {/* Welcome Title */}
      <CustomHeading level={2}>Welcome Back!</CustomHeading>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Available Leaves">
          <p style={{ color: theme.primary }} className="font-bold text-2xl">
            {metrics.leaves}
          </p>
        </Card>

        <Card title="Upcoming Events">
          <p style={{ color: theme.secondary }} className="font-bold text-2xl">
            {metrics.events}
          </p>
        </Card>

        <Card title="Assigned Projects">
          <p style={{ color: theme.warning }} className="font-bold text-2xl">
            {metrics.projects}
          </p>
        </Card>
      </div>

      {/* 🔔 Notifications Section */}
      <div className="space-y-4">
        <CustomHeading level={3}>Notifications</CustomHeading>

        <div className="space-y-4">
          {notifications.map((note, index) => (
            <div
              key={index}
              className="p-4 rounded-xl shadow bg-white flex items-start gap-4 
              animate-notif opacity-0"
              style={{ "--delay": `${index * 150}ms` }}
            >
              {/* Animated Dot */}
              <div className="relative">
                <span
                  className="h-3 w-3 rounded-full absolute top-1.5 left-1"
                  style={{ background: theme.primary }}
                ></span>

                <span
                  className="h-3 w-3 rounded-full absolute animate-ping opacity-60"
                  style={{ background: theme.primary }}
                ></span>
              </div>

              {/* Text */}
              <div>
                <p className="font-medium text-gray-800">{note.title}</p>
                <p className="text-xs text-gray-500 mt-1">{note.time}</p>
              </div>
            </div>
          ))}
        </div>

        {notifications.length === 0 && (
          <p className="text-gray-500 text-sm">No new notifications.</p>
        )}
      </div>

      {/* Events */}
      <div className="space-y-4">
        <CustomHeading level={3}>Upcoming Events</CustomHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((event, i) => (
            <div
              key={i}
              className="p-4 bg-white rounded-xl border shadow flex justify-between items-center"
            >
              <p className="font-medium text-gray-700">{event.name}</p>
              <span
                className="text-sm px-3 py-1 rounded-full"
                style={{
                  background: theme.primary + "20",
                  color: theme.primary,
                }}
              >
                {event.date}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes notif {
            0% {
              opacity: 0;
              transform: translateY(10px) scale(0.98);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          .animate-notif {
            animation: notif 0.45s ease forwards;
            animation-delay: var(--delay);
          }
        `}
      </style>
    </div>
  );
};

export default Dashboard;

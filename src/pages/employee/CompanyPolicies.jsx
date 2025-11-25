import React, { useEffect, useState } from "react";
import CustomHeading from "../../components/Ui/CustomHeading";
import Loader from "../../components/Ui/Loader";
import { useTheme } from "../../contexts/ThemeContext";

// lucide icons
import { Eye, Download } from "lucide-react";

const CompanyPolicies = () => {
  const { theme } = useTheme();
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dummy realistic data
  const dummyPolicies = [
    {
      title: "Leave Policy 2024",
      category: "HR Policy",
      description: "Details on annual leave, sick leave, and holiday calendar.",
      file_url: "/docs/leave_policy.pdf",
    },
    {
      title: "IT Security & Password Policy",
      category: "IT Policy",
      description:
        "Guidelines around device security, password creation, MFA & VPN usage.",
      file_url: "/docs/it_security.pdf",
    },
    {
      title: "Travel & Reimbursement Policy",
      category: "Finance",
      description:
        "Rules for travel bookings, lodging, per diem & reimbursement approvals.",
      file_url: "/docs/travel_policy.pdf",
    },
    {
      title: "Code of Conduct",
      category: "General",
      description:
        "Professional behavior, ethics, and compliance expectations for employees.",
      file_url: "/docs/code_of_conduct.pdf",
    },
  ];

  useEffect(() => {
    setTimeout(() => {
      setPolicies(dummyPolicies);
      setLoading(false);
    }, 600);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">
      <CustomHeading level={2}>Company Policies</CustomHeading>

      {/* POLICIES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {policies.map((p, i) => (
          <div
            key={i}
            className="rounded-xl p-6 border shadow-md backdrop-blur-sm 
                       hover:shadow-lg hover:-translate-y-1 transition-all h-48"
            style={{
              background: theme.cardBg,
              borderColor: theme.border,
              boxShadow: `0 2px 6px ${theme.shadow}`,
            }}
          >
            {/* Category Tag */}
            <span
              className="text-xs px-3 py-1 rounded-full font-semibold"
              style={{
                background: theme.primary + "22",
                color: theme.primary,
              }}
            >
              {p.category}
            </span>

            {/* Title */}
            <h3
              className="text-xl font-semibold mt-3"
              style={{ color: theme.primary }}
            >
              {p.title}
            </h3>

            {/* Description */}
            <p
              className="text-sm mt-2 leading-relaxed"
              style={{ color: theme.textSecondary }}
            >
              {p.description}
            </p>

            {/* Actions */}
            <div className="mt-5 flex justify-end gap-5">

              {/* VIEW ICON */}
              <a
                href={p.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group"
              >
                <Eye
                  className="h-5 w-5 transition-all duration-200 group-hover:scale-110"
                  style={{ color: theme.primary }}
                />
                <span
                  className="absolute -top-8 left-1/2 -translate-x-1/2 
                             bg-black text-white text-xs px-2 py-1 rounded
                             opacity-0 group-hover:opacity-100 transition 
                             pointer-events-none"
                >
                  View
                </span>
              </a>

              {/* DOWNLOAD ICON */}
              <a href={p.file_url} download className="relative group">
                <Download
                  className="h-5 w-5 transition-all duration-200 group-hover:scale-110"
                  style={{ color: theme.primary }}
                />
                <span
                  className="absolute -top-8 left-1/2 -translate-x-1/2 
                             bg-black text-white text-xs px-2 py-1 rounded
                             opacity-0 group-hover:opacity-100 transition 
                             pointer-events-none"
                >
                  Download
                </span>
              </a>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyPolicies;

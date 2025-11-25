import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Ui/Input";
import Button from "../../components/Ui/Button";
import AlertBox from "../../components/Common/AlertBox";
import { useTheme } from "../../contexts/ThemeContext";
import { useAuthStore } from "../../store/authStore";

const Login = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const [role, setRole] = useState("employee");
  const [form, setForm] = useState({ email: "", password: "", employeeId: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Simulated local login (no API yet)
  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (
        (role === "admin" &&
          form.email === "admin@example.com" &&
          form.password === "admin123") ||
        (role === "employee" &&
          form.email === "employee@example.com" &&
          form.password === "employee123")
      ) {
        setUser({
          full_name: role === "admin" ? "Admin User" : "Employee User",
          role,
          email: form.email,
        });
        navigate(`/${role}/dashboard`);
      } else {
        setError("Invalid credentials. Try admin@example.com or employee@example.com");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: theme.gradient }}
    >
      <div
        className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md space-y-4"
        style={{
          boxShadow: `0 4px 10px ${theme.shadow}`,
        }}
      >
        {/* Header */}
        <h1
          className="text-2xl font-bold text-center"
          style={{ color: theme.primary }}
        >
          {role === "admin" ? "Admin Login" : "Employee Login"}
        </h1>

        {/* Role Toggle */}
        <div className="flex justify-center space-x-4">
          <button
            type="button"
            className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
              role === "employee"
                ? "bg-[#DD5353] text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setRole("employee")}
          >
            Employee
          </button>
          <button
            type="button"
            className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
              role === "admin"
                ? "bg-[#DD5353] text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>

        {/* Error message */}
        {error && <AlertBox type="error" message={error} />}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-3">
          {role === "employee" && (
            <Input
              label="Employee ID"
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              placeholder="Enter your Employee ID"
              required
            />
          )}
          <Input
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
          <Input
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <Button
            label={loading ? "Logging in..." : "Login"}
            type="submit"
            full
          />
        </form>

        {/* Hint */}
        <p className="text-xs text-center text-gray-500 mt-2">
          <span className="block">💡 Try sample credentials:</span>
          <span className="block">Admin: admin@example.com / admin123</span>
          <span className="block">Employee: employee@example.com / employee123</span>
        </p>
      </div>
    </div>
  );
};

export default Login;

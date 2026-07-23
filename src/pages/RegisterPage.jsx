import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/authService.js";

const DEPARTMENTS = [
  "Engineering", "Finance", "HR",
  "Marketing", "Operations", "Sales"
];

const ROLES = ["EMPLOYEE", "MANAGER", "FINANCE", "ADMIN"];

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "", email: "", password: "",
    confirmPassword: "", role: "EMPLOYEE", departmentId: ""
  });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value });

 const handleRegister = async () => {
  if (!form.fullName || !form.email ||
      !form.password || !form.confirmPassword) {
    setError("All fields are required");
    return;
  }
  if (form.password !== form.confirmPassword) {
    setError("Passwords do not match");
    return;
  }
  if (form.password.length < 6) {
    setError("Password must be at least 6 characters");
    return;
  }

  setLoading(true);
  setError("");

  try {
    await register({
      fullName: form.fullName,
      email:    form.email,
      password: form.password,
      role:     form.role,
    });

    setSuccess(true);
    setTimeout(() => navigate("/login"), 2000);

  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Registration failed. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

  const inputStyle = {
    width: "100%",
    padding: "11px 14px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    background: "#f8fafc"
  };

  const labelStyle = {
    display: "block", fontSize: "13px",
    fontWeight: "600", color: "#374151",
    marginBottom: "6px"
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1B3A6B 0%, #2E5FA3 50%, #0E9CDB 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      fontFamily: "'Segoe UI', sans-serif"
    }}>
      <div style={{
        background: "white",
        borderRadius: "24px",
        padding: "48px",
        width: "100%",
        maxWidth: "520px",
        boxShadow: "0 25px 60px rgba(0,0,0,0.3)"
      }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "40px", marginBottom: "8px" }}>💼</div>
          <h2 style={{
            fontSize: "24px", fontWeight: "700",
            color: "#1B3A6B", margin: "0 0 6px"
          }}>
            Create Account
          </h2>
          <p style={{
            color: "#64748b", fontSize: "14px", margin: 0
          }}>
            Join ExpenseFlow AI today
          </p>
        </div>

        {/* Success */}
        {success && (
          <div style={{
            background: "#f0fdf4",
            border: "1px solid #86efac",
            borderRadius: "10px",
            padding: "14px 16px",
            marginBottom: "20px",
            color: "#15803d",
            fontSize: "14px",
            textAlign: "center"
          }}>
            ✅ Registration successful! Redirecting to login...
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={{
            background: "#fef2f2",
            border: "1px solid #fecaca",
            borderRadius: "10px",
            padding: "12px 16px",
            marginBottom: "20px",
            color: "#dc2626",
            fontSize: "13px"
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Form grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
          marginBottom: "16px"
        }}>
          <div>
            <label style={labelStyle}>Full Name</label>
            <input
              style={inputStyle}
              placeholder="John Doe"
              value={form.fullName}
              onChange={update("fullName")}
              onFocus={e => e.target.style.borderColor = "#2E5FA3"}
              onBlur={e  => e.target.style.borderColor = "#e2e8f0"}
            />
          </div>
          <div>
            <label style={labelStyle}>Role</label>
            <select
              style={{ ...inputStyle, cursor: "pointer" }}
              value={form.role}
              onChange={update("role")}
            >
              {ROLES.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={labelStyle}>Email Address</label>
          <input
            style={inputStyle}
            type="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={update("email")}
            onFocus={e => e.target.style.borderColor = "#2E5FA3"}
            onBlur={e  => e.target.style.borderColor = "#e2e8f0"}
          />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
          marginBottom: "24px"
        }}>
          <div>
            <label style={labelStyle}>Password</label>
            <input
              style={inputStyle}
              type="password"
              placeholder="Min 6 characters"
              value={form.password}
              onChange={update("password")}
              onFocus={e => e.target.style.borderColor = "#2E5FA3"}
              onBlur={e  => e.target.style.borderColor = "#e2e8f0"}
            />
          </div>
          <div>
            <label style={labelStyle}>Confirm Password</label>
            <input
              style={inputStyle}
              type="password"
              placeholder="Repeat password"
              value={form.confirmPassword}
              onChange={update("confirmPassword")}
              onFocus={e => e.target.style.borderColor = "#2E5FA3"}
              onBlur={e  => e.target.style.borderColor = "#e2e8f0"}
            />
          </div>
        </div>

        {/* Register button */}
        <button
          onClick={handleRegister}
          disabled={loading || success}
          style={{
            width: "100%",
            padding: "13px",
            background: loading
              ? "#93c5fd"
              : "linear-gradient(90deg, #1B3A6B, #2E5FA3)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: loading ? "not-allowed" : "pointer",
            marginBottom: "16px"
          }}
        >
          {loading ? "⏳ Creating account..." : "Create Account →"}
        </button>

        {/* Login link */}
        <p style={{
          textAlign: "center",
          fontSize: "14px",
          color: "#64748b",
          margin: 0
        }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{
              color: "#2E5FA3",
              fontWeight: "600",
              cursor: "pointer",
              textDecoration: "underline"
            }}
          >
            Sign in here
          </span>
        </p>
      </div>
    </div>
  );
}
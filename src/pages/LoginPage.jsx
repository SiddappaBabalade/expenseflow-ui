import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { login as loginApi } from "../services/authService.js";
import "../styles/LoginPage.css";


export default function LoginPage() {
  const navigate  = useNavigate();
  const { login } = useAuth();

  // ── ALL states must be here ──────────────────
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");      // ← this was missing
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);
  // ─────────────────────────────────────────────

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await loginApi(email, password);
      login({
        id:       response.id,
        fullName: response.fullName,
        email:    response.email,
        role:     response.role
      }, response.token);
      navigate("/dashboard");
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

 
  return (
    <div className="login-wrapper">
      <div className="login-card">

        {/* Left panel */}
        <div className="login-left">
          <div className="login-left-logo">💼</div>
          <h1>ExpenseFlow AI</h1>
          <p><b>Automated Employee Reimbursement Portal with AI-powered OCR and Fraud Detection</b></p>
          <div className="login-features">
            {[
              { icon: "🤖", text: "AI Receipt Scanner" },
              { icon: "🛡️", text: "Fraud Detection Engine" },
              { icon: "📊", text: "Real-time Analytics" },
              { icon: "🔐", text: "Role-based Access Control" },
            ].map((f, i) => (
              <div key={i} className="login-feature-item">
                <span>{f.icon}</span>
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="login-right">
          <h2>Welcome back 👋</h2>
          <p>Sign in to your account to continue</p>

          {error && (
            <div className="login-error">⚠️ {error}</div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <span className="input-icon"></span>
              <input
                className="form-input"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
          </div>

          <div className="form-group form-group-last">
            <label>Password</label>
            <div className="input-wrapper">
              <span className="input-icon"></span>
              <input
                className="form-input form-input-password"
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                className="toggle-password"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <button
            className="btn-primary"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "⏳ Signing in..." : "Sign In →"}
          </button>

          <p className="login-register-link">
            Don't have an account?{" "}
            <span onClick={() => navigate("/register")}>
              Register here
            </span>
          </p>

          {/* <div className="demo-box">
            <p className="demo-box-title">🧪 Demo Credentials</p>
            {[
              { role: "Employee", email: "ravi@demo.com",    pass: "123456" },
              { role: "Manager",  email: "manager@demo.com", pass: "123456" },
            ].map((d, i) => (
              <div
                key={i}
                className="demo-row"
                onClick={() => {
                  setEmail(d.email);
                  setPassword(d.pass);
                }}
              >
                <strong>{d.role}:</strong>
                <span>{d.email} / {d.pass}</span>
              </div>
            ))}
            <p className="demo-hint">
              💡 Click a row to auto-fill credentials
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
}
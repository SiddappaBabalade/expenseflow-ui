import { useState } from "react";
import { requestPasswordReset, confirmPasswordReset } from "../services/authService.js";

export default function ForgotPasswordModal({ isOpen, onClose }) {
  const [step, setStep] = useState("email"); // "email" | "reset" | "success"
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setStep("email");
    setEmail("");
    setCode("");
    setNewPassword("");
    setConfirmPassword("");
    setError("");
    onClose();
  };

  const handleSendCode = async () => {
    if (!email) {
      setError("Please enter your email address");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await requestPasswordReset(email);
      setStep("reset");
    } catch {
      setError("Couldn't send a reset code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!code || !newPassword || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await confirmPasswordReset(email, code, newPassword);
      setStep("success");
    } catch {
      setError("That code is invalid or expired. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="premium-modal-overlay" onClick={resetAndClose}>
      <div className="premium-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="premium-modal-close" onClick={resetAndClose} aria-label="Close">
          ✕
        </button>

        {step === "email" && (
          <>
            <h3>Reset your password</h3>
            <p className="premium-modal-sub">
              Enter your email and we'll send a 6-digit code to reset your password.
            </p>

            {error && <div className="premium-alert-error">⚠️ {error}</div>}

            <div className="premium-input-field">
              <label>Email Address</label>
              <div className="premium-input-wrapper">
                <span className="premium-field-icon">✉️</span>
                <input
                  type="email"
                  placeholder="your-email@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendCode()}
                  autoFocus
                />
              </div>
            </div>

            <button className="premium-action-btn" onClick={handleSendCode} disabled={loading}>
              {loading ? "⏳ Sending..." : "Send reset code"}
            </button>
          </>
        )}

        {step === "reset" && (
          <>
            <h3>Set a new password</h3>
            <p className="premium-modal-sub">
              We sent a 6-digit code to <strong>{email}</strong>. Enter it below with your new password.
            </p>

            {error && <div className="premium-alert-error">⚠️ {error}</div>}

            <div className="premium-input-field">
              <label>Verification Code</label>
              <div className="premium-input-wrapper">
                <span className="premium-field-icon">🔢</span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                />
              </div>
            </div>

            <div className="premium-input-field">
              <label>New Password</label>
              <div className="premium-password-wrapper">
                <span className="premium-field-icon">🔒</span>
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="premium-input-field">
              <label>Confirm Password</label>
              <div className="premium-password-wrapper">
                <span className="premium-field-icon">🔒</span>
                <input
                  type="password"
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleResetPassword()}
                />
              </div>
            </div>

            <button className="premium-action-btn" onClick={handleResetPassword} disabled={loading}>
              {loading ? "⏳ Resetting..." : "Reset password"}
            </button>
          </>
        )}

        {step === "success" && (
          <>
            <h3>Password updated</h3>
            <div className="premium-modal-success">
              <strong>You're all set</strong>
              Your password has been changed. You can now log in with your new password.
            </div>
            <button
              className="premium-action-btn"
              style={{ marginTop: "20px" }}
              onClick={resetAndClose}
            >
              Back to log in
            </button>
          </>
        )}
      </div>
    </div>
  );
}
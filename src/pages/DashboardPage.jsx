import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { getDashboard } from "../services/employeeService.js";
import { getMyExpenses } from "../services/expenseService.js";
import "../styles/DashboardPage.css";

export default function DashboardPage() {
  const { user } = useAuth();
  const [summary, setSummary]   = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [summaryData, expenseData] = await Promise.all([
          getDashboard(),
          getMyExpenses()
        ]);
        setSummary(summaryData);
        setExpenses(expenseData);
      } catch (err) {
        setError("Failed to load dashboard data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "APPROVED":
      case "FINANCE_APPROVED":
      case "REIMBURSED":   return { bg: "#f0fdf4", color: "#15803d" };
      case "SUBMITTED":
      case "UNDER_REVIEW": return { bg: "#eff6ff", color: "#1d4ed8" };
      case "MANAGER_APPROVED": return { bg: "#fefce8", color: "#a16207" };
      case "REJECTED":     return { bg: "#fef2f2", color: "#dc2626" };
      default:             return { bg: "#f8fafc", color: "#64748b" };
    }
  };

  if (loading) return (
    <div className="dashboard-loader">
      <div className="spinner" />
      <p>Loading dashboard...</p>
    </div>
  );

  return (
    <div className="dashboard-wrapper">

      {/* ── Welcome banner ── */}
      <div className="dashboard-banner">
        <h1>👋 Welcome back, {user?.fullName}!</h1>
        <p>
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
          })} • Role: {user?.role}
        </p>
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="dashboard-error">⚠️ {error}</div>
      )}

      {/* ── Top stats row — 3 cards ── */}
      <div className="stats-grid-top">
        {[
          {
            label: "Total Expenses",
            value: summary?.totalExpenses ?? 0,
            icon: "📋",
            bg: "#eff6ff",
            color: "#1d4ed8"
          },
          {
            label: "Pending",
            value: summary?.pendingExpenses ?? 0,
            icon: "⏳",
            bg: "#fefce8",
            color: "#a16207"
          },
          {
            label: "Approved",
            value: summary?.approvedExpenses ?? 0,
            icon: "✅",
            bg: "#f0fdf4",
            color: "#15803d"
          },
        ].map((card, i) => (
          <div
            key={i}
            className="stat-card"
            style={{
              background: card.bg,
              borderColor: card.color + "22"
            }}
          >
            <div className="stat-icon">{card.icon}</div>
            <p className="stat-label">{card.label}</p>
            <p className="stat-value" style={{ color: card.color }}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Bottom stats row — 3 cards ── */}
      <div className="stats-grid-bottom">
        {[
          {
            label: "Rejected",
            value: summary?.rejectedExpenses ?? 0,
            icon: "❌",
            bg: "#fef2f2",
            color: "#dc2626"
          },
          {
            label: "Amount Submitted",
            value: `₹${(summary?.totalAmountSubmitted ?? 0)
              .toLocaleString("en-IN")}`,
            icon: "💰",
            bg: "#f0f9ff",
            color: "#0369a1"
          },
          {
            label: "Amount Approved",
            value: `₹${(summary?.totalAmountApproved ?? 0)
              .toLocaleString("en-IN")}`,
            icon: "💵",
            bg: "#f0fdf4",
            color: "#15803d"
          },
        ].map((card, i) => (
          <div
            key={i}
            className="stat-card"
            style={{
              background: card.bg,
              borderColor: card.color + "22"
            }}
          >
            <div className="stat-icon">{card.icon}</div>
            <p className="stat-label">{card.label}</p>
            <p className="stat-value" style={{ color: card.color }}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Recent expenses table ── */}
      <div className="expenses-table-card">

        <div className="expenses-table-header">
          <h2>📋 Recent Expenses</h2>
          <a href="/expenses/new" className="btn-new-expense">
            + New Expense
          </a>
        </div>

        {expenses.length === 0 ? (
          <div className="expenses-empty">
            <div className="empty-icon">📭</div>
            <p>No expenses yet</p>
            <p>Submit your first expense claim to get started</p>
          </div>
        ) : (
          <div className="expenses-table-wrapper">
            <table className="expenses-table">
              <thead>
                <tr>
                  <th>Claim No.</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {expenses.slice(0, 10).map((exp) => {
                  const sc = getStatusColor(exp.status);
                  return (
                    <tr key={exp.id}>
                      <td className="claim-number">
                        {exp.claimNumber}
                      </td>
                      <td className="expense-title">
                        {exp.title}
                      </td>
                      <td>
                        <span className="category-badge">
                          {exp.category}
                        </span>
                      </td>
                      <td className="amount-cell">
                        ₹{Number(exp.amount)
                          .toLocaleString("en-IN")}
                      </td>
                      <td className="date-cell">
                        {new Date(exp.expenseDate)
                          .toLocaleDateString("en-IN")}
                      </td>
                      <td>
                        <span
                          className="status-badge"
                          style={{
                            background: sc.bg,
                            color: sc.color
                          }}
                        >
                          {exp.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
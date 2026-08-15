import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getMyExpenses,
  submitExpense,
  deleteExpense
} from "../services/expenseService.js";
import "../styles/ExpenseListPage.css";

const STATUS_COLORS = {
  DRAFT:            { bg: "#f1f5f9", color: "#475569" },
  SUBMITTED:        { bg: "#eff6ff", color: "#1d4ed8" },
  UNDER_REVIEW:     { bg: "#f0f9ff", color: "#0369a1" },
  MANAGER_APPROVED: { bg: "#fefce8", color: "#a16207" },
  FINANCE_APPROVED: { bg: "#f0fdf4", color: "#15803d" },
  REJECTED:         { bg: "#fef2f2", color: "#dc2626" },
  REIMBURSED:       { bg: "#dcfce7", color: "#15803d" },
};

export default function ExpenseListPage() {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [search, setSearch]     = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    loadExpenses();
  }, []);

  useEffect(() => {
    let result = expenses;
    if (statusFilter !== "ALL") {
      result = result.filter(e => e.status === statusFilter);
    }
    if (search.trim()) {
      result = result.filter(e =>
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.claimNumber.toLowerCase().includes(search.toLowerCase())
      );
    }
    setFiltered(result);
  }, [expenses, search, statusFilter]);

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const data = await getMyExpenses();
      setExpenses(data);
    } catch {
      setError("Failed to load expenses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (id, e) => {
    e.stopPropagation();
    try {
      await submitExpense(id);
      await loadExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit expense");
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Delete this expense?")) return;
    try {
      await deleteExpense(id);
      await loadExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete expense");
    }
  };

  if (loading) return (
    <div className="page-loader">
      <div className="spinner" />
      <p>Loading expenses...</p>
    </div>
  );

  const counts = {
    total:   expenses.length,
    draft:   expenses.filter(e => e.status === "DRAFT").length,
    pending: expenses.filter(e =>
      ["SUBMITTED","UNDER_REVIEW","MANAGER_APPROVED"].includes(e.status)).length,
    approved: expenses.filter(e =>
      ["FINANCE_APPROVED","REIMBURSED"].includes(e.status)).length,
  };

  return (
    <div className="expense-list-wrapper">

      {/* Header */}
      <div className="expense-list-header">
        <h1>💰 My Expenses</h1>
        {/* <button
          className="btn-new"
          onClick={() => navigate("/expenses/new")}
        >
          + New Expense
        </button> */}
      </div>

      {error && <div className="page-error">⚠️ {error}</div>}

      {/* Stats pills */}
      <div className="expense-stats">
        {[
          { label: `${counts.total} Total`,    bg: "#f1f5f9", color: "#475569" },
          { label: `${counts.draft} Draft`,    bg: "#f8fafc", color: "#64748b" },
          { label: `${counts.pending} Pending`, bg: "#eff6ff", color: "#1d4ed8" },
          { label: `${counts.approved} Approved`, bg: "#f0fdf4", color: "#15803d" },
        ].map((s, i) => (
          <span
            key={i}
            className="expense-stat-pill"
            style={{ background: s.bg, color: s.color }}
          >
            {s.label}
          </span>
        ))}
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <input
          className="search-input"
          placeholder="🔍 Search by title or claim number..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="filter-select"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Status</option>
          <option value="DRAFT">Draft</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="UNDER_REVIEW">Under Review</option>
          <option value="MANAGER_APPROVED">Manager Approved</option>
          <option value="FINANCE_APPROVED">Finance Approved</option>
          <option value="REJECTED">Rejected</option>
          <option value="REIMBURSED">Reimbursed</option>
        </select>
      </div>

      {/* Table */}
      <div className="expense-table-card">
        {filtered.length === 0 ? (
          <div className="expense-empty">
            <div className="empty-icon">📭</div>
            <h3>No expenses found</h3>
            <p>
              {search || statusFilter !== "ALL"
                ? "Try changing your filters"
                : "Submit your first expense to get started"}
            </p>
            {!search && statusFilter === "ALL" && (
              <button
                className="btn-new"
                onClick={() => navigate("/expenses/new")}
              >
                + Create First Expense
              </button>
            )}
          </div>
        ) : (
          <div className="expense-table-wrapper">
            <table className="expense-table">
              <thead>
                <tr>
                  <th>Claim No.</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(exp => {
                  const sc = STATUS_COLORS[exp.status] ||
                    { bg: "#f1f5f9", color: "#475569" };
                  return (
                    <tr
                      key={exp.id}
                      onClick={() => navigate(`/expenses/${exp.id}`)}
                    >
                      <td className="claim-number">{exp.claimNumber}</td>
                      <td>{exp.title}</td>
                      <td>
                        <span className="category-badge">
                          {exp.category}
                        </span>
                      </td>
                      <td className="amount-cell">
                        ₹{Number(exp.amount).toLocaleString("en-IN")}
                      </td>
                      <td>
                        {new Date(exp.expenseDate)
                          .toLocaleDateString("en-IN")}
                      </td>
                      <td>
                        <span
                          className="status-badge"
                          style={{ background: sc.bg, color: sc.color }}
                        >
                          {exp.status}
                        </span>
                      </td>
                      <td>
                        
                        <div className="action-buttons">
                          {exp.status === "DRAFT" && (
                            <>
                              <button
                                className="action-btn submit-btn"
                                onClick={(e) => handleSubmit(exp.id, e)}
                              >
                                <span>📤</span>
                                Submit
                              </button>
                              <button
                                className="action-btn delete-btn"
                                onClick={(e) => handleDelete(exp.id, e)}
                              >
                                 <span>🗑️</span>
                                Delete
                              </button>
                            </>
                          )}
                        </div>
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
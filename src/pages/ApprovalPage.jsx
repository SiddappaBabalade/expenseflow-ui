import { useState, useEffect } from "react";
import api from "../api/axiosConfig.js";
import "../styles/ApprovalPage.css";

const STATUS_COLORS = {
  SUBMITTED:        { bg: "#eff6ff", color: "#1d4ed8" },
  UNDER_REVIEW:     { bg: "#f0f9ff", color: "#0369a1" },
  MANAGER_APPROVED: { bg: "#fefce8", color: "#a16207" },
  FINANCE_APPROVED: { bg: "#f0fdf4", color: "#15803d" },
};

export default function ApprovalPage() {
  const [claims, setClaims]           = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState("");
  const [rejectReasons, setRejectReasons] = useState({});
  const [showReject, setShowReject]   = useState({});
  const [processing, setProcessing]   = useState({});
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    loadClaims();
  }, []);

  const loadClaims = async () => {
    try {
      setLoading(true);
      const res = await api.get("/expenses/pending");
      setClaims(res.data);
    } catch {
      setError("Failed to load pending claims");
    } finally {
      setLoading(false);
    }
  };

const getNextStatus = (currentStatus) => {
  switch (currentStatus) {
    case "SUBMITTED":
    case "UNDER_REVIEW":
      return "MANAGER_APPROVED";
    case "MANAGER_APPROVED":
      return "FINANCE_APPROVED";
    case "FINANCE_APPROVED":
      return "REIMBURSED";
    default:
      return "MANAGER_APPROVED";
  }
};

const getApproveLabel = (status) => {
  switch (status) {
    case "MANAGER_APPROVED": return "✅ Finance Approve";
    case "FINANCE_APPROVED": return "💰 Mark Reimbursed";
    default:                 return "✅ Approve";
  }
};

const handleApprove = async (id, currentStatus) => {
  setProcessing(p => ({ ...p, [id]: true }));
  setError("");
  try {
    const nextStatus = getNextStatus(currentStatus);
    await api.post(`/expenses/${id}/review`, {
      status: nextStatus
    });
    await loadClaims();
  } catch (err) {
    setError(err.response?.data?.message || "Failed to approve");
  } finally {
    setProcessing(p => ({ ...p, [id]: false }));
  }
};

  const handleReject = async (id) => {
    const reason = rejectReasons[id];
    if (!reason?.trim()) {
      setError("Please provide a rejection reason");
      return;
    }
    setProcessing(p => ({ ...p, [id]: true }));
    try {
      await api.post(`/expenses/${id}/review`, {
        status: "REJECTED",
        rejectionReason: reason
      });
      await loadClaims();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reject");
    } finally {
      setProcessing(p => ({ ...p, [id]: false }));
    }
  };

  const filtered = statusFilter === "ALL"
    ? claims
    : claims.filter(c => c.status === statusFilter);

  if (loading) return (
    <div className="page-loader">
      <div className="spinner" />
      <p>Loading pending claims...</p>
    </div>
  );

  return (
    <div className="approval-wrapper">

      <div className="approval-header">
        <h1>✅ Approvals</h1>
        {claims.length > 0 && (
          <span className="approval-count">
            {claims.length} pending
          </span>
        )}
      </div>

      {error && (
        <div className="page-error" style={{
          background: "#fef2f2", border: "1px solid #fecaca",
          borderRadius: "10px", padding: "12px 16px",
          color: "#dc2626", marginBottom: "20px"
        }}>
          ⚠️ {error}
        </div>
      )}

      <div className="approval-filters">
        <select
          className="filter-select"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Pending</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="UNDER_REVIEW">Under Review</option>
          <option value="MANAGER_APPROVED">Manager Approved</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="approval-empty">
          <div className="empty-icon">🎉</div>
          <h3>No pending approvals</h3>
          <p>All caught up! No expense claims waiting for review.</p>
        </div>
      ) : (
        <div className="approval-list">
          {filtered.map(claim => {
            const sc = STATUS_COLORS[claim.status] ||
              { bg: "#f1f5f9", color: "#475569" };
            return (
              <div key={claim.id} className="approval-card">

                <div className="approval-card-header">
                  <span className="approval-claim-no">
                    {claim.claimNumber}
                  </span>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {claim.fraudFlagged && (
                      <span className="fraud-flag">⚠️ Fraud Flag</span>
                    )}
                    {claim.duplicateFlagged && (
                      <span className="fraud-flag">🔁 Duplicate</span>
                    )}
                    <span
                      style={{
                        background: sc.bg, color: sc.color,
                        padding: "4px 12px", borderRadius: "20px",
                        fontSize: "12px", fontWeight: "600",
                        marginLeft: "8px"
                      }}
                    >
                      {claim.status}
                    </span>
                  </div>
                </div>

                <div className="approval-card-body">
                  <div className="approval-meta">
                    <div className="approval-meta-item">
                      <label>Employee</label>
                      <span>{claim.employeeName}</span>
                    </div>
                    <div className="approval-meta-item">
                      <label>Department</label>
                      <span>{claim.department || "—"}</span>
                    </div>
                    <div className="approval-meta-item">
                      <label>Category</label>
                      <span>{claim.category}</span>
                    </div>
                    <div className="approval-meta-item">
                      <label>Amount</label>
                      <span className="approval-amount">
                        ₹{Number(claim.amount).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="approval-meta-item">
                      <label>Title</label>
                      <span>{claim.title}</span>
                    </div>
                    <div className="approval-meta-item">
                      <label>Date</label>
                      <span>
                        {new Date(claim.expenseDate)
                          .toLocaleDateString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {claim.aiNotes && claim.aiNotes !== "No anomalies detected." && (
                    <div style={{
                      background: "#fefce8",
                      border: "1px solid #fde68a",
                      borderRadius: "8px",
                      padding: "10px 14px",
                      fontSize: "13px",
                      color: "#92400e"
                    }}>
                      🤖 AI Notes: {claim.aiNotes}
                    </div>
                  )}
                </div>

                <div className="approval-card-footer">
         <button
  className="btn-approve"
  disabled={processing[claim.id]}
  onClick={() => handleApprove(claim.id, claim.status)}
>
  {processing[claim.id]
    ? "⏳ Processing..."
    : getApproveLabel(claim.status)}
</button>

                  {!showReject[claim.id] ? (
                    <button
                      className="btn-reject"
                      onClick={() =>
                        setShowReject(r => ({ ...r, [claim.id]: true }))}
                    >
                      ❌ Reject
                    </button>
                  ) : (
                    <>
                      <input
                        className="rejection-input"
                        placeholder="Enter rejection reason..."
                        value={rejectReasons[claim.id] || ""}
                        onChange={e =>
                          setRejectReasons(r => ({
                            ...r, [claim.id]: e.target.value
                          }))}
                      />
                      <button
                        className="btn-reject"
                        disabled={processing[claim.id]}
                        onClick={() => handleReject(claim.id)}
                      >
                        {processing[claim.id] ? "⏳" : "Confirm Reject"}
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
import { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie,
  Cell, Legend, LineChart, Line
} from "recharts";
import {
  getReportSummary,
  getReportByCategory,
  getReportByDept,
  getReportByMonth,
  getReportByStatus,
  getReportByDateRange
} from "../services/reportService.js";
import "../styles/ReportsPage.css";

// Colors for pie chart
const PIE_COLORS = [
  "#1B3A6B","#2E5FA3","#0E9CDB","#0D9488",
  "#D97706","#DC2626","#7C3AED","#059669"
];

const STATUS_COLORS = {
  DRAFT:            "#94a3b8",
  SUBMITTED:        "#3b82f6",
  UNDER_REVIEW:     "#0ea5e9",
  MANAGER_APPROVED: "#f59e0b",
  FINANCE_APPROVED: "#10b981",
  REJECTED:         "#ef4444",
  REIMBURSED:       "#059669",
};

// Custom tooltip for charts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "white", border: "1px solid #e2e8f0",
        borderRadius: "8px", padding: "10px 14px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "13px"
      }}>
        <p style={{ margin: "0 0 4px", fontWeight: "700",
          color: "#1B3A6B" }}>{label}</p>
        <p style={{ margin: 0, color: "#0E9CDB" }}>
          ₹{Number(payload[0].value).toLocaleString("en-IN")}
        </p>
      </div>
    );
  }
  return null;
};

export default function ReportsPage() {
  const [summary, setSummary]       = useState(null);
  const [category, setCategory]     = useState([]);
  const [department, setDepartment] = useState([]);
  const [monthly, setMonthly]       = useState([]);
  const [status, setStatus]         = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState("");

  // Date range filter
  const [startDate, setStartDate] = useState(
    new Date(new Date().getFullYear(), 0, 1)
      .toISOString().split("T")[0]
  );
  const [endDate, setEndDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [rangeResult, setRangeResult] = useState(null);
  const [rangeLoading, setRangeLoading] = useState(false);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      setLoading(true);
      const [s, cat, dept, mon, stat] = await Promise.all([
        getReportSummary(),
        getReportByCategory(),
        getReportByDept(),
        getReportByMonth(),
        getReportByStatus()
      ]);
      setSummary(s);
      setCategory(cat.data || []);
      setDepartment(dept.data || []);
      setMonthly(mon.data || []);
      setStatus(stat.data || []);
    } catch (err) {
      setError("Failed to load reports");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDateFilter = async () => {
    setRangeLoading(true);
    try {
      const result = await getReportByDateRange(
        startDate, endDate);
      setRangeResult(result);
    } catch {
      setError("Failed to load date range data");
    } finally {
      setRangeLoading(false);
    }
  };

  if (loading) return (
    <div className="page-loader">
      <div className="spinner" />
      <p>Loading reports...</p>
    </div>
  );

  return (
    <div className="reports-wrapper">

      {/* Header */}
      <div className="reports-header">
        <h1>📈 Reports & Analytics</h1>
      </div>

      {error && (
        <div style={{
          background: "#fef2f2", border: "1px solid #fecaca",
          borderRadius: "10px", padding: "12px 16px",
          color: "#dc2626", marginBottom: "20px", fontSize: "14px"
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* ── Summary Stats ── */}
      <div className="report-stats-grid">
        {[
          { label:"Total Claims",   value: summary?.totalClaims ?? 0,    icon:"📋", color:"#1d4ed8" },
          { label:"Total Employees",value: summary?.totalEmployees ?? 0, icon:"👥", color:"#7c3aed" },
          { label:"Pending",        value: summary?.pendingClaims ?? 0,  icon:"⏳", color:"#a16207" },
          { label:"Flagged",        value: summary?.flaggedClaims ?? 0,  icon:"⚠️", color:"#dc2626" },
          { label:"Total Amount",   value:`₹${(summary?.totalAmount ?? 0).toLocaleString("en-IN")}`,    icon:"💰", color:"#0369a1" },
          { label:"Approved Amount",value:`₹${(summary?.approvedAmount ?? 0).toLocaleString("en-IN")}`, icon:"💵", color:"#15803d" },
          { label:"Approved",       value: summary?.approvedClaims ?? 0, icon:"✅", color:"#15803d" },
          { label:"Rejected",       value: summary?.rejectedClaims ?? 0, icon:"❌", color:"#dc2626" },
        ].map((card, i) => (
          <div key={i} className="report-stat-card">
            <div className="report-stat-icon">{card.icon}</div>
            <p className="report-stat-label">{card.label}</p>
            <p className="report-stat-value"
              style={{ color: card.color }}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Date Range Filter ── */}
      <div className="date-filter-bar">
        <span style={{ fontSize:"14px", fontWeight:"700",
          color:"#1B3A6B" }}>
          📅 Filter by Date Range:
        </span>
        <label>From</label>
        <input type="date" className="date-input"
          value={startDate}
          onChange={e => setStartDate(e.target.value)} />
        <label>To</label>
        <input type="date" className="date-input"
          value={endDate}
          onChange={e => setEndDate(e.target.value)} />
        <button className="btn-filter"
          onClick={handleDateFilter}
          disabled={rangeLoading}>
          {rangeLoading ? "⏳ Loading..." : "Apply Filter"}
        </button>
      </div>

      {/* ── Date Range Result ── */}
      {rangeResult && (
        <div className="date-range-result">
          <div className="date-range-result-header">
            <h3>📊 Results: {startDate} to {endDate}</h3>
            <div style={{ display:"flex", gap:"20px" }}>
              <span style={{ fontSize:"14px", color:"#64748b" }}>
                Claims: <strong style={{ color:"#1B3A6B" }}>
                  {rangeResult.count}
                </strong>
              </span>
              <span style={{ fontSize:"14px", color:"#64748b" }}>
                Total: <strong style={{ color:"#0369a1" }}>
                  ₹{Number(rangeResult.totalAmount)
                    .toLocaleString("en-IN")}
                </strong>
              </span>
            </div>
          </div>
          {rangeResult.claims?.length > 0 && (
            <div style={{ overflowX:"auto" }}>
              <table style={{
                width:"100%", borderCollapse:"collapse",
                fontSize:"13px"
              }}>
                <thead>
                  <tr style={{ background:"#f8fafc" }}>
                    {["Claim No","Employee","Category",
                      "Amount","Status"].map(h => (
                      <th key={h} style={{
                        padding:"10px 16px", textAlign:"left",
                        fontSize:"11px", fontWeight:"700",
                        color:"#64748b", textTransform:"uppercase",
                        borderBottom:"1px solid #e2e8f0"
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rangeResult.claims.map((c, i) => (
                    <tr key={i} style={{
                      borderBottom:"1px solid #f1f5f9",
                      background: i%2===0 ? "white" : "#fafafa"
                    }}>
                      <td style={{ padding:"10px 16px",
                        color:"#2E5FA3", fontWeight:"600" }}>
                        {c.claimNumber}
                      </td>
                      <td style={{ padding:"10px 16px" }}>
                        {c.employee}
                      </td>
                      <td style={{ padding:"10px 16px" }}>
                        <span style={{
                          background:"#f1f5f9", color:"#475569",
                          padding:"2px 10px", borderRadius:"20px",
                          fontSize:"12px"
                        }}>
                          {c.category}
                        </span>
                      </td>
                      <td style={{
                        padding:"10px 16px", fontWeight:"600"
                      }}>
                        ₹{Number(c.amount).toLocaleString("en-IN")}
                      </td>
                      <td style={{ padding:"10px 16px" }}>
                        <span style={{
                          background:
                            STATUS_COLORS[c.status] + "22",
                          color: STATUS_COLORS[c.status],
                          padding:"2px 10px", borderRadius:"20px",
                          fontSize:"12px", fontWeight:"600"
                        }}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ── Charts Grid ── */}
      <div className="charts-grid">

        {/* Monthly Trend — Line Chart */}
        <div className="chart-card chart-full">
          <h3>📅 Monthly Expense Trend</h3>
          {monthly.length === 0 ? (
            <p style={{ color:"#64748b", textAlign:"center",
              padding:"40px 0" }}>
              No monthly data available
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthly}
                margin={{ top:5, right:20, left:10, bottom:5 }}>
                <CartesianGrid strokeDasharray="3 3"
                  stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize:12 }}
                  tickLine={false} />
                <YAxis tick={{ fontSize:12 }} tickLine={false}
                  axisLine={false}
                  tickFormatter={v =>
                    `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="amount"
                  stroke="#2E5FA3" strokeWidth={2.5}
                  dot={{ fill:"#2E5FA3", r:4 }}
                  activeDot={{ r:6 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Category Bar Chart */}
        <div className="chart-card">
          <h3>🏷️ Spending by Category</h3>
          {category.length === 0 ? (
            <p style={{ color:"#64748b", textAlign:"center",
              padding:"40px 0" }}>
              No category data
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={category}
                margin={{ top:5, right:10, left:10, bottom:60 }}>
                <CartesianGrid strokeDasharray="3 3"
                  stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize:10 }}
                  tickLine={false} angle={-30}
                  textAnchor="end" />
                <YAxis tick={{ fontSize:11 }} tickLine={false}
                  axisLine={false}
                  tickFormatter={v =>
                    `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="amount" fill="#1B3A6B"
                  radius={[4,4,0,0]}>
                  {category.map((_, i) => (
                    <Cell key={i}
                      fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Status Pie Chart */}
        <div className="chart-card">
          <h3>📊 Claims by Status</h3>
          {status.length === 0 ? (
            <p style={{ color:"#64748b", textAlign:"center",
              padding:"40px 0" }}>
              No status data
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={status} dataKey="value"
                  nameKey="name" cx="50%" cy="45%"
                  outerRadius={90} label={({ name, percent }) =>
                    `${name.replace("_"," ")} ${
                      (percent * 100).toFixed(0)}%`
                  }
                  labelLine={true}>
                  {status.map((entry, i) => (
                    <Cell key={i}
                      fill={STATUS_COLORS[entry.name] ||
                        PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v, n) => [v, n]} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Department Bar Chart */}
        <div className="chart-card chart-full">
          <h3>🏢 Spending by Department</h3>
          {department.length === 0 ? (
            <p style={{ color:"#64748b", textAlign:"center",
              padding:"40px 0" }}>
              No department data available — assign departments
              to users first
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={department}
                margin={{ top:5, right:20, left:10, bottom:5 }}>
                <CartesianGrid strokeDasharray="3 3"
                  stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize:12 }}
                  tickLine={false} />
                <YAxis tick={{ fontSize:12 }} tickLine={false}
                  axisLine={false}
                  tickFormatter={v =>
                    `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="amount" radius={[4,4,0,0]}>
                  {department.map((_, i) => (
                    <Cell key={i}
                      fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

      </div>
    </div>
  );
}
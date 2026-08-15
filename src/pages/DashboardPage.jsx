// import { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext.jsx";
// import { getDashboard } from "../services/employeeService.js";
// import { getMyExpenses } from "../services/expenseService.js";
// import "../styles/DashboardPage.css";

// export default function DashboardPage() {
//   const { user } = useAuth();
//   const isFinance = user?.role === "FINANCE";
// const isManager = user?.role === "MANAGER";
// const isEmployee = user?.role === "EMPLOYEE";
//   const [summary, setSummary]   = useState(null);
//   const [expenses, setExpenses] = useState([]);
//   const [loading, setLoading]   = useState(true);
//   const [error, setError]       = useState("");

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const [summaryData, expenseData] = await Promise.all([
//           getDashboard(),
//           getMyExpenses()
//         ]);
//         setSummary(summaryData);
//         setExpenses(expenseData);
//       } catch (err) {
//         setError("Failed to load dashboard data");
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadData();
//   }, []);

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "APPROVED":
//       case "FINANCE_APPROVED":
//       case "REIMBURSED":   return { bg: "#f0fdf4", color: "#15803d" };
//       case "SUBMITTED":
//       case "UNDER_REVIEW": return { bg: "#eff6ff", color: "#1d4ed8" };
//       case "MANAGER_APPROVED": return { bg: "#fefce8", color: "#a16207" };
//       case "REJECTED":     return { bg: "#fef2f2", color: "#dc2626" };
//       default:             return { bg: "#f8fafc", color: "#64748b" };
//     }
//   };

//   if (loading) return (
//     <div className="dashboard-loader">
//       <div className="spinner" />
//       <p>Loading dashboard...</p>
//     </div>
//   );

//   return (
//     <div className="dashboard-wrapper">

//       {/* ── Welcome banner ── */}
//       <div className="dashboard-banner">
//         <h1>👋 Welcome back, {user?.fullName}!</h1>
//         <p>
//           {new Date().toLocaleDateString("en-IN", {
//             weekday: "long",
//             year: "numeric",
//             month: "long",
//             day: "numeric"
//           })} • Role: {user?.role}
//         </p>
//       </div>

//       {/* ── Error ── */}
//       {error && (
//         <div className="dashboard-error">⚠️ {error}</div>
//       )}

//       {/* ── Top stats row — 3 cards ── */}
//       <div className="stats-grid-top">
//         {[
//           {
//             label: "Total Expenses",
//             value: summary?.totalExpenses ?? 0,
//             icon: "📋",
//             bg: "#eff6ff",
//             color: "#1d4ed8"
//           },
//           {
//             label: "Pending",
//             value: summary?.pendingExpenses ?? 0,
//             icon: "⏳",
//             bg: "#fefce8",
//             color: "#a16207"
//           },
//           {
//             label: "Approved",
//             value: summary?.approvedExpenses ?? 0,
//             icon: "✅",
//             bg: "#f0fdf4",
//             color: "#15803d"
//           },
//         ].map((card, i) => (
//           <div
//             key={i}
//             className="stat-card"
//             style={{
//               background: card.bg,
//               borderColor: card.color + "22"
//             }}
//           >
//             <div className="stat-icon">{card.icon}</div>
//             <p className="stat-label">{card.label}</p>
//             <p className="stat-value" style={{ color: card.color }}>
//               {card.value}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* ── Bottom stats row — 3 cards ── */}
//       <div className="stats-grid-bottom">
//         {[
//           {
//             label: "Rejected",
//             value: summary?.rejectedExpenses ?? 0,
//             icon: "❌",
//             bg: "#fef2f2",
//             color: "#dc2626"
//           },
//           {
//             label: "Amount Submitted",
//             value: `₹${(summary?.totalAmountSubmitted ?? 0)
//               .toLocaleString("en-IN")}`,
//             icon: "💰",
//             bg: "#f0f9ff",
//             color: "#0369a1"
//           },
//           {
//             label: "Amount Approved",
//             value: `₹${(summary?.totalAmountApproved ?? 0)
//               .toLocaleString("en-IN")}`,
//             icon: "💵",
//             bg: "#f0fdf4",
//             color: "#15803d"
//           },
//         ].map((card, i) => (
//           <div
//             key={i}
//             className="stat-card"
//             style={{
//               background: card.bg,
//               borderColor: card.color + "22"
//             }}
//           >
//             <div className="stat-icon">{card.icon}</div>
//             <p className="stat-label">{card.label}</p>
//             <p className="stat-value" style={{ color: card.color }}>
//               {card.value}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* ── Recent expenses table ── */}
//       <div className="expenses-table-card">

//         <div className="expenses-table-header">
//           <h2>📋 Recent Expenses</h2>
//           <a href="/expenses/new" className="btn-new-expense">
//             + New Expense
//           </a>
//         </div>

//         {expenses.length === 0 ? (
//           <div className="expenses-empty">
//             <div className="empty-icon">📭</div>
//             <p>No expenses yet</p>
//             <p>Submit your first expense claim to get started</p>
//           </div>
//         ) : (
//           <div className="expenses-table-wrapper">
//             <table className="expenses-table">
//               <thead>
//                 <tr>
//                   <th>Claim No.</th>
//                   <th>Title</th>
//                   <th>Category</th>
//                   <th>Amount</th>
//                   <th>Date</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {expenses.slice(0, 10).map((exp) => {
//                   const sc = getStatusColor(exp.status);
//                   return (
//                     <tr key={exp.id}>
//                       <td className="claim-number">
//                         {exp.claimNumber}
//                       </td>
//                       <td className="expense-title">
//                         {exp.title}
//                       </td>
//                       <td>
//                         <span className="category-badge">
//                           {exp.category}
//                         </span>
//                       </td>
//                       <td className="amount-cell">
//                         ₹{Number(exp.amount)
//                           .toLocaleString("en-IN")}
//                       </td>
//                       <td className="date-cell">
//                         {new Date(exp.expenseDate)
//                           .toLocaleDateString("en-IN")}
//                       </td>
//                       <td>
//                         <span
//                           className="status-badge"
//                           style={{
//                             background: sc.bg,
//                             color: sc.color
//                           }}
//                         >
//                           {exp.status}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }




// import { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext.jsx";
// import { getDashboard } from "../services/employeeService.js";
// import { getMyExpenses, getReceipts } from "../services/expenseService.js";
// import DashboardStats from "../components/dashboard/DashboardStats";
// import DashboardCharts from "../components/dashboard/DashboardCharts";
// import DashboardInsights from "../components/dashboard/DashboardInsights";
// import api from "../api/axiosConfig.js";
// import "../styles/DashboardPage.css";

// export default function DashboardPage() {
//   const { user } = useAuth();
//   const isFinance  = user?.role === "FINANCE";
//   const isManager  = user?.role === "MANAGER";
//   const isEmployee = user?.role === "EMPLOYEE";
//   const canReview  = isFinance || isManager || user?.role === "ADMIN";

//   const [summary, setSummary]   = useState(null);
//   const [expenses, setExpenses] = useState([]);
//   const [pending, setPending]   = useState([]);
//   const [loading, setLoading]   = useState(true);
//   const [error, setError]       = useState("");

//   // ── single shared dialog state — only ONE claim / ONE dialog at a time ──
//   const [selectedClaim, setSelectedClaim] = useState(null);
//   const [showDialog, setShowDialog]       = useState(false);
//   const [rejectReason, setRejectReason]   = useState("");
//   const [processing, setProcessing]       = useState(false);
//   const [actionMsg, setActionMsg]         = useState("");
//   const [receipts, setReceipts]           = useState([]);
//   const [receiptsLoading, setReceiptsLoading] = useState(false);

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = async () => {
//   try {
//     const [summaryData, expenseData] = await Promise.all([
//       getDashboard(),
//       getMyExpenses()
//     ]);
//     setSummary(summaryData);
//     setExpenses(expenseData);

//     // ← Only call pending if Manager/Finance/Admin
//     if (["MANAGER", "FINANCE", "ADMIN"].includes(user?.role)) {
//       const res = await api.get("/expenses/pending");
//       setPending(res.data);
//     }
//   } catch (err) {
//     setError("Failed to load dashboard data");
//     console.error(err);
//   } finally {
//     setLoading(false);
//   }
// };

//   const openClaim = async (claim) => {
//     setSelectedClaim(claim);
//     setShowDialog(true);
//     setActionMsg("");
//     setRejectReason("");
//     setReceipts([]);
//     setReceiptsLoading(true);
//     try {
//       const data = await getReceipts(claim.id);
//       console.log("RECEIPTS DATA:", data); // remove once field names are confirmed
//       setReceipts(Array.isArray(data) ? data : (data ? [data] : []));
//     } catch (err) {
//       console.error("Failed to load receipts", err);
//       setReceipts([]);
//     } finally {
//       setReceiptsLoading(false);
//     }
//   };

//   const closeDialog = () => {
//     setShowDialog(false);
//     setSelectedClaim(null);
//     setRejectReason("");
//     setReceipts([]);
//   };

//   // Turns whatever field a receipt object stores its file location under
//   // into a full URL. Adjust the field list here if it doesn't match yours.
//   const getReceiptUrl = (receipt) => {
//     const raw =
//       receipt?.fileUrl || receipt?.url || receipt?.filePath ||
//       receipt?.path || receipt?.receiptUrl || receipt?.fileName ||
//       receipt?.storedFileName || null;
//     if (!raw) return null;
//     if (/^https?:\/\//i.test(raw)) return raw;
//     const base = (api.defaults.baseURL || "").replace(/\/$/, "");
//     return `${base}${raw.startsWith("/") ? "" : "/"}${raw}`;
//   };

//   const isImageFile = (url) => /\.(jpe?g|png|gif|webp)$/i.test(url || "");

//   const getApproveLabel = (status) => {
//     if (status === "MANAGER_APPROVED") return "Finance Approve";
//     if (status === "FINANCE_APPROVED") return "Mark Reimbursed";
//     return "Approve";
//   };

//   const handleApprove = async (id, currentStatus) => {
//     setProcessing(true);
//     const nextStatus =
//       currentStatus === "SUBMITTED" || currentStatus === "UNDER_REVIEW"
//         ? "MANAGER_APPROVED"
//         : currentStatus === "MANAGER_APPROVED"
//         ? "FINANCE_APPROVED"
//         : "REIMBURSED";
//     try {
//       await api.post(`/expenses/${id}/review`, { status: nextStatus });
//       setActionMsg("✅ Claim approved successfully!");
//       closeDialog();
//       await loadData();
//     } catch (err) {
//       setActionMsg("❌ Failed to approve");
//     } finally {
//       setProcessing(false);
//     }
//   };

//   const handleReject = async (id) => {
//     if (!rejectReason.trim()) {
//       setActionMsg("⚠️ Please enter a rejection reason");
//       return;
//     }
//     setProcessing(true);
//     try {
//       await api.post(`/expenses/${id}/review`, {
//         status: "REJECTED",
//         rejectionReason: rejectReason
//       });
//       setActionMsg("Claim rejected.");
//       closeDialog();
//       await loadData();
//     } catch (err) {
//       setActionMsg("❌ Failed to reject");
//     } finally {
//       setProcessing(false);
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "APPROVED":
//       case "FINANCE_APPROVED":
//       case "REIMBURSED":   return { bg: "#f0fdf4", color: "#15803d" };
//       case "SUBMITTED":
//       case "UNDER_REVIEW": return { bg: "#eff6ff", color: "#1d4ed8" };
//       case "MANAGER_APPROVED": return { bg: "#fefce8", color: "#a16207" };
//       case "REJECTED":     return { bg: "#fef2f2", color: "#dc2626" };
//       default:             return { bg: "#f8fafc", color: "#64748b" };
//     }
//   };

//   if (loading) return (
//     <div className="dashboard-loader">
//       <div className="spinner" />
//       <p>Loading dashboard...</p>
//     </div>
//   );

//   return (
//     <div className="dashboard-wrapper">

//       {/* ── Welcome banner ── */}
//       {/* <div className="dashboard-banner">
//         <h1>👋 Welcome back, {user?.fullName}!</h1>
//         <p>
//           {new Date().toLocaleDateString("en-IN", {
//             weekday: "long",
//             year: "numeric",
//             month: "long",
//             day: "numeric"
//           })} • Role: {user?.role}
//         </p>
//       </div> */}
//       {/* ===== Modern Welcome Banner ===== */}
// <div className="dashboard-banner">

//   <div className="banner-left">

//     <h1>
//       👋 Welcome Back, {user?.fullName}
//     </h1>

//     <p className="banner-subtitle">
//       Manage your expense claims, approvals and reimbursements
//       from one place.
//     </p>

//   </div>

//   <div className="banner-right">

//     <div className="banner-card">

//       <span>Today</span>

//       <h3>
//         {new Date().toLocaleDateString("en-IN", {
//           weekday: "long",
//           day: "numeric",
//           month: "long",
//           year: "numeric",
//         })}
//       </h3>

//     </div>

//   </div>

// </div>

//       {/* ── Error ── */}
//       {error && (
//         <div className="dashboard-error">⚠️ {error}</div>
//       )}
//       {actionMsg && !showDialog && (
//         <div className="dashboard-error" style={{ background: "#f0fdf4", border: "1px solid #86efac", color: "#15803d" }}>
//           {actionMsg}
//         </div>
//       )}

//       {/* ── Top stats row — 3 cards ──
//       <div className="stats-grid-top">
//         {[
//           {
//             label: "Total Expenses",
//             value: summary?.totalExpenses ?? 0,
//             icon: "📋",
//             bg: "#eff6ff",
//             color: "#1d4ed8"
//           },
//           {
//             label: "Pending",
//             value: summary?.pendingExpenses ?? 0,
//             icon: "⏳",
//             bg: "#fefce8",
//             color: "#a16207"
//           },
//           {
//             label: "Approved",
//             value: summary?.approvedExpenses ?? 0,
//             icon: "✅",
//             bg: "#f0fdf4",
//             color: "#15803d"
//           },
//         ].map((card, i) => (
//           <div
//             key={i}
//             className="stat-card"
//             style={{
//               background: card.bg,
//               borderColor: card.color + "22"
//             }}
//           >
//             <div className="stat-icon">{card.icon}</div>
//             <p className="stat-label">{card.label}</p>
//             <p className="stat-value" style={{ color: card.color }}>
//               {card.value}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* ── Bottom stats row — 3 cards ── */}
//       {/* <div className="stats-grid-bottom">
//         {[
//           {
//             label: "Rejected",
//             value: summary?.rejectedExpenses ?? 0,
//             icon: "❌",
//             bg: "#fef2f2",
//             color: "#dc2626"
//           },
//           {
//             label: "Amount Submitted",
//             value: `₹${(summary?.totalAmountSubmitted ?? 0)
//               .toLocaleString("en-IN")}`,
//             icon: "💰",
//             bg: "#f0f9ff",
//             color: "#0369a1"
//           },
//           {
//             label: "Amount Approved",
//             value: `₹${(summary?.totalAmountApproved ?? 0)
//               .toLocaleString("en-IN")}`,
//             icon: "💵",
//             bg: "#f0fdf4",
//             color: "#15803d"
//           },
//         ].map((card, i) => (
//           <div
//             key={i}
//             className="stat-card"
//             style={{
//               background: card.bg,
//               borderColor: card.color + "22"
//             }}
//           >
//             <div className="stat-icon">{card.icon}</div>
//             <p className="stat-label">{card.label}</p>
//             <p className="stat-value" style={{ color: card.color }}>
//               {card.value}
//             </p>
//           </div>
//         ))}
//       </div> */} 

//       {/* Dashboard Statistics */}
// <DashboardStats summary={summary} />

// {/* Dashboard Charts */}
// <DashboardCharts
//     summary={summary}
//     expenses={expenses}
// />
// <DashboardInsights
//     summary={summary}
//     expenses={expenses}
// />


//       {/* ── Pending Approvals (FINANCE / MANAGER / ADMIN only) ── */}
//       {canReview && (
//         <div className="expenses-table-card" style={{ marginBottom: "28px" }}>
//           <div className="expenses-table-header">
//             <h2>⏳ Pending Approvals</h2>
//             <span style={{
//               background: "#fef3c7", color: "#92400e",
//               padding: "4px 14px", borderRadius: "20px",
//               fontSize: "13px", fontWeight: "700"
//             }}>
//               {pending.length} pending
//             </span>
//           </div>

//           {pending.length === 0 ? (
//             <div className="expenses-empty">
//               <div className="empty-icon">🎉</div>
//               <p>No pending approvals</p>
//               <p>All claims are up to date!</p>
//             </div>
//           ) : (
//             <div className="expenses-table-wrapper">
//               <table className="expenses-table">
//                 <thead>
//                   <tr>
//                     <th>Claim No</th>
//                     <th>Employee</th>
//                     <th>Category</th>
//                     <th>Amount</th>
//                     <th>Submitted Date</th>
//                     <th>Status</th>
//                     <th>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {pending.map((claim) => {
//                     const sc = getStatusColor(claim.status);
//                     return (
//                       <tr key={claim.id}>
//                         <td className="claim-number">{claim.claimNumber}</td>
//                         <td className="expense-title">{claim.employeeName}</td>
//                         <td>
//                           <span className="category-badge">{claim.category}</span>
//                         </td>
//                         <td className="amount-cell">
//                           ₹{Number(claim.amount).toLocaleString("en-IN")}
//                         </td>
//                         <td className="date-cell">
//                           {new Date(claim.createdAt).toLocaleDateString("en-IN", {
//                             day: "2-digit", month: "short"
//                           })}
//                         </td>
//                         <td>
//                           <span className="status-badge" style={{ background: sc.bg, color: sc.color }}>
//                             {claim.status}
//                           </span>
//                         </td>
//                         <td>
//                           {/* single, only button — opens the one shared dialog */}
//                           <button
//                             onClick={() => openClaim(claim)}
//                             style={{
//                               background: "#eff6ff",
//                               color: "#1d4ed8",
//                               border: "1px solid #bfdbfe",
//                               borderRadius: "6px",
//                               padding: "5px 14px",
//                               fontSize: "13px",
//                               fontWeight: "600",
//                               cursor: "pointer"
//                             }}
//                           >
//                             View
//                           </button>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       )}

//       {/* ── Recent expenses table ── */}
//       <div className="expenses-table-card">

//         <div className="expenses-table-header">
//           <h2>📋 Recent Expenses</h2>
//           <a href="/expenses/new" className="btn-new-expense">
//             + New Expense
//           </a>
//         </div>

//         {expenses.length === 0 ? (
//           <div className="expenses-empty">
//             <div className="empty-icon">📭</div>
//             <p>No expenses yet</p>
//             <p>Submit your first expense claim to get started</p>
//           </div>
//         ) : (
//           <div className="expenses-table-wrapper">
//             <table className="expenses-table">
//               <thead>
//                 <tr>
//                   <th>Claim No.</th>
//                   <th>Title</th>
//                   <th>Category</th>
//                   <th>Amount</th>
//                   <th>Date</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {expenses.slice(0, 10).map((exp) => {
//                   const sc = getStatusColor(exp.status);
//                   return (
//                     <tr key={exp.id}>
//                       <td className="claim-number">
//                         {exp.claimNumber}
//                       </td>
//                       <td className="expense-title">
//                         {exp.title}
//                       </td>
//                       <td>
//                         <span className="category-badge">
//                           {exp.category}
//                         </span>
//                       </td>
//                       <td className="amount-cell">
//                         ₹{Number(exp.amount)
//                           .toLocaleString("en-IN")}
//                       </td>
//                       <td className="date-cell">
//                         {new Date(exp.expenseDate)
//                           .toLocaleDateString("en-IN")}
//                       </td>
//                       <td>
//                         <span
//                           className="status-badge"
//                           style={{
//                             background: sc.bg,
//                             color: sc.color
//                           }}
//                         >
//                           {exp.status}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* ── The ONE claim-details dialog — reused for every row's View click ──
//            Styled entirely inline so it always renders as a centered popup box,
//            regardless of the external CSS file. ── */}
//       {showDialog && selectedClaim && (
//         <div
//           onClick={closeDialog}
//           style={{
//             position: "fixed", inset: 0,
//             background: "rgba(0,0,0,0.5)",
//             zIndex: 1000, display: "flex",
//             alignItems: "center", justifyContent: "center",
//             padding: "20px"
//           }}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             style={{
//               background: "white", borderRadius: "16px",
//               padding: "32px", width: "100%", maxWidth: "560px",
//               maxHeight: "90vh", overflowY: "auto",
//               boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
//               fontFamily: "'Segoe UI', sans-serif"
//             }}
//           >

//             {/* Dialog header */}
//             <div style={{
//               display: "flex", justifyContent: "space-between",
//               alignItems: "center", marginBottom: "24px"
//             }}>
//               <h2 style={{ margin: 0, color: "#1B3A6B", fontSize: "18px" }}>
//                 📋 Claim Details
//               </h2>
//               <button
//                 onClick={closeDialog}
//                 style={{
//                   background: "#f1f5f9", border: "none",
//                   borderRadius: "8px", padding: "6px 12px",
//                   cursor: "pointer", fontSize: "14px", color: "#64748b"
//                 }}
//               >
//                 ✕ Close
//               </button>
//             </div>

//             {/* Claim info grid */}
//             <div style={{
//               display: "grid", gridTemplateColumns: "1fr 1fr",
//               gap: "14px", marginBottom: "20px"
//             }}>
//               {[
//                 ["Claim No", selectedClaim.claimNumber],
//                 ["Employee", selectedClaim.employeeName],
//                 ["Department", selectedClaim.department || "—"],
//                 ["Category", selectedClaim.category],
//                 ["Amount", `₹${Number(selectedClaim.amount).toLocaleString("en-IN")}`],
//                 ["Date", new Date(selectedClaim.expenseDate).toLocaleDateString("en-IN")],
//                 ["Status", selectedClaim.status],
//                 ["Fraud Flag", selectedClaim.fraudFlagged ? "⚠️ Yes" : "✅ No"],
//               ].map(([label, value]) => (
//                 <div key={label} style={{
//                   background: "#f8fafc", borderRadius: "8px",
//                   padding: "12px 14px"
//                 }}>
//                   <p style={{
//                     margin: "0 0 4px", fontSize: "11px",
//                     color: "#64748b", fontWeight: "700",
//                     textTransform: "uppercase", letterSpacing: "0.5px"
//                   }}>
//                     {label}
//                   </p>
//                   <p style={{
//                     margin: 0, fontSize: "14px",
//                     color: "#1e293b", fontWeight: "600"
//                   }}>
//                     {value}
//                   </p>
//                 </div>
//               ))}
//             </div>

//             {/* Title + Description */}
//             <div style={{
//               background: "#f8fafc", borderRadius: "8px",
//               padding: "12px 14px", marginBottom: "20px"
//             }}>
//               <p style={{
//                 margin: "0 0 4px", fontSize: "11px", color: "#64748b",
//                 fontWeight: "700", textTransform: "uppercase"
//               }}>
//                 Title
//               </p>
//               <p style={{ margin: "0 0 8px", fontSize: "14px", color: "#1e293b" }}>
//                 {selectedClaim.title}
//               </p>
//               {selectedClaim.description && (
//                 <>
//                   <p style={{
//                     margin: "8px 0 4px", fontSize: "11px", color: "#64748b",
//                     fontWeight: "700", textTransform: "uppercase"
//                   }}>
//                     Description
//                   </p>
//                   <p style={{ margin: 0, fontSize: "13px", color: "#475569" }}>
//                     {selectedClaim.description}
//                   </p>
//                 </>
//               )}
//             </div>

//             {/* Uploaded Bill / Receipt */}
//             <div style={{
//               background: "#f8fafc", borderRadius: "8px",
//               padding: "12px 14px", marginBottom: "20px"
//             }}>
//               <p style={{
//                 margin: "0 0 8px", fontSize: "11px", color: "#64748b",
//                 fontWeight: "700", textTransform: "uppercase"
//               }}>
//                 Uploaded Bill / Receipt
//               </p>
//               {receiptsLoading && (
//                 <p style={{ margin: 0, fontSize: "13px", color: "#94a3b8" }}>
//                   Loading uploaded files...
//                 </p>
//               )}

//               {!receiptsLoading && receipts.length === 0 && (
//                 <p style={{ margin: 0, fontSize: "13px", color: "#94a3b8" }}>
//                   No file was uploaded for this claim.
//                 </p>
//               )}

//               {!receiptsLoading && receipts.length > 0 && (
//                 <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
//                   {receipts.map((r, idx) => {
//                     const receiptUrl = getReceiptUrl(r);
//                     if (!receiptUrl) return null;
//                     return isImageFile(receiptUrl) ? (
//                       <a
//                         key={r.id || idx}
//                         href={receiptUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                       >
//                         <img
//                           src={receiptUrl}
//                           alt={`Uploaded receipt ${idx + 1}`}
//                           style={{
//                             maxWidth: "160px", maxHeight: "160px",
//                             borderRadius: "8px", border: "1px solid #e2e8f0",
//                             objectFit: "cover", display: "block"
//                           }}
//                         />
//                       </a>
//                     ) : (
//                       <a
//                         key={r.id || idx}
//                         href={receiptUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         style={{
//                           display: "inline-flex", alignItems: "center", gap: "6px",
//                           background: "#eff6ff", color: "#1d4ed8",
//                           border: "1px solid #bfdbfe", borderRadius: "6px",
//                           padding: "8px 16px", fontSize: "13px", fontWeight: "600",
//                           textDecoration: "none"
//                         }}
//                       >
//                         📎 File {idx + 1}
//                       </a>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>

//             {/* AI Notes */}
//             {selectedClaim.aiNotes &&
//              selectedClaim.aiNotes !== "No anomalies detected." && (
//               <div style={{
//                 background: "#fefce8", border: "1px solid #fde68a",
//                 borderRadius: "8px", padding: "12px 14px",
//                 marginBottom: "20px", fontSize: "13px", color: "#92400e"
//               }}>
//                 🤖 AI Notes: {selectedClaim.aiNotes}
//               </div>
//             )}

//             {actionMsg && (
//               <div style={{
//                 background: "#fef2f2", border: "1px solid #fecaca",
//                 borderRadius: "8px", padding: "10px 14px",
//                 marginBottom: "16px", color: "#dc2626", fontSize: "13px"
//               }}>
//                 {actionMsg}
//               </div>
//             )}

//             {/* Reject reason input */}
//             <div style={{ marginBottom: "16px" }}>
//               <label style={{
//                 display: "block", fontSize: "13px",
//                 fontWeight: "600", color: "#374151", marginBottom: "6px"
//               }}>
//                 Rejection Reason (required to reject)
//               </label>
//               <input
//                 type="text"
//                 placeholder="Enter reason for rejection..."
//                 value={rejectReason}
//                 onChange={e => setRejectReason(e.target.value)}
//                 style={{
//                   width: "100%", padding: "10px 14px",
//                   border: "1.5px solid #e2e8f0", borderRadius: "8px",
//                   fontSize: "14px", outline: "none", boxSizing: "border-box"
//                 }}
//               />
//             </div>

//             {/* Action buttons */}
//             <div style={{ display: "flex", gap: "12px" }}>
//               <button
//                 disabled={processing}
//                 onClick={() => handleApprove(selectedClaim.id, selectedClaim.status)}
//                 style={{
//                   flex: 1, padding: "12px",
//                   background: "linear-gradient(90deg,#15803d,#22c55e)",
//                   color: "white", border: "none", borderRadius: "10px",
//                   fontSize: "14px", fontWeight: "700", cursor: "pointer"
//                 }}
//               >
//                 {processing ? "⏳..." : `✅ ${getApproveLabel(selectedClaim.status)}`}
//               </button>

//               <button
//                 disabled={processing}
//                 onClick={() => handleReject(selectedClaim.id)}
//                 style={{
//                   flex: 1, padding: "12px",
//                   background: "linear-gradient(90deg,#dc2626,#ef4444)",
//                   color: "white", border: "none", borderRadius: "10px",
//                   fontSize: "14px", fontWeight: "700", cursor: "pointer"
//                 }}
//               >
//                 {processing ? "⏳..." : "❌ Reject"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { getDashboard } from "../services/employeeService.js";
import { getMyExpenses } from "../services/expenseService.js";
import DashboardStats from "../components/dashboard/DashboardStats";
import DashboardCharts from "../components/dashboard/DashboardCharts";
import DashboardInsights from "../components/dashboard/DashboardInsights";
import api from "../api/axiosConfig.js";
import "../styles/DashboardPage.css";
import { getReceiptsByExpense } from "../services/receiptService.js";

export default function DashboardPage() {
  const { user } = useAuth();
  const isFinance  = user?.role === "FINANCE";
  const isManager  = user?.role === "MANAGER";
  const isEmployee = user?.role === "EMPLOYEE";
  const canReview  = isFinance || isManager || user?.role === "ADMIN";

  const [summary, setSummary]   = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [pending, setPending]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");

  // ── Single shared dialog state ──
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [showDialog, setShowDialog]       = useState(false);
  const [rejectReason, setRejectReason]   = useState("");
  const [processing, setProcessing]     = useState(false);
  const [actionMsg, setActionMsg]         = useState("");
  const [receipts, setReceipts]           = useState([]);
  const [receiptsLoading, setReceiptsLoading] = useState(false);

  // ── Receipt Pop-up Preview State ──
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      const [summaryData, expenseData] = await Promise.all([
        getDashboard(),
        getMyExpenses()
      ]);
      setSummary(summaryData);
      setExpenses(expenseData);

      if (["MANAGER", "FINANCE", "ADMIN"].includes(user?.role)) {
        try {
          const res = await api.get("/expenses/pending");
          setPending(res.data);
        } catch (pendingErr) {
          console.error("Failed to load pending approvals", pendingErr);
          setPending([]);
        }
      }
    } catch (err) {
      setError("Failed to load dashboard data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openClaim = async (claim) => {
    setSelectedClaim(claim);
    setShowDialog(true);
    setActionMsg("");
    setRejectReason("");
    setReceipts([]);
    setReceiptsLoading(true);
    try {
      const res = await getReceiptsByExpense(claim.id);
      const data = res?.data !== undefined ? res.data : res;
      setReceipts(Array.isArray(data) ? data : (data ? [data] : []));
    } catch (err) {
      console.error("Failed to load receipts", err);
      setReceipts([]);
    } finally {
      setReceiptsLoading(false);
    }
  };

  const closeDialog = () => {
    setShowDialog(false);
    setSelectedClaim(null);
    setRejectReason("");
    setReceipts([]);
    setPreviewUrl(null);
  };

  // Safe receipt URL formatter
  const getReceiptUrl = (receipt) => {
    if (!receipt) return null;

    let raw = typeof receipt === "string" 
      ? receipt 
      : (receipt?.fileUrl || receipt?.url || receipt?.filePath || 
         receipt?.path || receipt?.receiptUrl || receipt?.fileName || 
         receipt?.storedFileName || null);

    if (!raw) return null;

    if (/^(https?:\/\/|data:)/i.test(raw)) return raw;

    // Normalize Windows slashes
    raw = raw.replace(/\\/g, "/");

    const uploadIndex = raw.indexOf("uploads/");
    if (uploadIndex !== -1) {
      raw = raw.substring(uploadIndex);
    }

    const cleanPath = raw.replace(/^[/\\]+/, "");
    const baseURL = (api.defaults.baseURL || "").replace(/\/api\/?$/, "").replace(/\/$/, "");

    return `${baseURL}/${cleanPath}`;
  };

  const isImageFile = (url) => /\.(jpe?g|png|gif|webp)$/i.test(url || "");

  const getApproveLabel = (status) => {
    if (status === "MANAGER_APPROVED") return "Finance Approve";
    if (status === "FINANCE_APPROVED") return "Mark Reimbursed";
    return "Approve";
  };

  const handleApprove = async (id, currentStatus) => {
    setProcessing(true);
    const nextStatus =
      currentStatus === "SUBMITTED" || currentStatus === "UNDER_REVIEW"
        ? "MANAGER_APPROVED"
        : currentStatus === "MANAGER_APPROVED"
        ? "FINANCE_APPROVED"
        : "REIMBURSED";
    try {
      await api.post(`/expenses/${id}/review`, { status: nextStatus });
      setActionMsg("✅ Claim approved successfully!");
      closeDialog();
      await loadData();
    } catch (err) {
      setActionMsg("❌ Failed to approve");
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async (id) => {
    if (!rejectReason.trim()) {
      setActionMsg("⚠️ Please enter a rejection reason");
      return;
    }
    setProcessing(true);
    try {
      await api.post(`/expenses/${id}/review`, {
        status: "REJECTED",
        rejectionReason: rejectReason
      });
      setActionMsg("Claim rejected.");
      closeDialog();
      await loadData();
    } catch (err) {
      setActionMsg("❌ Failed to reject");
    } finally {
      setProcessing(false);
    }
  };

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

      {/* ===== Welcome Banner ===== */}
      <div className="dashboard-banner">
        <div className="banner-left">
          <h1>👋 Welcome Back, {user?.fullName}</h1>
          <p className="banner-subtitle">
            Manage your expense claims, approvals and reimbursements from one place.
          </p>
        </div>

        <div className="banner-right">
          <div className="banner-card">
            <span>Today</span>
            <h3>
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </h3>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {error && <div className="dashboard-error">⚠️ {error}</div>}
      {actionMsg && !showDialog && (
        <div className="dashboard-error" style={{ background: "#f0fdf4", border: "1px solid #86efac", color: "#15803d" }}>
          {actionMsg}
        </div>
      )}

      {/* Visualizations */}
      <DashboardStats summary={summary} />
      <DashboardCharts summary={summary} expenses={expenses} />
      <DashboardInsights summary={summary} expenses={expenses} />

      {/* ── Pending Approvals Table ── */}
      {canReview && (
        <div className="expenses-table-card" style={{ marginBottom: "28px" }}>
          <div className="expenses-table-header">
            <h2>⏳ Pending Approvals</h2>
            <span style={{
              background: "#fef3c7", color: "#92400e",
              padding: "4px 14px", borderRadius: "20px",
              fontSize: "13px", fontWeight: "700"
            }}>
              {pending.length} pending
            </span>
          </div>

          {pending.length === 0 ? (
            <div className="expenses-empty">
              <div className="empty-icon">🎉</div>
              <p>No pending approvals</p>
              <p>All claims are up to date!</p>
            </div>
          ) : (
            <div className="expenses-table-wrapper">
              <table className="expenses-table">
                <thead>
                  <tr>
                    <th>Claim No</th>
                    <th>Employee</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Submitted Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pending.map((claim) => {
                    const sc = getStatusColor(claim.status);
                    return (
                      <tr key={claim.id}>
                        <td className="claim-number">{claim.claimNumber}</td>
                        <td className="expense-title">{claim.employeeName}</td>
                        <td>
                          <span className="category-badge">{claim.category}</span>
                        </td>
                        <td className="amount-cell">
                          ₹{Number(claim.amount).toLocaleString("en-IN")}
                        </td>
                        <td className="date-cell">
                          {new Date(claim.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit", month: "short"
                          })}
                        </td>
                        <td>
                          <span className="status-badge" style={{ background: sc.bg, color: sc.color }}>
                            {claim.status}
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => openClaim(claim)}
                            style={{
                              background: "#eff6ff",
                              color: "#1d4ed8",
                              border: "1px solid #bfdbfe",
                              borderRadius: "6px",
                              padding: "5px 14px",
                              fontSize: "13px",
                              fontWeight: "600",
                              cursor: "pointer"
                            }}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ── Recent Expenses Table ── */}
      <div className="expenses-table-card">
        <div className="expenses-table-header">
          <h2>📋 Recent Expenses</h2>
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
                      <td className="claim-number">{exp.claimNumber}</td>
                      <td className="expense-title">{exp.title}</td>
                      <td>
                        <span className="category-badge">{exp.category}</span>
                      </td>
                      <td className="amount-cell">
                        ₹{Number(exp.amount).toLocaleString("en-IN")}
                      </td>
                      <td className="date-cell">
                        {new Date(exp.expenseDate).toLocaleDateString("en-IN")}
                      </td>
                      <td>
                        <span className="status-badge" style={{ background: sc.bg, color: sc.color }}>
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

      {/* ── Claim Details Modal ── */}
      {showDialog && selectedClaim && (
        <div
          onClick={closeDialog}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 1000, display: "flex",
            alignItems: "center", justifyContent: "center",
            padding: "20px"
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white", borderRadius: "16px",
              padding: "32px", width: "100%", maxWidth: "560px",
              maxHeight: "90vh", overflowY: "auto",
              boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
              fontFamily: "'Segoe UI', sans-serif"
            }}
          >
            {/* Modal Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <h2 style={{ margin: 0, color: "#1B3A6B", fontSize: "18px" }}>
                📋 Claim Details
              </h2>
              <button
                onClick={closeDialog}
                style={{
                  background: "#f1f5f9", border: "none",
                  borderRadius: "8px", padding: "6px 12px",
                  cursor: "pointer", fontSize: "14px", color: "#64748b"
                }}
              >
                ✕ Close
              </button>
            </div>

            {/* Info Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px" }}>
              {[
                ["Claim No", selectedClaim.claimNumber],
                ["Employee", selectedClaim.employeeName],
                ["Department", selectedClaim.department || "—"],
                ["Category", selectedClaim.category],
                ["Amount", `₹${Number(selectedClaim.amount).toLocaleString("en-IN")}`],
                ["Date", new Date(selectedClaim.expenseDate).toLocaleDateString("en-IN")],
                ["Status", selectedClaim.status],
                ["Fraud Flag", selectedClaim.fraudFlagged ? "⚠️ Yes" : "✅ No"],
              ].map(([label, value]) => (
                <div key={label} style={{ background: "#f8fafc", borderRadius: "8px", padding: "12px 14px" }}>
                  <p style={{ margin: "0 0 4px", fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
                    {label}
                  </p>
                  <p style={{ margin: 0, fontSize: "14px", color: "#1e293b", fontWeight: "600" }}>
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Title & Description */}
            <div style={{ background: "#f8fafc", borderRadius: "8px", padding: "12px 14px", marginBottom: "20px" }}>
              <p style={{ margin: "0 0 4px", fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
                Title
              </p>
              <p style={{ margin: "0 0 8px", fontSize: "14px", color: "#1e293b" }}>
                {selectedClaim.title}
              </p>
              {selectedClaim.description && (
                <>
                  <p style={{ margin: "8px 0 4px", fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
                    Description
                  </p>
                  <p style={{ margin: 0, fontSize: "13px", color: "#475569" }}>
                    {selectedClaim.description}
                  </p>
                </>
              )}
            </div>

            {/* Uploaded Receipts Section */}
            <div style={{ background: "#f8fafc", borderRadius: "8px", padding: "12px 14px", marginBottom: "20px" }}>
              <p style={{ margin: "0 0 8px", fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
                Uploaded Bill / Receipt
              </p>
              {receiptsLoading && (
                <p style={{ margin: 0, fontSize: "13px", color: "#94a3b8" }}>
                  Loading uploaded files...
                </p>
              )}

              {!receiptsLoading && receipts.length === 0 && (
                <p style={{ margin: 0, fontSize: "13px", color: "#94a3b8" }}>
                  No file was uploaded for this claim.
                </p>
              )}

              {!receiptsLoading && receipts.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {receipts.map((r, idx) => {
                    const receiptUrl = getReceiptUrl(r);
                    if (!receiptUrl) return null;

                    return (
                      <button
                        key={r.id || idx}
                        onClick={() => setPreviewUrl(receiptUrl)}
                        style={{
                          display: "inline-flex", alignItems: "center", gap: "6px",
                          background: "#3b82f6", color: "white", border: "none",
                          borderRadius: "8px", padding: "8px 16px",
                          fontSize: "13px", fontWeight: "600", cursor: "pointer",
                          boxShadow: "0 2px 4px rgba(59, 130, 246, 0.25)"
                        }}
                      >
                        👁️ Preview Receipt {receipts.length > 1 ? `#${idx + 1}` : ""}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* AI Notes */}
            {selectedClaim.aiNotes && selectedClaim.aiNotes !== "No anomalies detected." && (
              <div style={{
                background: "#fefce8", border: "1px solid #fde68a",
                borderRadius: "8px", padding: "12px 14px",
                marginBottom: "20px", fontSize: "13px", color: "#92400e"
              }}>
                🤖 AI Notes: {selectedClaim.aiNotes}
              </div>
            )}

            {actionMsg && (
              <div style={{
                background: "#fef2f2", border: "1px solid #fecaca",
                borderRadius: "8px", padding: "10px 14px",
                marginBottom: "16px", color: "#dc2626", fontSize: "13px"
              }}>
                {actionMsg}
              </div>
            )}

            {/* Reject reason input */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                Rejection Reason (required to reject)
              </label>
              <input
                type="text"
                placeholder="Enter reason for rejection..."
                value={rejectReason}
                onChange={e => setRejectReason(e.target.value)}
                style={{
                  width: "100%", padding: "10px 14px",
                  border: "1.5px solid #e2e8f0", borderRadius: "8px",
                  fontSize: "14px", outline: "none", boxSizing: "border-box"
                }}
              />
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: "12px" }}>
              <button
                disabled={processing}
                onClick={() => handleApprove(selectedClaim.id, selectedClaim.status)}
                style={{
                  flex: 1, padding: "12px",
                  background: "linear-gradient(90deg,#15803d,#22c55e)",
                  color: "white", border: "none", borderRadius: "10px",
                  fontSize: "14px", fontWeight: "700", cursor: "pointer"
                }}
              >
                {processing ? "⏳..." : `✅ ${getApproveLabel(selectedClaim.status)}`}
              </button>

              <button
                disabled={processing}
                onClick={() => handleReject(selectedClaim.id)}
                style={{
                  flex: 1, padding: "12px",
                  background: "linear-gradient(90deg,#dc2626,#ef4444)",
                  color: "white", border: "none", borderRadius: "10px",
                  fontSize: "14px", fontWeight: "700", cursor: "pointer"
                }}
              >
                {processing ? "⏳..." : "❌ Reject"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Receipt Image/Document Preview Pop-up ── */}
      {previewUrl && (
        <div
          onClick={() => setPreviewUrl(null)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0, 0, 0, 0.75)",
            zIndex: 1100, display: "flex",
            alignItems: "center", justifyContent: "center",
            padding: "20px"
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white", borderRadius: "16px",
              padding: "24px", maxWidth: "800px", width: "100%",
              maxHeight: "90vh", display: "flex", flexDirection: "column",
              alignItems: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
              position: "relative"
            }}
          >
            <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ margin: 0, fontSize: "16px", color: "#1e293b" }}>🧾 Receipt Preview</h3>
              <button
                onClick={() => setPreviewUrl(null)}
                style={{
                  background: "#f1f5f9", border: "none",
                  borderRadius: "8px", padding: "6px 12px",
                  cursor: "pointer", fontSize: "14px", color: "#64748b"
                }}
              >
                ✕ Close Preview
              </button>
            </div>

            {/* Display content based on file extension */}
            {isImageFile(previewUrl) ? (
              <img
                src={previewUrl}
                alt="Receipt Preview"
                style={{
                  maxWidth: "100%", maxHeight: "70vh",
                  objectFit: "contain", borderRadius: "8px",
                  border: "1px solid #e2e8f0"
                }}
              />
            ) : (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <p style={{ fontSize: "16px", marginBottom: "20px", color: "#475569" }}>
                  This document type cannot be embedded directly in preview.
                </p>
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "#2563eb", color: "white",
                    padding: "10px 20px", borderRadius: "8px",
                    textDecoration: "none", fontWeight: "600", fontSize: "14px"
                  }}
                >
                  🔗 Open / Download File
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
// import { useState, useEffect } from "react";
// import api from "../api/axiosConfig.js";
// import "../styles/ApprovalPage.css";
// import { getReceipts } from "../services/expenseService.js";
// import { useAuth } from "../context/AuthContext";


// const STATUS_COLORS = {
//   SUBMITTED:        { bg: "#eff6ff", color: "#1d4ed8" },
//   UNDER_REVIEW:     { bg: "#f0f9ff", color: "#0369a1" },
//   MANAGER_APPROVED: { bg: "#fefce8", color: "#a16207" },
//   FINANCE_APPROVED: { bg: "#f0fdf4", color: "#15803d" },
// };

// export default function ApprovalPage() {
//   const [claims, setClaims]           = useState([]);
//   const [loading, setLoading]         = useState(true);
//   const [error, setError]             = useState("");
//   const [rejectReasons, setRejectReasons] = useState({});
//   const [showReject, setShowReject]   = useState({});
//   const [processing, setProcessing]   = useState({});
//   const [statusFilter, setStatusFilter] = useState("ALL");
//   const [selectedClaim, setSelectedClaim] = useState(null);
// const [showDialog, setShowDialog] = useState(false);
// const [receipts, setReceipts] = useState([]);
// const [receiptsLoading, setReceiptsLoading] = useState(false);
// const [rejectReason, setRejectReason] = useState("");

//   const { user } = useAuth();

// useEffect(() => {
//     if (user) {
//         loadClaims();
//     }
// }, [user]);

// const loadClaims = async () => {
//   try {
//     setLoading(true);

//     let res;

//     if (user?.role === "MANAGER") {
//       res = await api.get("/expenses/pending");
//     } else if (user?.role === "FINANCE") {
//       res = await api.get("/expenses/finance/pending");
//     } else {
//       res = { data: [] };
//     }

//     setClaims(res.data);

//   } catch {
//     setError("Failed to load pending claims");
//   } finally {
//     setLoading(false);
//   }
// };

// const getNextStatus = (currentStatus) => {
//   switch (currentStatus) {
//     case "SUBMITTED":
//     case "UNDER_REVIEW":
//       return "MANAGER_APPROVED";
//     case "MANAGER_APPROVED":
//       return "FINANCE_APPROVED";
//     case "FINANCE_APPROVED":
//       return "REIMBURSED";
//     default:
//       return "MANAGER_APPROVED";
//   }
// };

// const getApproveLabel = (status) => {
//   switch (status) {
//     case "MANAGER_APPROVED": return "✅ Finance Approve";
//     case "FINANCE_APPROVED": return "💰 Mark Reimbursed";
//     default:                 return "✅ Approve";
//   }
// };

// const handleApprove = async (id, currentStatus) => {
//   setProcessing(p => ({ ...p, [id]: true }));
//   setError("");
//   try {
//     const nextStatus = getNextStatus(currentStatus);
//     if (user.role === "MANAGER") {

//     await api.post(`/expenses/${id}/review`, {
//         status: "MANAGER_APPROVED"
//     });

// } else if (user.role === "FINANCE") {

//     await api.post(`/expenses/${id}/finance/approve`);

// }
//     await loadClaims();
//   } catch (err) {
//     setError(err.response?.data?.message || "Failed to approve");
//   } finally {
//     setProcessing(p => ({ ...p, [id]: false }));
//   }
// };

//   const handleReject = async (id) => {
//     const reason = rejectReasons[id];
//     if (!reason?.trim()) {
//       setError("Please provide a rejection reason");
//       return;
//     }
//     setProcessing(p => ({ ...p, [id]: true }));
//     try {
//       // await api.post(`/expenses/${id}/review`, {
//       //   status: "REJECTED",
//       //   rejectionReason: reason
//       // });
//       if (user.role === "MANAGER") {

//     await api.post(`/expenses/${id}/review`, {
//         status: "REJECTED",
//         rejectionReason: reason
//     });

// } else if (user.role === "FINANCE") {

//     await api.post(
//         `/expenses/${id}/finance/reject?reason=${encodeURIComponent(reason)}`
//     );

// }
//       await loadClaims();
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to reject");
//     } finally {
//       setProcessing(p => ({ ...p, [id]: false }));
//     }
//   };

//   // const filtered = statusFilter === "ALL"
//   //   ? claims
//   //   : claims.filter(c => c.status === statusFilter);
//   const filtered = claims.filter(claim => {

//     if (user?.role === "MANAGER") {
//         return (
//             claim.status === "SUBMITTED" ||
//             claim.status === "UNDER_REVIEW"
//         );
//     }

//     if (user?.role === "FINANCE") {
//         return claim.status === "MANAGER_APPROVED";
//     }

//     return false;
// });

//   if (loading) return (
//     <div className="page-loader">
//       <div className="spinner" />
//       <p>Loading pending claims...</p>
//     </div>
//   );
//   const openClaim = async (claim) => {

//     setSelectedClaim(claim);
//     setShowDialog(true);
//     setRejectReason("");
//     setReceipts([]);
//     setReceiptsLoading(true);

//     try {

//         const data = await getReceipts(claim.id);

//         setReceipts(
//             Array.isArray(data)
//             ? data
//             : data ? [data] : []
//         );

//     } catch(err){

//         console.log(err);
//         setReceipts([]);

//     }
//     finally{
//         setReceiptsLoading(false);
//     }
// };


// const closeDialog = () =>{
//     setShowDialog(false);
//     setSelectedClaim(null);
//     setReceipts([]);
// };

//   return (
//     <div className="approval-wrapper">

//       <div className="approval-header">
//         <h1>✅ Approvals</h1>
//         {claims.length > 0 && (
//           <span className="approval-count">
//             {claims.length} pending
//           </span>
//         )}
//       </div>

//       {error && (
//         <div className="page-error" style={{
//           background: "#fef2f2", border: "1px solid #fecaca",
//           borderRadius: "10px", padding: "12px 16px",
//           color: "#dc2626", marginBottom: "20px"
//         }}>
//           ⚠️ {error}
//         </div>
//       )}

//       <div className="approval-filters">
//         <select
//           className="filter-select"
//           value={statusFilter}
//           onChange={e => setStatusFilter(e.target.value)}
//         >
//           <option value="ALL">All Pending</option>
//           <option value="SUBMITTED">Submitted</option>
//           <option value="UNDER_REVIEW">Under Review</option>
//           <option value="MANAGER_APPROVED">Manager Approved</option>
//         </select>
//       </div>

//       {filtered.length === 0 ? (
//         <div className="approval-empty">
//           <div className="empty-icon">🎉</div>
//           <h3>No pending approvals</h3>
//           <p>All caught up! No expense claims waiting for review.</p>
//         </div>
//       ) : (
//         <div className="approval-list">
//           {filtered.map(claim => {
//             const sc = STATUS_COLORS[claim.status] ||
//               { bg: "#f1f5f9", color: "#475569" };
//             return (
//               <div key={claim.id} className="approval-card">

//                 <div className="approval-card-header">
//                   <span className="approval-claim-no">
//                     {claim.claimNumber}
//                   </span>
//                   <div style={{ display: "flex", alignItems: "center" }}>
//                     {claim.fraudFlagged && (
//                       <span className="fraud-flag">⚠️ Fraud Flag</span>
//                     )}
//                     {claim.duplicateFlagged && (
//                       <span className="fraud-flag">🔁 Duplicate</span>
//                     )}
//                     <span
//                       style={{
//                         background: sc.bg, color: sc.color,
//                         padding: "4px 12px", borderRadius: "20px",
//                         fontSize: "12px", fontWeight: "600",
//                         marginLeft: "8px"
//                       }}
//                     >
//                       {claim.status}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="approval-card-body">
//                   <div className="approval-meta">
//                     <div className="approval-meta-item">
//                       <label>Employee</label>
//                       <span>{claim.employeeName}</span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Department</label>
//                       <span>{claim.department || "—"}</span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Category</label>
//                       <span>{claim.category}</span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Amount</label>
//                       <span className="approval-amount">
//                         ₹{Number(claim.amount).toLocaleString("en-IN")}
//                       </span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Title</label>
//                       <span>{claim.title}</span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Date</label>
//                       <span>
//                         {new Date(claim.expenseDate)
//                           .toLocaleDateString("en-IN")}
//                       </span>
//                     </div>
//                   </div>

//                   {claim.aiNotes && claim.aiNotes !== "No anomalies detected." && (
//                     <div style={{
//                       background: "#fefce8",
//                       border: "1px solid #fde68a",
//                       borderRadius: "8px",
//                       padding: "10px 14px",
//                       fontSize: "13px",
//                       color: "#92400e"
//                     }}>
//                       🤖 AI Notes: {claim.aiNotes}
//                     </div>
//                   )}
//                 </div>

//                 <div className="approval-card-footer">

//   <button
//     className="btn-view"
//     onClick={() => openClaim(claim)}
//   >
//     👁 View
//   </button>

//   {/* ================= MANAGER ================= */}
//   {user?.role === "MANAGER" && (
//     <>
//       <button
//         className="btn-approve"
//         disabled={processing[claim.id]}
//         onClick={() => handleApprove(claim.id, claim.status)}
//       >
//         {processing[claim.id]
//           ? "⏳ Processing..."
//           : "✅ Manager Approve"}
//       </button>

//       {!showReject[claim.id] ? (
//         <button
//           className="btn-reject"
//           onClick={() =>
//             setShowReject(r => ({
//               ...r,
//               [claim.id]: true
//             }))
//           }
//         >
//           ❌ Reject
//         </button>
//       ) : (
//         <>
//           <input
//             className="rejection-input"
//             placeholder="Enter rejection reason..."
//             value={rejectReasons[claim.id] || ""}
//             onChange={e =>
//               setRejectReasons(r => ({
//                 ...r,
//                 [claim.id]: e.target.value
//               }))
//             }
//           />

//           <button
//             className="btn-reject"
//             disabled={processing[claim.id]}
//             onClick={() => handleReject(claim.id)}
//           >
//             {processing[claim.id]
//               ? "⏳"
//               : "Confirm Reject"}
//           </button>
//         </>
//       )}
//     </>
//   )}

//   {/* ================= FINANCE ================= */}
//   {user?.role === "FINANCE" && (
//     <>
//       {claim.status === "MANAGER_APPROVED" && (
//         <>
//           <button
//             className="btn-approve"
//             disabled={processing[claim.id]}
//             onClick={() => handleApprove(claim.id, claim.status)}
//           >
//             {processing[claim.id]
//               ? "⏳ Processing..."
//               : "💰 Finance Approve"}
//           </button>

//           {!showReject[claim.id] ? (
//             <button
//               className="btn-reject"
//               onClick={() =>
//                 setShowReject(r => ({
//                   ...r,
//                   [claim.id]: true
//                 }))
//               }
//             >
//               ❌ Reject
//             </button>
//           ) : (
//             <>
//               <input
//                 className="rejection-input"
//                 placeholder="Enter rejection reason..."
//                 value={rejectReasons[claim.id] || ""}
//                 onChange={e =>
//                   setRejectReasons(r => ({
//                     ...r,
//                     [claim.id]: e.target.value
//                   }))
//                 }
//               />

//               <button
//                 className="btn-reject"
//                 disabled={processing[claim.id]}
//                 onClick={() => handleReject(claim.id)}
//               >
//                 {processing[claim.id]
//                   ? "⏳"
//                   : "Confirm Reject"}
//               </button>
//             </>
//           )}
//         </>
//       )}

//       {claim.status === "FINANCE_APPROVED" && (
//         <button
//           className="btn-reimburse"
//           onClick={() => handleReimburse(claim.id)}
//         >
//           💰 Reimburse
//         </button>
//       )}
//     </>
//   )}

// </div>
//       {
// showDialog && selectedClaim && (

// <div
// style={{
// position:"fixed",
// inset:0,
// background:"rgba(0,0,0,.5)",
// display:"flex",
// alignItems:"center",
// justifyContent:"center",
// zIndex:2000
// }}
// >


// <div
// style={{
// background:"#fff",
// width:"550px",
// maxHeight:"90vh",
// overflowY:"auto",
// borderRadius:"16px",
// padding:"30px"
// }}
// >


// <h2>
// 📋 Claim Details
// </h2>


// <hr/>


// <div className="dialog-grid">


// <p>
// <b>Claim No:</b>
// <br/>
// {selectedClaim.claimNumber}
// </p>


// <p>
// <b>Employee:</b>
// <br/>
// {selectedClaim.employeeName}
// </p>


// <p>
// <b>Department:</b>
// <br/>
// {selectedClaim.department || "-"}
// </p>


// <p>
// <b>Category:</b>
// <br/>
// {selectedClaim.category}
// </p>


// <p>
// <b>Amount:</b>
// <br/>
// ₹{Number(selectedClaim.amount).toLocaleString("en-IN")}
// </p>


// <p>
// <b>Date:</b>
// <br/>
// {
// new Date(selectedClaim.expenseDate)
// .toLocaleDateString("en-IN")
// }
// </p>


// </div>



// <div className="dialog-section">

// <b>Title</b>

// <p>
// {selectedClaim.title}
// </p>


// <b>Description</b>

// <p>
// {
// selectedClaim.description ||
// "No description"
// }
// </p>

// </div>



// <div className="dialog-section">

// <b>
// 📎 Uploaded Receipt
// </b>


// {
// receiptsLoading ?

// <p>Loading...</p>

// :

// receipts.length===0 ?

// <p>No receipt uploaded</p>


// :

// receipts.map((r,i)=>(

// <a
// key={i}
// href={r.fileUrl || r.url}
// target="_blank"
// >

// 📄 Receipt {i+1}

// </a>

// ))

// }

// </div>



// {
// selectedClaim.aiNotes &&

// <div className="ai-box">

// 🤖 {selectedClaim.aiNotes}

// </div>

// }




// <div
// style={{
// display:"flex",
// gap:"15px",
// marginTop:"20px"
// }}
// >


// <button
// className="btn-approve"
// onClick={()=>
// handleApprove(
// selectedClaim.id,
// selectedClaim.status
// )
// }
// >

// ✅ Approve

// </button>



// <button
// className="btn-reject"
// onClick={()=>
// handleReject(selectedClaim.id)
// }
// >

// ❌ Reject

// </button>



// <button
// onClick={closeDialog}
// >

// Close

// </button>


// </div>



// </div>

// </div>

// )
// }
//     </div>
//   );
// }




// import { useState, useEffect } from "react";
// import api from "../api/axiosConfig.js";
// import "../styles/ApprovalPage.css";
// import { getReceipts } from "../services/expenseService.js";
// import { useAuth } from "../context/AuthContext";

// const STATUS_COLORS = {
//   SUBMITTED:        { bg: "#eff6ff", color: "#1d4ed8" },
//   UNDER_REVIEW:     { bg: "#f0f9ff", color: "#0369a1" },
//   MANAGER_APPROVED: { bg: "#fefce8", color: "#a16207" },
//   FINANCE_APPROVED: { bg: "#f0fdf4", color: "#15803d" },
// };

// export default function ApprovalPage() {
//   const [claims, setClaims]             = useState([]);
//   const [loading, setLoading]           = useState(true);
//   const [error, setError]               = useState("");
//   const [rejectReasons, setRejectReasons] = useState({});
//   const [showReject, setShowReject]     = useState({});
//   const [processing, setProcessing]     = useState({});
//   const [statusFilter, setStatusFilter] = useState("ALL");
//   const [selectedClaim, setSelectedClaim] = useState(null);
//   const [showDialog, setShowDialog]     = useState(false);
//   const [receipts, setReceipts]         = useState([]);
//   const [receiptsLoading, setReceiptsLoading] = useState(false);
//   const [dialogRejectReason, setDialogRejectReason] = useState("");
//   const [showDialogRejectInput, setShowDialogRejectInput] = useState(false);

//   const { user } = useAuth();

//   useEffect(() => {
//     if (user) {
//       loadClaims();
//     }
//   }, [user]);

//   // const loadClaims = async () => {
//   //   try {
//   //     setLoading(true);
//   //     setError("");
//   //     let res;

//   //     if (user?.role === "MANAGER") {
//   //       res = await api.get("/expenses/pending");
//   //     } else if (user?.role === "FINANCE") {
//   //       res = await api.get("/expenses/finance/pending");
//   //     } else {
//   //       res = { data: [] };
//   //     }

//   //     setClaims(res.data || []);
//   //   } catch {
//   //     setError("Failed to load pending claims");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   const loadClaims = async () => {
//   try {
//     setLoading(true);
//     setError("");

//     let res;

//     if (user?.role === "MANAGER") {
//       res = await api.get("/expenses/pending");
//     } else if (user?.role === "FINANCE") {
//       res = await api.get("/expenses/finance/pending");
//     } else {
//       res = { data: [] };
//     }

//     console.log("Current User:", user);
//     console.log("Role:", user?.role);
//     console.log("API Response:", res.data);

//     setClaims(res.data || []);

//   } catch (err) {
//     console.error(err);
//     setError("Failed to load pending claims");
//   } finally {
//     setLoading(false);
//   }
// };

//   const handleApprove = async (id, currentStatus) => {
//     setProcessing(p => ({ ...p, [id]: true }));
//     setError("");
//     try {
//       if (user.role === "MANAGER") {
//         await api.post(`/expenses/${id}/review`, {
//           status: "MANAGER_APPROVED"
//         });
//       } else if (user.role === "FINANCE") {
//         await api.post(`/expenses/${id}/finance/approve`);
//       }
      
//       if (showDialog) closeDialog();
//       await loadClaims();
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to approve");
//     } finally {
//       setProcessing(p => ({ ...p, [id]: false }));
//     }
//   };

//   const handleReject = async (id, customReason = null) => {
//     const reason = customReason || rejectReasons[id];
//     if (!reason?.trim()) {
//       setError("Please provide a rejection reason");
//       return;
//     }

//     setProcessing(p => ({ ...p, [id]: true }));
//     setError("");
//     try {
//       if (user.role === "MANAGER") {
//         await api.post(`/expenses/${id}/review`, {
//           status: "REJECTED",
//           rejectionReason: reason
//         });
//       } else if (user.role === "FINANCE") {
//         await api.post(
//           `/expenses/${id}/finance/reject?reason=${encodeURIComponent(reason)}`
//         );
//       }

//       if (showDialog) closeDialog();
//       await loadClaims();
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to reject");
//     } finally {
//       setProcessing(p => ({ ...p, [id]: false }));
//     }
//   };

//   // FIX 1: Implemented missing handleReimburse function
//   // const handleReimburse = async (id) => {
//   //   setProcessing(p => ({ ...p, [id]: true }));
//   //   setError("");
//   //   try {
//   //     await api.post(`/expenses/${id}/reimburse`);
//   //     await loadClaims();
//   //   } catch (err) {
//   //     setError(err.response?.data?.message || "Failed to process reimbursement");
//   //   } finally {
//   //     setProcessing(p => ({ ...p, [id]: false }));
//   //   }
//   // };
// const handleReimburse = async (id) => {
//     try {
//         await api.post(`/expenses/${id}/reimburse`);

//         alert(
//             "Reimbursement processed successfully.\n\n" +
//             "The amount will be credited with the employee's monthly salary."
//         );

//         loadClaims();
//     } catch (err) {
//         setError(
//             err.response?.data?.message ||
//             "Failed to reimburse"
//         );
//     }
// };
//   // Filter claims by role and dropdown filter
//   const filtered = claims.filter(claim => {
//     // Role filter
//     let roleMatch = false;
//     if (user?.role === "MANAGER") {
//       roleMatch = claim.status === "SUBMITTED" || claim.status === "UNDER_REVIEW";
//     } else if (user?.role === "FINANCE") {
//       roleMatch = claim.status === "MANAGER_APPROVED" || claim.status === "FINANCE_APPROVED";
//     }

//     // Dropdown status filter
//     if (statusFilter !== "ALL") {
//       return roleMatch && claim.status === statusFilter;
//     }

//     return roleMatch;
//   });

//   const openClaim = async (claim) => {
//     setSelectedClaim(claim);
//     setShowDialog(true);
//     setDialogRejectReason("");
//     setShowDialogRejectInput(false);
//     setReceipts([]);
//     setReceiptsLoading(true);

//     try {
//       const data = await getReceipts(claim.id);
//       setReceipts(Array.isArray(data) ? data : data ? [data] : []);
//     } catch (err) {
//       console.error(err);
//       setReceipts([]);
//     } finally {
//       setReceiptsLoading(false);
//     }
//   };

//   const closeDialog = () => {
//     setShowDialog(false);
//     setSelectedClaim(null);
//     setReceipts([]);
//     setDialogRejectReason("");
//     setShowDialogRejectInput(false);
//   };

//   if (loading) return (
//     <div className="page-loader">
//       <div className="spinner" />
//       <p>Loading pending claims...</p>
//     </div>
//   );

//   return (
//     <div className="approval-wrapper">

//       <div className="approval-header">
//         <h1>✅ Approvals</h1>
//         {claims.length > 0 && (
//           <span className="approval-count">
//             {claims.length} pending
//           </span>
//         )}
//       </div>

//       {error && (
//         <div className="page-error" style={{
//           background: "#fef2f2", border: "1px solid #fecaca",
//           borderRadius: "10px", padding: "12px 16px",
//           color: "#dc2626", marginBottom: "20px"
//         }}>
//           ⚠️ {error}
//         </div>
//       )}

//       <div className="approval-filters">
//         <select
//           className="filter-select"
//           value={statusFilter}
//           onChange={e => setStatusFilter(e.target.value)}
//         >
//           <option value="ALL">All Pending</option>
//           <option value="SUBMITTED">Submitted</option>
//           <option value="UNDER_REVIEW">Under Review</option>
//           <option value="MANAGER_APPROVED">Manager Approved</option>
//         </select>
//       </div>

//       {filtered.length === 0 ? (
//         <div className="approval-empty">
//           <div className="empty-icon">🎉</div>
//           <h3>No pending approvals</h3>
//           <p>All caught up! No expense claims waiting for review.</p>
//         </div>
//       ) : (
//         <div className="approval-list">
//           {filtered.map(claim => {
//             const sc = STATUS_COLORS[claim.status] || { bg: "#f1f5f9", color: "#475569" };

//             return (
//               <div key={claim.id} className="approval-card">
//                 <div className="approval-card-header">
//                   <span className="approval-claim-no">
//                     {claim.claimNumber}
//                   </span>
//                   <div style={{ display: "flex", alignItems: "center" }}>
//                     {claim.fraudFlagged && (
//                       <span className="fraud-flag">⚠️ Fraud Flag</span>
//                     )}
//                     {claim.duplicateFlagged && (
//                       <span className="fraud-flag">🔁 Duplicate</span>
//                     )}
//                     <span
//                       style={{
//                         background: sc.bg, color: sc.color,
//                         padding: "4px 12px", borderRadius: "20px",
//                         fontSize: "12px", fontWeight: "600",
//                         marginLeft: "8px"
//                       }}
//                     >
//                       {claim.status}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="approval-card-body">
//                   <div className="approval-meta">
//                     <div className="approval-meta-item">
//                       <label>Employee</label>
//                       <span>{claim.employeeName}</span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Department</label>
//                       <span>{claim.department || "—"}</span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Category</label>
//                       <span>{claim.category}</span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Amount</label>
//                       <span className="approval-amount">
//                         ₹{Number(claim.amount).toLocaleString("en-IN")}
//                       </span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Title</label>
//                       <span>{claim.title}</span>
//                     </div>
//                     <div className="approval-meta-item">
//                       <label>Date</label>
//                       <span>
//                         {new Date(claim.expenseDate).toLocaleDateString("en-IN")}
//                       </span>
//                     </div>
//                   </div>

//                   {claim.aiNotes && claim.aiNotes !== "No anomalies detected." && (
//                     <div style={{
//                       background: "#fefce8",
//                       border: "1px solid #fde68a",
//                       borderRadius: "8px",
//                       padding: "10px 14px",
//                       fontSize: "13px",
//                       color: "#92400e",
//                       marginTop: "10px"
//                     }}>
//                       🤖 AI Notes: {claim.aiNotes}
//                     </div>
//                   )}
//                 </div>

//                 <div className="approval-card-footer">
//                   <button className="btn-view" onClick={() => openClaim(claim)}>
//                     👁 View
//                   </button>

//                   {/* MANAGER ACTIONS */}
//                   {user?.role === "MANAGER" && (
//                     <>
//                       <button
//                         className="btn-approve"
//                         disabled={processing[claim.id]}
//                         onClick={() => handleApprove(claim.id, claim.status)}
//                       >
//                         {processing[claim.id] ? "⏳ Processing..." : "✅ Manager Approve"}
//                       </button>

//                       {!showReject[claim.id] ? (
//                         <button
//                           className="btn-reject"
//                           onClick={() => setShowReject(r => ({ ...r, [claim.id]: true }))}
//                         >
//                           ❌ Reject
//                         </button>
//                       ) : (
//                         <>
//                           <input
//                             className="rejection-input"
//                             placeholder="Enter rejection reason..."
//                             value={rejectReasons[claim.id] || ""}
//                             onChange={e => setRejectReasons(r => ({ ...r, [claim.id]: e.target.value }))}
//                           />
//                           <button
//                             className="btn-reject"
//                             disabled={processing[claim.id]}
//                             onClick={() => handleReject(claim.id)}
//                           >
//                             {processing[claim.id] ? "⏳" : "Confirm Reject"}
//                           </button>
//                         </>
//                       )}
//                     </>
//                   )}

//                   {/* FINANCE ACTIONS */}
//                   {user?.role === "FINANCE" && (
//                     <>
//                       {claim.status === "MANAGER_APPROVED" && (
//                         <>
//                           <button
//                             className="btn-approve"
//                             disabled={processing[claim.id]}
//                             onClick={() => handleApprove(claim.id, claim.status)}
//                           >
//                             {processing[claim.id] ? "⏳ Processing..." : "💰 Finance Approve"}
//                           </button>

//                           {!showReject[claim.id] ? (
//                             <button
//                               className="btn-reject"
//                               onClick={() => setShowReject(r => ({ ...r, [claim.id]: true }))}
//                             >
//                               ❌ Reject
//                             </button>
//                           ) : (
//                             <>
//                               <input
//                                 className="rejection-input"
//                                 placeholder="Enter rejection reason..."
//                                 value={rejectReasons[claim.id] || ""}
//                                 onChange={e => setRejectReasons(r => ({ ...r, [claim.id]: e.target.value }))}
//                               />
//                               <button
//                                 className="btn-reject"
//                                 disabled={processing[claim.id]}
//                                 onClick={() => handleReject(claim.id)}
//                               >
//                                 {processing[claim.id] ? "⏳" : "Confirm Reject"}
//                               </button>
//                             </>
//                           )}
//                         </>
//                       )}

//                       {claim.status === "FINANCE_APPROVED" && (
//                         <button
//                           className="btn-reimburse"
//                           disabled={processing[claim.id]}
//                           onClick={() => handleReimburse(claim.id)}
//                         >
//                           {processing[claim.id] ? "⏳ Processing..." : "💰 Reimburse"}
//                         </button>
//                       )}
//                     </>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* VIEW CLAIM DIALOG MODAL */}
//       {showDialog && selectedClaim && (
//         <div style={{
//           position: "fixed",
//           inset: 0,
//           background: "rgba(0,0,0,.5)",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           zIndex: 2000
//         }}>
//           <div style={{
//             background: "#fff",
//             width: "550px",
//             maxHeight: "90vh",
//             overflowY: "auto",
//             borderRadius: "16px",
//             padding: "30px"
//           }}>
//             <h2>📋 Claim Details</h2>
//             <hr />

//             <div className="dialog-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
//               <p><b>Claim No:</b><br />{selectedClaim.claimNumber}</p>
//               <p><b>Employee:</b><br />{selectedClaim.employeeName}</p>
//               <p><b>Department:</b><br />{selectedClaim.department || "-"}</p>
//               <p><b>Category:</b><br />{selectedClaim.category}</p>
//               <p><b>Amount:</b><br />₹{Number(selectedClaim.amount).toLocaleString("en-IN")}</p>
//               <p><b>Date:</b><br />{new Date(selectedClaim.expenseDate).toLocaleDateString("en-IN")}</p>
//             </div>

//             <div className="dialog-section" style={{ marginTop: "15px" }}>
//               <b>Title</b>
//               <p>{selectedClaim.title}</p>
//               <b>Description</b>
//               <p>{selectedClaim.description || "No description"}</p>
//             </div>

//             <div className="dialog-section" style={{ marginTop: "15px" }}>
//               <b>📎 Uploaded Receipt</b>
//               {receiptsLoading ? (
//                 <p>Loading receipts...</p>
//               ) : receipts.length === 0 ? (
//                 <p>No receipt uploaded</p>
//               ) : (
//                 receipts.map((r, i) => (
//                   <div key={i}>
//                     <a href={r.fileUrl || r.url} target="_blank" rel="noreferrer">
//                       📄 View Receipt {i + 1}
//                     </a>
//                   </div>
//                 ))
//               )}
//             </div>

//             {selectedClaim.aiNotes && (
//               <div className="ai-box" style={{ background: "#fefce8", padding: "10px", borderRadius: "8px", marginTop: "15px" }}>
//                 🤖 {selectedClaim.aiNotes}
//               </div>
//             )}

//             {/* Modal Rejection Input */}
//             {showDialogRejectInput && (
//               <div style={{ marginTop: "15px" }}>
//                 <input
//                   className="rejection-input"
//                   style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
//                   placeholder="Enter rejection reason..."
//                   value={dialogRejectReason}
//                   onChange={e => setDialogRejectReason(e.target.value)}
//                 />
//               </div>
//             )}

//             <div style={{ display: "flex", gap: "12px", marginTop: "20px", justifyContent: "flex-end" }}>
//               <button
//                 className="btn-approve"
//                 disabled={processing[selectedClaim.id]}
//                 onClick={() => handleApprove(selectedClaim.id, selectedClaim.status)}
//               >
//                 ✅ Approve
//               </button>

//               {!showDialogRejectInput ? (
//                 <button className="btn-reject" onClick={() => setShowDialogRejectInput(true)}>
//                   ❌ Reject
//                 </button>
//               ) : (
//                 <button
//                   className="btn-reject"
//                   disabled={processing[selectedClaim.id]}
//                   onClick={() => handleReject(selectedClaim.id, dialogRejectReason)}
//                 >
//                   Confirm Reject
//                 </button>
//               )}

//               <button onClick={closeDialog} style={{ padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }





import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import api from "../api/axiosConfig.js";
import "../styles/ApprovalPage.css";
import { getReceiptsByExpense } from "../services/receiptService.js";
import { useAuth } from "../context/AuthContext";

const STATUS_COLORS = {
  SUBMITTED: { bg: "#eff6ff", color: "#1d4ed8" },
  UNDER_REVIEW: { bg: "#f0f9ff", color: "#0369a1" },
  MANAGER_APPROVED: { bg: "#fefce8", color: "#a16207" },
  FINANCE_APPROVED: { bg: "#f0fdf4", color: "#15803d" },
};

export default function ApprovalPage() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rejectReasons, setRejectReasons] = useState({});
  const [showReject, setShowReject] = useState({});
  const [processing, setProcessing] = useState({});
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Receipt Modal State
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  // Modal / Detail States
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [receipts, setReceipts] = useState([]);
  const [receiptsLoading, setReceiptsLoading] = useState(false);
  const [dialogRejectReason, setDialogRejectReason] = useState("");
  const [showDialogRejectInput, setShowDialogRejectInput] = useState(false);

  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadClaims();
    }
  }, [user]);

  // Handle Escape key listener to close active modals
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (activeReceipt) {
          clearActiveReceipt();
        } else if (showDialog) {
          closeDialog();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeReceipt, showDialog]);

  const clearActiveReceipt = () => {
    setActiveReceipt(null);
  };

  const loadClaims = async () => {
    try {
      setLoading(true);
      setError("");

      let res;
      if (user?.role === "MANAGER") {
        res = await api.get("/expenses/pending");
      } else if (user?.role === "FINANCE") {
        res = await api.get("/expenses/finance/pending");
      } else {
        res = { data: [] };
      }

      setClaims(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load pending claims");
    } finally {
      setLoading(false);
    }
  };

  // React Approve Handler
  const handleApprove = async (claimId) => {
    setProcessing((prev) => ({ ...prev, [claimId]: true }));
    try {
      if (user?.role === "MANAGER") {
        await api.put(`/expenses/${claimId}/manager-approve`);
      } else if (user?.role === "FINANCE") {
        await api.post(`/expenses/${claimId}/finance/approve`);
      }
      loadClaims();
      if (showDialog) closeDialog();
    } catch (err) {
      console.error("Approve Error:", err);
      alert(err.response?.data?.message || "Failed to approve claim");
    } finally {
      setProcessing((prev) => ({ ...prev, [claimId]: false }));
    }
  };

  // React Reject Handler
  const handleReject = async (claimId, reasonOverride) => {
    const reason = reasonOverride || rejectReasons[claimId] || "Rejected by Manager";

    setProcessing((prev) => ({ ...prev, [claimId]: true }));
    try {
      await api.put(`/expenses/${claimId}/reject`, { rejectionReason: reason });
      loadClaims();
      if (showDialog) closeDialog();
    } catch (err) {
      console.error("Reject Error:", err);
      alert(err.response?.data?.message || "Failed to reject claim");
    } finally {
      setProcessing((prev) => ({ ...prev, [claimId]: false }));
    }
  };

  // React Reimburse Handler
  const handleReimburse = async (claimId) => {
    setProcessing((prev) => ({ ...prev, [claimId]: true }));
    try {
      await api.post(`/expenses/${claimId}/reimburse`);
      alert("Claim reimbursed successfully!");
      loadClaims();
      if (showDialog) closeDialog();
    } catch (err) {
      console.error("Reimburse Error Response:", err.response?.data);
      const backendMessage = err.response?.data?.message || err.response?.data?.error;
      alert(backendMessage || "Failed to reimburse claim (Server Error 500)");
    } finally {
      setProcessing((prev) => ({ ...prev, [claimId]: false }));
    }
  };

  const handlePreviewReceipt = async (e, receipt) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    try {
      setPreviewLoading(true);
      if (!receipt) {
        alert("No receipt data available.");
        return;
      }

      console.log("Selected Receipt Object:", receipt);

      const fileType = receipt.fileType || selectedClaim?.fileType || "";
      const fileName = receipt.fileName || selectedClaim?.fileName || "";
      let isPdf =
        fileType.toLowerCase().includes("pdf") ||
        fileName.toLowerCase().endsWith(".pdf");

      // 1. Direct Base64 Data
      const b64 =
        receipt.fileData ||
        receipt.base64Data ||
        selectedClaim?.fileData ||
        selectedClaim?.base64Data;

      if (b64) {
        const mime = fileType || (isPdf ? "application/pdf" : "image/jpeg");
        const formattedB64 = b64.startsWith("data:")
          ? b64
          : `data:${mime};base64,${b64}`;

        setActiveReceipt({ url: formattedB64, isPdf });
        return;
      }

      // 2. Fetch via Axios with Blob Response
      const targetId = receipt.id || receipt.receiptId || selectedClaim?.receiptId;
      const directPath =
        receipt.receiptUrl ||
        receipt.fileUrl ||
        receipt.filePath ||
        selectedClaim?.receiptUrl ||
        selectedClaim?.fileUrl ||
        selectedClaim?.receiptPath;

      let endpoint = "";
      if (targetId) {
        endpoint = `/receipts/view/${targetId}`;
      } else if (directPath) {
        endpoint = directPath.includes("http")
          ? directPath.replace(/^https?:\/\/[^\/]+/, "")
          : directPath;

        if (endpoint && !endpoint.startsWith("/")) {
          endpoint = `/${endpoint}`;
        }
      }

      if (endpoint) {
        const response = await api.get(endpoint, { responseType: "blob" });
        const contentType = response.headers["content-type"] || "";
        
        if (contentType.includes("application/pdf")) {
          isPdf = true;
        }

        const blob = new Blob([response.data], {
          type: isPdf ? "application/pdf" : contentType || "image/jpeg",
        });

        const blobUrl = URL.createObjectURL(blob);
        setActiveReceipt({ url: blobUrl, isPdf });
        return;
      }

      alert("Receipt path or ID missing from server response.");
    } catch (err) {
      console.error("Failed to fetch receipt:", err);
      alert("Error loading receipt: " + (err.response?.data?.message || err.message));
    } finally {
      setPreviewLoading(false);
    }
  };

  const openClaim = async (claim) => {
    if (!claim) return;

    setSelectedClaim(claim);
    setShowDialog(true);
    setReceiptsLoading(true);

    try {
      const response = await getReceiptsByExpense(claim.id);
      let list = [];

      if (Array.isArray(response) && response.length > 0) {
        list = response;
      } else if (Array.isArray(response?.data) && response.data.length > 0) {
        list = response.data;
      } else if (Array.isArray(response?.content) && response.content.length > 0) {
        list = response.content;
      } else if (Array.isArray(claim.receipts) && claim.receipts.length > 0) {
        list = claim.receipts;
      }

      if (
        list.length === 0 &&
        (claim.receiptId ||
          claim.receiptUrl ||
          claim.receiptPath ||
          claim.fileUrl ||
          claim.fileData ||
          claim.base64Data)
      ) {
        list = [
          {
            id: claim.receiptId || null,
            receiptUrl: claim.receiptUrl || claim.receiptPath || claim.fileUrl,
            fileData: claim.fileData || claim.base64Data,
            fileName: claim.fileName || "Scanned Receipt",
            fileType: claim.fileType || "",
          },
        ];
      }

      setReceipts(list);
    } catch (err) {
      console.error("Failed to fetch receipts:", err);

      if (
        claim.receiptId ||
        claim.receiptUrl ||
        claim.receiptPath ||
        claim.fileUrl ||
        claim.fileData
      ) {
        setReceipts([
          {
            id: claim.receiptId || null,
            receiptUrl: claim.receiptUrl || claim.receiptPath || claim.fileUrl,
            fileData: claim.fileData || claim.base64Data,
            fileName: claim.fileName || "Scanned Receipt",
            fileType: claim.fileType || "",
          },
        ]);
      } else {
        setReceipts([]);
      }
    } finally {
      setReceiptsLoading(false);
    }
  };

  const closeDialog = () => {
    setShowDialog(false);
    setSelectedClaim(null);
    clearActiveReceipt();
    setReceipts([]);
    setDialogRejectReason("");
    setShowDialogRejectInput(false);
  };

  const filteredClaims = claims.filter((claim) => {
    if (statusFilter === "ALL") return true;
    return claim.status === statusFilter;
  });

  if (loading) {
    return (
      <div className="page-loader">
        <div className="spinner" />
        <p>Loading pending claims...</p>
      </div>
    );
  }

  return (
    <div className="approval-wrapper">
      <div className="approval-header">
        <h1>✅ Approvals</h1>
        {claims.length > 0 && (
          <span className="approval-count">{claims.length} pending</span>
        )}
      </div>

      {error && <div className="page-error">⚠️ {error}</div>}

      <div className="approval-filters">
        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Pending</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="UNDER_REVIEW">Under Review</option>
          <option value="MANAGER_APPROVED">Manager Approved</option>
          <option value="FINANCE_APPROVED">Finance Approved</option>
        </select>
      </div>

      {filteredClaims.length === 0 ? (
        <div className="approval-empty">
          <div className="empty-icon">🎉</div>
          <h3>No pending approvals</h3>
          <p>All caught up! No expense claims waiting for review.</p>
        </div>
      ) : (
        <div className="approval-list">
          {filteredClaims.map((claim) => {
            const sc = STATUS_COLORS[claim.status] || {
              bg: "#f1f5f9",
              color: "#475569",
            };

            return (
              <div key={claim.id} className="approval-card">
                <div className="approval-card-header">
                  <span className="approval-claim-no">{claim.claimNumber}</span>
                  <div className="approval-status-group">
                    {claim.fraudFlagged && (
                      <span className="fraud-flag">⚠️ Fraud Flag</span>
                    )}
                    {claim.duplicateFlagged && (
                      <span className="fraud-flag">🔁 Duplicate</span>
                    )}
                    <span
                      className="status-badge"
                      style={{ background: sc.bg, color: sc.color }}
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
                        {new Date(claim.expenseDate).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {claim.aiNotes && claim.aiNotes !== "No anomalies detected." && (
                    <div className="ai-box">🤖 AI Notes: {claim.aiNotes}</div>
                  )}
                </div>

                <div className="approval-card-footer">
                  <button
                    type="button"
                    className="btn-view"
                    onClick={() => openClaim(claim)}
                  >
                    👁 View
                  </button>

                  {user?.role === "MANAGER" && (
                    <>
                      <button
                        type="button"
                        className="btn-approve"
                        disabled={processing[claim.id]}
                        onClick={() => handleApprove(claim.id)}
                      >
                        {processing[claim.id]
                          ? "⏳ Processing..."
                          : "✅ Manager Approve"}
                      </button>

                      {!showReject[claim.id] ? (
                        <button
                          type="button"
                          className="btn-reject"
                          onClick={() =>
                            setShowReject((r) => ({ ...r, [claim.id]: true }))
                          }
                        >
                          ❌ Reject
                        </button>
                      ) : (
                        <div className="rejection-group">
                          <input
                            className="rejection-input"
                            placeholder="Enter rejection reason..."
                            value={rejectReasons[claim.id] || ""}
                            onChange={(e) =>
                              setRejectReasons((r) => ({
                                ...r,
                                [claim.id]: e.target.value,
                              }))
                            }
                          />
                          <button
                            type="button"
                            className="btn-reject"
                            disabled={processing[claim.id]}
                            onClick={() => handleReject(claim.id)}
                          >
                            {processing[claim.id] ? "⏳" : "Confirm Reject"}
                          </button>
                        </div>
                      )}
                    </>
                  )}

                  {user?.role === "FINANCE" && (
                    <>
                      {claim.status === "MANAGER_APPROVED" && (
                        <>
                          <button
                            type="button"
                            className="btn-approve"
                            disabled={processing[claim.id]}
                            onClick={() => handleApprove(claim.id)}
                          >
                            {processing[claim.id]
                              ? "⏳ Processing..."
                              : "💰 Finance Approve"}
                          </button>

                          {!showReject[claim.id] ? (
                            <button
                              type="button"
                              className="btn-reject"
                              onClick={() =>
                                setShowReject((r) => ({
                                  ...r,
                                  [claim.id]: true,
                                }))
                              }
                            >
                              ❌ Reject
                            </button>
                          ) : (
                            <div className="rejection-group">
                              <input
                                className="rejection-input"
                                placeholder="Enter rejection reason..."
                                value={rejectReasons[claim.id] || ""}
                                onChange={(e) =>
                                  setRejectReasons((r) => ({
                                    ...r,
                                    [claim.id]: e.target.value,
                                  }))
                                }
                              />
                              <button
                                type="button"
                                className="btn-reject"
                                disabled={processing[claim.id]}
                                onClick={() => handleReject(claim.id)}
                              >
                                {processing[claim.id] ? "⏳" : "Confirm Reject"}
                              </button>
                            </div>
                          )}
                        </>
                      )}

                      {claim.status === "FINANCE_APPROVED" && (
                        <button
                          type="button"
                          className="btn-reimburse"
                          disabled={processing[claim.id]}
                          onClick={() => handleReimburse(claim.id)}
                        >
                          {processing[claim.id]
                            ? "⏳ Processing..."
                            : "💰 Reimburse"}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Claim Detail Modal */}
      {showDialog && selectedClaim && (
        <div className="dialog-overlay" onClick={closeDialog}>
          <div className="employee-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="dialog-header">
              <h2>📋 Claim Details</h2>
              <button type="button" className="close-btn" onClick={closeDialog}>
                ✖
              </button>
            </div>

            <div className="dialog-body">
              <div className="dialog-grid">
                <p>
                  <b>Claim No:</b>
                  <br />
                  {selectedClaim.claimNumber || selectedClaim.id}
                </p>
                <p>
                  <b>Employee:</b>
                  <br />
                  {selectedClaim.employeeName || "—"}
                </p>
                <p>
                  <b>Department:</b>
                  <br />
                  {selectedClaim.department || "—"}
                </p>
                <p>
                  <b>Category:</b>
                  <br />
                  {selectedClaim.category}
                </p>
                <p>
                  <b>Amount:</b>
                  <br />₹
                  {Number(selectedClaim.amount).toLocaleString("en-IN")}
                </p>
                <p>
                  <b>Date:</b>
                  <br />
                  {new Date(selectedClaim.expenseDate).toLocaleDateString("en-IN")}
                </p>
              </div>

              <div className="dialog-section">
                <b>Title</b>
                <p>{selectedClaim.title}</p>
                <br />
                <b>Description</b>
                <p>{selectedClaim.description || "No description provided"}</p>
              </div>

              <div className="dialog-section">
                <b>📎 Uploaded Receipts</b>

                {receiptsLoading ? (
                  <p>Loading receipts...</p>
                ) : !receipts || receipts.length === 0 ? (
                  <p style={{ color: "#64748b", fontStyle: "italic", marginTop: "6px" }}>
                    No receipts attached.
                  </p>
                ) : (
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "8px" }}>
                    {receipts.map((r, i) => (
                      <button
                        key={r.id || i}
                        type="button"
                        className="btn-view"
                        disabled={previewLoading}
                        style={{
                          padding: "6px 12px",
                          fontSize: "13px",
                          cursor: "pointer",
                          borderRadius: "6px",
                        }}
                        onClick={(e) => handlePreviewReceipt(e, r)}
                      >
                        {previewLoading ? "⏳ Fetching..." : `📄 Preview Receipt ${i + 1}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {selectedClaim.aiNotes && (
                <div className="dialog-section">
                  <b>AI Notes</b>
                  <p>{selectedClaim.aiNotes}</p>
                </div>
              )}

              {showDialogRejectInput && (
                <div className="dialog-section">
                  <b>Rejection Reason</b>
                  <input
                    className="rejection-input"
                    style={{ width: "100%", marginTop: "8px" }}
                    placeholder="Enter reason for rejection..."
                    value={dialogRejectReason}
                    onChange={(e) => setDialogRejectReason(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="dialog-footer">
              <button
                type="button"
                className="btn-approve"
                disabled={processing[selectedClaim.id]}
                onClick={() => handleApprove(selectedClaim.id)}
              >
                ✅ Approve
              </button>

              {!showDialogRejectInput ? (
                <button
                  type="button"
                  className="btn-reject"
                  onClick={() => setShowDialogRejectInput(true)}
                >
                  ❌ Reject
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-reject"
                  disabled={processing[selectedClaim.id]}
                  onClick={() =>
                    handleReject(selectedClaim.id, dialogRejectReason)
                  }
                >
                  Confirm Reject
                </button>
              )}

              <button type="button" className="btn-view" onClick={closeDialog}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Render Receipt Modal directly to document.body */}
      {activeReceipt &&
        createPortal(
          <div
            className="receipt-modal-overlay"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              zIndex: 99999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={clearActiveReceipt}
          >
            <div
              className="receipt-modal-content"
              style={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                padding: "16px",
                maxWidth: "700px",
                width: "90%",
                maxHeight: "85vh",
                display: "flex",
                flexDirection: "column",
                zIndex: 100000,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="receipt-modal-header"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <span style={{ fontWeight: "bold", fontSize: "16px" }}>
                  📄 Receipt Preview
                </span>
                <button
                  type="button"
                  onClick={clearActiveReceipt}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "20px",
                    cursor: "pointer",
                  }}
                >
                  ✖
                </button>
              </div>

              <div
                className="receipt-modal-body"
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflowY: "auto",
                  minHeight: "300px",
                }}
              >
                {activeReceipt.isPdf ? (
                  <iframe
                    src={activeReceipt.url}
                    title="Receipt PDF"
                    style={{ width: "100%", height: "500px", border: "none" }}
                  />
                ) : (
                  <img
                    src={activeReceipt.url}
                    alt="Receipt Preview"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "65vh",
                      objectFit: "contain",
                    }}
                  />
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
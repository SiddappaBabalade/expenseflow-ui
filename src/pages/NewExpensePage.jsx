//   import { useState, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
  
 
//   import { createExpense } from "../services/expenseService.js";
// import { uploadReceipt, scanReceipt } from "../services/receiptService.js";
//  import "../styles/NewExpensePage.css";

//   const CATEGORIES = [
//     "TRAVEL", "ACCOMMODATION", "MEALS", "OFFICE_SUPPLIES",
//     "TRAINING", "MEDICAL",
//     "MISCELLANEOUS"
//   ];

//   const ALLOWED_TYPES = [
//     "image/jpeg", "image/png", "image/jpg",
//     "application/pdf", "image/webp"
//   ];

//   const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

//   const getFileIcon = (type) => {
//     if (type === "application/pdf") return "📄";
//     if (type.startsWith("image/"))  return "🖼️";
//     return "📎";
//   };

//   const formatSize = (bytes) => {
//     if (bytes < 1024)       return bytes + " B";
//     if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
//     return (bytes / (1024 * 1024)).toFixed(1) + " MB";
//   };

//   export default function NewExpensePage() {
//     const navigate = useNavigate();
//     const location = useLocation();

//   const aiData = location.state?.aiData;

//     const [form, setForm] = useState({
//       title: "",
//       description: "",
//       category: "",
//       amount: "",
//       expenseDate: new Date().toISOString().split("T")[0]
//     });

//     useEffect(() => {

//     if (!aiData) return;

//     setForm({
//         title: aiData.predictedTitle || "",
//         description: aiData.description || "",
//         category: aiData.predictedCategory || "",
//         amount: aiData.ocrAmount || "",
//         expenseDate: aiData.ocrDate || ""
//     });

// }, [aiData]);


//     const [files, setFiles]       = useState([]);
//     const [dragOver, setDragOver] = useState(false);
//     const [scanResult, setScanResult] = useState(null);
//     const [isDuplicate, setIsDuplicate] = useState(false);
//     const [scanning, setScanning] = useState(false);
//     const [error, setError]       = useState("");
//     const [success, setSuccess]   = useState("");
//     const [loading, setLoading]   = useState(false);
    

//     const update = field => e =>
//       setForm({ ...form, [field]: e.target.value });

//     // ── File handling ────────────────────────────────────

//     const validateFile = (file) => {
//       if (!ALLOWED_TYPES.includes(file.type)) {
//         return "Only JPG, PNG, PDF files are allowed";
//       }
//       if (file.size > MAX_FILE_SIZE) {
//         return "File size must be under 10MB";
//       }
//       return null;
//     };

//     const addFiles = (newFiles) => {
//       const fileArray = Array.from(newFiles);
//       const validFiles = [];
//       const errors = [];

//       fileArray.forEach(file => {
//         const err = validateFile(file);
//         if (err) {
//           errors.push(`${file.name}: ${err}`);
//         } else {
//           validFiles.push({
//             file,
//             id:     Date.now() + Math.random(),
//             name:   file.name,
//             size:   file.size,
//             type:   file.type,
//             status: "ready"   // ready | uploading | done | error
//           });
//         }
//       });

//       if (errors.length > 0) {
//         setError(errors.join(", "));
//       }
//       if (validFiles.length > 0) {
//         setFiles(prev => [...prev, ...validFiles]);
//       }
//     };

//     const handleFileInput = async (e) => {
//   if (!e.target.files?.length) return;

//   const selectedFile = e.target.files[0];

//   addFiles([selectedFile]);

//   setScanning(true);
//   setError("");

//   try {
//     // Temporary Expense ID for testing
//     // Later we'll remove this and create the expense automatically
//    const response = await scanReceipt(selectedFile);

//     setScanResult(response);

//     if (response.isDuplicate) {
//       setIsDuplicate(true);
//       setError("⚠ Duplicate receipt detected. Please upload another receipt.");
//       return;
//     }

//     setIsDuplicate(false);

//     // Auto-fill the form
//     setForm(prev => ({
//       ...prev,
//       title: response.predictedTitle || prev.title,
//       description: response.description || prev.description,
//       category: response.predictedCategory || prev.category,
//       amount: response.ocrAmount || prev.amount,
//       expenseDate: response.ocrDate || prev.expenseDate
//     }));

//   } catch (err) {
//     setError(
//       err.response?.data?.message ||
//       "Receipt scan failed."
//     );
//   } finally {
//     setScanning(false);
//   }

//   e.target.value = "";
// };

//     const handleDrop = (e) => {
//       e.preventDefault();
//       setDragOver(false);
//       if (e.dataTransfer.files?.length) {
//         addFiles(e.dataTransfer.files);
//       }
//     };

//     const removeFile = (id) => {
//       setFiles(prev => prev.filter(f => f.id !== id));
//     };

//     const updateFileStatus = (id, status) => {
//       setFiles(prev =>
//         prev.map(f => f.id === id ? { ...f, status } : f)
//       );
//     };

//     // ── Submit ───────────────────────────────────────────

//     const handleSubmit = async () => {
//       if (!form.title || !form.category ||
//           !form.amount || !form.expenseDate) {
//         setError("Please fill all required fields");
//         return;
//       }
//       if (isNaN(form.amount) || Number(form.amount) <= 0) {
//         setError("Please enter a valid amount");
//         return;
//       }

//       setLoading(true);
//       setError("");

//       try {
//         // Step 1 — Create expense
//         const created = await createExpense({
//           title:       form.title,
//           description: form.description,
//           category:    form.category,
//           amount:      parseFloat(form.amount),
//           expenseDate: form.expenseDate
//         });

//         const expenseId = created.id;
//         console.log("Created Expense ID:", expenseId);
    
//         // Step 2 — Upload files if any
//         if (files.length > 0) {
//   for (const fileItem of files) {
//     updateFileStatus(fileItem.id, "uploading");
//     try {
//       const response = await uploadReceipt(expenseId, fileItem.file);

//       console.log("Upload Response:", response);
//       updateFileStatus(fileItem.id, "done");
      
//     } catch {
//       console.error(err);
//       updateFileStatus(fileItem.id, "error");
//     }
//   }
// }

//         setSuccess(
//           files.length > 0
//             ? `Expense created and ${files.length} file(s) uploaded!`
//             : "Expense created successfully as DRAFT!"
//         );
//         setTimeout(() => navigate("/expenses"), 1800);

//       } catch (err) {
//         setError(
//           err.response?.data?.message ||
//           "Failed to create expense. Please try again."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     return (
//       <div className="new-expense-wrapper">

//         <div className="new-expense-header">
//           <h1>➕ New Expense</h1>
//           <p>Fill in the details below. The expense will be saved as a Draft.</p>
//         </div>

//         <div className="expense-form-card">

//           {error   && <div className="form-error">⚠️ {error}</div>}
//           {success && <div className="form-success">✅ {success}</div>}

//           <p className="form-section-title">Expense Details</p>

//           {/* Title */}
//           <div className="form-group">
//             <label>Title <span>*</span></label>
//             <input
//               className="form-input"
//               placeholder="e.g. Flight to Mumbai for client meeting"
//               value={form.title}
//               onChange={update("title")}
//             />
//           </div>

//           {/* Category + Amount */}
//           <div className="form-grid-2">
//             <div className="form-group">
//               <label>Category <span>*</span></label>
//               <select
//                 className="form-select"
//                 value={form.category}
//                 onChange={update("category")}
//               >
//                 <option value="">Select category</option>
//                 {CATEGORIES.map(c => (
//                   <option key={c} value={c}>{c}</option>
//                 ))}
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Amount (₹) <span>*</span></label>
//               <input
//                 className="form-input"
//                 type="number"
//                 placeholder="0.00"
//                 min="1"
//                 value={form.amount}
//                 onChange={update("amount")}
//               />
//             </div>
//           </div>

//           {/* Date */}
//           <div className="form-group">
//             <label>Expense Date <span>*</span></label>
//             <input
//               className="form-input"
//               type="date"
//               value={form.expenseDate}
//               onChange={update("expenseDate")}
//               max={new Date().toISOString().split("T")[0]}
//             />
//           </div>

//           {/* Description */}
//           <div className="form-group">
//             <label>Description</label>
//             <textarea
//               className="form-textarea"
//               placeholder="Provide additional details about this expense..."
//               value={form.description}
//               onChange={update("description")}
//             />
//           </div>

//           {/* ── File Upload ── */}
//           {/* <p className="form-section-title" style={{ marginTop: "24px" }}>
//             Upload Bills / Receipts
//           </p>

//           <div className="upload-section">

//             {/* Drop zone */}
//             {/* <div
//               className={`upload-area${dragOver ? " drag-over" : ""}`}
//               onDragOver={e => { e.preventDefault(); setDragOver(true); }}
//               onDragLeave={() => setDragOver(false)}
//               onDrop={handleDrop}
//             >
//               <input
//                 type="file"
//                 multiple
//                 accept=".jpg,.jpeg,.png,.pdf,.webp"
//                 onChange={handleFileInput}
//               />
//               <div className="upload-icon">📁</div>
//               <p className="upload-title">
//                 Drag & drop files here or{" "}
//                 <span style={{ color: "#2E5FA3" }}>browse</span>
//               </p>
//               <p className="upload-subtitle">
//                 Supports <span>JPG, PNG, PDF</span> up to{" "}
//                 <span>10MB</span> each
//               </p>
//             </div>

//             {/* Note */}
//             {/* <p className="upload-note">
//               💡 Upload your bills, receipts, or invoices as proof
//             </p> */} 

//             {/* File list */}
//             {/* {files.length > 0 && (
//               <div className="file-list">
//                 {files.map(f => (
//                   <div key={f.id} className="file-item">
//                     <span className="file-icon">
//                       {getFileIcon(f.type)}
//                     </span>
//                     <div className="file-info">
//                       <p className="file-name">{f.name}</p>
//                       <p className="file-size">{formatSize(f.size)}</p>
//                     </div>

//                     {/* Status */}
//                     {/* {f.status === "uploading" && (
//                       <span className="file-status-uploading">
//                         ⏳ Uploading...
//                       </span>
//                     )}
//                     {f.status === "done" && (
//                       <span className="file-status-done">
//                         ✅ Uploaded
//                       </span>
//                     )}
//                     {f.status === "error" && (
//                       <span className="file-status-error">
//                         ❌ Failed
//                       </span>
//                     )} */}

//                     {/* Remove button — only show if not uploading */}
//                     {/* {f.status !== "uploading" &&
//                     f.status !== "done" && (
//                       <button
//                         className="file-remove"
//                         onClick={() => removeFile(f.id)}
//                       >
//                         Remove
//                       </button>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div> */}

//           {/* Actions */}
//           <div className="form-actions">
//             <button
//               className="btn-secondary"
//               onClick={() => navigate("/expenses")}
//               disabled={loading}
//             >
//               Cancel
//             </button>
//             <button
//   className="btn-primary"
//   onClick={handleSubmit}
//   disabled={loading || scanning || isDuplicate}
// >
//               {loading
//                 ? files.length > 0
//                   ? "⏳ Saving & Uploading..."
//                   : "⏳ Saving..."
//                 : "💾 Save as Draft"}
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }


import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { createExpense } from "../services/expenseService.js";
import { uploadReceipt, scanReceipt } from "../services/receiptService.js";
import "../styles/NewExpensePage.css";

const CATEGORIES = [
  "TRAVEL",
  "ACCOMMODATION",
  "MEALS",
  "OFFICE_SUPPLIES",
  "TRAINING",
  "MEDICAL",
  "MISCELLANEOUS",
];

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/jpg",
  "application/pdf",
  "image/webp",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const getFileIcon = (type) => {
  if (type === "application/pdf") return "📄";
  if (type.startsWith("image/")) return "🖼️";
  return "📎";
};

const formatSize = (bytes) => {
  if (!bytes) return "";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
};

export default function NewExpensePage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve AI scanned payload passed via router navigation state
  const aiData = location.state?.aiData;

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    amount: "",
    expenseDate: new Date().toISOString().split("T")[0],
  });

  const [files, setFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!aiData) return;

    // Prefill form details from AI scan
    setForm({
      title: aiData.predictedTitle || aiData.ocrVendor || "",
      description: aiData.description || "",
      category: aiData.predictedCategory || "",
      amount: aiData.ocrAmount || "",
      expenseDate: aiData.ocrDate || new Date().toISOString().split("T")[0],
    });
  }, [aiData]);

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value });

  const validateFile = (file) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return "Only JPG, PNG, PDF files are allowed";
    }
    if (file.size > MAX_FILE_SIZE) {
      return "File size must be under 10MB";
    }
    return null;
  };

  const addFiles = (newFiles) => {
    const fileArray = Array.from(newFiles);
    const validFiles = [];
    const errors = [];

    fileArray.forEach((file) => {
      const err = validateFile(file);
      if (err) {
        errors.push(`${file.name}: ${err}`);
      } else {
        validFiles.push({
          file,
          id: Date.now() + Math.random(),
          name: file.name,
          size: file.size,
          type: file.type,
          status: "ready",
          isScanned: false,
        });
      }
    });

    if (errors.length > 0) {
      setError(errors.join(", "));
    }
    if (validFiles.length > 0) {
      setFiles((prev) => [...prev, ...validFiles]);
    }
  };

  const handleFileInput = async (e) => {
    if (!e.target.files?.length) return;

    const selectedFile = e.target.files[0];
    setScanning(true);
    setError("");

    try {
      const response = await scanReceipt(selectedFile);
      setScanResult(response);

      if (response.isDuplicate) {
        setIsDuplicate(true);
        setError("⚠️ Duplicate receipt detected. Please upload another receipt.");
        return;
      }

      setIsDuplicate(false);

      setFiles((prev) => [
        ...prev,
        {
          file: selectedFile,
          id: Date.now() + Math.random(),
          name: selectedFile.name,
          size: selectedFile.size,
          type: selectedFile.type,
          status: "done",
          isScanned: true,
        },
      ]);

      setForm((prev) => ({
        ...prev,
        title: response.predictedTitle || prev.title,
        description: response.description || prev.description,
        category: response.predictedCategory || prev.category,
        amount: response.ocrAmount || prev.amount,
        expenseDate: response.ocrDate || prev.expenseDate,
      }));
    } catch (err) {
      setError(err.response?.data?.message || "Receipt scan failed.");
    } finally {
      setScanning(false);
    }

    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files?.length) {
      addFiles(e.dataTransfer.files);
    }
  };

  const removeFile = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const updateFileStatus = (id, status) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status } : f))
    );
  };

  const handleSubmit = async () => {
    if (!form.title || !form.category || !form.amount || !form.expenseDate) {
      setError("Please fill all required fields");
      return;
    }
    if (isNaN(form.amount) || Number(form.amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const created = await createExpense({
        title: form.title,
        description: form.description,
        category: form.category,
        amount: parseFloat(form.amount),
        expenseDate: form.expenseDate,
        tempFilePath: scanResult?.tempFilePath || aiData?.tempFilePath || null,
      });

      const expenseId = created.id;

      const manualFiles = files.filter((f) => !f.isScanned);
      if (manualFiles.length > 0) {
        for (const fileItem of manualFiles) {
          updateFileStatus(fileItem.id, "uploading");
          try {
            await uploadReceipt(expenseId, fileItem.file);
            updateFileStatus(fileItem.id, "done");
          } catch (err) {
            console.error("File upload error:", err);
            updateFileStatus(fileItem.id, "error");
          }
        }
      }

      setSuccess("Expense created successfully as DRAFT!");
      setTimeout(() => navigate("/expenses"), 1800);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create expense. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="new-expense-wrapper">
      <div className="new-expense-header">
        <h1>➕ New Expense</h1>
        <p>Fill in the details below. The expense will be saved as a Draft.</p>
      </div>

      <div className="expense-form-card">
        {error && <div className="form-error">⚠️ {error}</div>}
        {success && <div className="form-success">✅ {success}</div>}

        <p className="form-section-title">Expense Details</p>

        <div className="form-group">
          <label>
            Title <span>*</span>
          </label>
          <input
            className="form-input"
            placeholder="e.g. Flight to Mumbai for client meeting"
            value={form.title}
            onChange={update("title")}
          />
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label>
              Category <span>*</span>
            </label>
            <select
              className="form-select"
              value={form.category}
              onChange={update("category")}
            >
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>
              Amount (₹) <span>*</span>
            </label>
            <input
              className="form-input"
              type="number"
              placeholder="0.00"
              min="1"
              value={form.amount}
              onChange={update("amount")}
            />
          </div>
        </div>

        <div className="form-group">
          <label>
            Expense Date <span>*</span>
          </label>
          <input
            className="form-input"
            type="date"
            value={form.expenseDate}
            onChange={update("expenseDate")}
            max={new Date().toISOString().split("T")[0]}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-textarea"
            placeholder="Provide additional details about this expense..."
            value={form.description}
            onChange={update("description")}
          />
        </div>

        <p className="form-section-title" style={{ marginTop: "24px" }}>
          Upload Bills / Receipts
        </p>

        <div className="upload-section">
          {aiData ? (
            /* DISPLAYED WHEN AI SCANNER HAS PROCESSED A RECEIPT */
            <div
              style={{
                padding: "18px 20px",
                backgroundColor: "#f0fdf4",
                border: "1.5px solid #bbf7d0",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                cursor: "default",
                userSelect: "none",
              }}
            >
              <span style={{ fontSize: "24px" }}>✅</span>
              <div>
                <strong
                  style={{
                    color: "#166534",
                    fontSize: "15px",
                    display: "block",
                  }}
                >
                  Receipt Attached Automatically from AI Scan
                </strong>
                {/* <span style={{ color: "#15803d", fontSize: "13px" }}>
                  File Reference: {aiData.tempFilePath || "Uploaded & Verified"}
                </span> */}
              </div>
            </div>
          ) : (
            /* DISPLAYED FOR MANUAL EXPENSE CREATION */
            <>
              <div
                className={`upload-area${dragOver ? " drag-over" : ""}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,.webp"
                  onChange={handleFileInput}
                />
              </div>

              {files.length > 0 && (
                <div className="file-list">
                  {files.map((f) => (
                    <div key={f.id} className="file-item">
                      <span className="file-icon">{getFileIcon(f.type)}</span>
                      <div className="file-info">
                        <p className="file-name">{f.name}</p>
                        <p className="file-size">{formatSize(f.size)}</p>
                      </div>

                      {f.status === "uploading" && (
                        <span className="file-status-uploading">
                          ⏳ Uploading...
                        </span>
                      )}
                      {f.status === "done" && (
                        <span className="file-status-done">✅ Uploaded</span>
                      )}
                      {f.status === "error" && (
                        <span className="file-status-error">❌ Failed</span>
                      )}

                      {f.status !== "uploading" && (
                        <button
                          type="button"
                          className="file-remove"
                          onClick={() => removeFile(f.id)}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/expenses")}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={handleSubmit}
            disabled={loading || scanning || isDuplicate}
          >
            {loading ? "⏳ Saving..." : "💾 Save as Draft"}
          </button>
        </div>
      </div>
    </div>
  );
}
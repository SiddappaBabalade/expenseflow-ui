// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { uploadReceipt } from "../services/receiptService.js";
// import "../styles/ReceiptScannerPage.css";

// export default function ReceiptScannerPage() {
// const navigate = useNavigate();
//   const [expenseId, setExpenseId] = useState("");
  
//   const [file, setFile] = useState(null);
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");



//   const handleUpload = async (e) => {

//     e.preventDefault();

//     if (!expenseId || !file) {
//       setError("Please enter Expense ID and select a receipt image.");
//       return;
//     }


//     setLoading(true);
//     setError("");
//     setResult(null);


//     try {

//       const data = await uploadReceipt(expenseId, file);

// // Show result
// setResult(data);

// // Stop immediately if duplicate
// if (data.isDuplicate) {
//     setError(data.message);
//     return;
// }


//     } catch (err) {

//       setError(
//         err.response?.data?.message ||
//         "Upload failed. Please try again."
//       );


//     } finally {

//       setLoading(false);

//     }

//   };



//   return (

//     <div className="receipt-scanner-page">


//       <div className="scanner-card">


//         {/* Header */}

//         <div className="scanner-header">

//           {/* <div className="scanner-icon">
//             🧾
//           </div> */}


//           <div>

//             <h1>
//               AI Receipt Scanner
//             </h1>


//             <p className="receipt-scanner-subtitle">
//               Upload a receipt image and let AI extract expense details automatically.
//             </p>

//           </div>


//         </div>




//         {/* Upload Form */}

//         <form 
//           className="receipt-scanner-form"
//           onSubmit={handleUpload}
//         >


//           <label>

//             Expense ID

//             <input

//               type="number"

//               placeholder="Enter Expense ID"

//               value={expenseId}

//               onChange={(e)=>setExpenseId(e.target.value)}

//             />

//           </label>




//           <label>

//             Receipt Image

//             <input

//               type="file"

//               accept="image/*"

//               onChange={(e)=>setFile(e.target.files[0])}

//             />

//           </label>





//           {file && (

//             <div className="selected-file">

//               📄 {file.name}

//             </div>

//           )}






//           <button 
//             type="submit"
//             disabled={loading}
//           >

//             {loading 
//               ? "Scanning Receipt..." 
//               : "Upload & Scan"
//             }


//           </button>



//         </form>





//         {/* Error */}

//         {error && (

//           <div className="receipt-scanner-error">

//             {error}

//           </div>

//         )}






//         {/* Result */}

//         {result?.isDuplicate && (
//   <div className="receipt-scanner-error">
//     ⚠️ This receipt has already been uploaded.
//     <br />
//     Please upload a different receipt.
//   </div>
// )}
// {result && !result.isDuplicate && (
//   <div className="receipt-scanner-result">

//     <h2>Scan Result</h2>

//     {/* Vendor */}
//     {/* Amount */}
//     {/* Date */}
//     {/* Confidence */}

//   </div>
// )}


//             <div className="result-row">

//               <span className="label">
//                 🏪 Vendor
//               </span>

//               <span>
//                 {result.ocrVendor || "Not detected"}
//               </span>

//             </div>





//             <div className="result-row">

//               <span className="label">
//                 💰 Amount
//               </span>

//               <span>
//                 {
//                   result.ocrAmount
//                   ? `₹${result.ocrAmount}`
//                   : "Not detected"
//                 }
//               </span>

//             </div>






//             <div className="result-row">

//               <span className="label">
//                 📅 Date
//               </span>

//               <span>
//                 {result.ocrDate || "Not detected"}
//               </span>

//             </div>






//             <div className="result-row">

//               <span className="label">
//                 🎯 Confidence
//               </span>

//               <span>
//                 {result.ocrConfidence || "LOW"}
//               </span>

//             </div>






//             {
//               result.isDuplicate

//               ?

//               (

//                 <div className="receipt-scanner-duplicate">

//                   ⚠ Duplicate Receipt Detected

//                 </div>

//               )

//               :

//               (

//                 <div className="receipt-scanner-success">

//                   ✅ No Duplicate Receipt Found

//                 </div>

//               )

//             }
//             {!result?.isDuplicate && (
//     <button
//         className="btn-primary"
//         onClick={() =>
//             navigate("/expenses/new", {
//                 state: { aiData: result }
//             })
//         }
//     >
//         🚀 Create Expense with AI
//     </button>
// )}



//           </div>

//         )}




//       </div>


//     </div>

//   );

// }



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  scanReceipt
} from "../services/receiptService.js";
import "../styles/ReceiptScannerPage.css";

export default function ReceiptScannerPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
  setError("Please select a receipt image.");
  return;
}
    setLoading(true);
    setError("");
    setResult(null);

    try {
     const data = await scanReceipt(file);
      setResult(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Upload failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="receipt-scanner-page">
      <div className="scanner-card">

        {/* Header */}
        <div className="scanner-header">
          <div>
            <h1>AI Receipt Scanner</h1>
            <p className="receipt-scanner-subtitle">
              Upload a receipt image and let AI extract expense details automatically.
            </p>
          </div>
        </div>

        {/* Upload Form */}
        <form className="receipt-scanner-form" onSubmit={handleUpload}>
          {/* <label>
            Expense ID
            <input
              type="number"
              placeholder="Enter Expense ID"
              value={expenseId}
              onChange={(e) => setExpenseId(e.target.value)}
            />
          </label> */}

          <div className="upload-area">

    <label htmlFor="receiptUpload" className="upload-box">

        <div className="upload-icon">
            ☁️
        </div>

        <h3>Upload Receipt</h3>

        <p>
            Drag & Drop your receipt here
            <br />
            or click to browse
        </p>

        <span className="browse-btn">
            Choose Receipt
        </span>

        <small>
            PNG • JPG • JPEG
        </small>

    </label>

    <input
        id="receiptUpload"
        type="file"
        accept="image/*"
        hidden
        onChange={(e)=>setFile(e.target.files[0])}
    />

</div>

{file && (

<div className="selected-file-modern">

    <div>
        📄
    </div>

    <div>

        <strong>{file.name}</strong>

        <span>
            Ready for AI Scan
        </span>

    </div>

</div>

)}

          <button type="submit" disabled={loading}>
            {loading ? "Scanning Receipt..." : "Upload & Scan"}
          </button>
        </form>

        {/* Local Form Error */}
        {error && (
          <div className="receipt-scanner-error">
            {error}
          </div>
        )}

        {/* Duplicate State Warning */}
        {result?.isDuplicate && (
          <div className="receipt-scanner-error">
            ⚠️ This receipt has already been uploaded.
            <br />
            Please upload a different receipt.
          </div>
        )}

        {/* Scan Result Details (Only displayed when result exists and is NOT a duplicate) */}
      {result && !result.isDuplicate && (
  <div className="receipt-result-card">

    <div className="success-header">
      <div className="success-icon">
        🤖
      </div>

      <h2>Receipt Successfully Scanned</h2>

      <p>
        AI has extracted your receipt details successfully.
        Review them below and continue to create your expense.
      </p>
    </div>

    <div className="receipt-grid">

      <div className="info-card">
        <span className="info-label">🏪 Vendor</span>
        <h3>{result.ocrVendor || "Not Detected"}</h3>
      </div>

      <div className="info-card">
        <span className="info-label">💰 Amount</span>
        <h3>
          {result.ocrAmount
            ? `₹${result.ocrAmount}`
            : "Not Detected"}
        </h3>
      </div>

      <div className="info-card">
        <span className="info-label">📅 Receipt Date</span>
        <h3>{result.ocrDate || "Not Detected"}</h3>
      </div>

      <div className="info-card">
        <span className="info-label">🎯 OCR Confidence</span>

        <span
          className={`confidence-badge ${
            result.ocrConfidence?.toLowerCase() || "low"
          }`}
        >
          {result.ocrConfidence || "LOW"}
        </span>

      </div>

    </div>
<div className="expense-action-card">
      <div className="expense-footer">
        <h3>✨ Everything looks good!</h3>

        <p>
          Click below to automatically generate your
        expense form using the extracted receipt data.
        </p>
      </div>

      <button
        className="create-expense-btn"
        onClick={() =>
          navigate("/expenses/new", {
            state: {
              aiData: result,
              scannedFile: file,
            },
          })
        }
      >
        <span>🚀</span>
        Create Expense
      </button>

    </div>
    </div>

  
)}

      </div>
    </div>
  );
}
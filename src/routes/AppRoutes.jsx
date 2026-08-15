// import { Routes, Route, Navigate } from "react-router-dom";
// import ProtectedRoute   from "../components/common/ProtectedRoute.jsx";
// import LoginPage        from "../pages/LoginPage.jsx";
// import RegisterPage     from "../pages/RegisterPage.jsx";
// import DashboardPage    from "../pages/DashboardPage.jsx";
// import ExpenseListPage  from "../pages/ExpenseListPage.jsx";
// import NewExpensePage   from "../pages/NewExpensePage.jsx";
// import ProfilePage      from "../pages/ProfilePage.jsx";
// import ApprovalPage     from "../pages/ApprovalPage.jsx";
// import ReceiptScannerPage from "../pages/ReceiptScannerPage.jsx";
// import NotificationPage from "./pages/NotificationPage";

// export default function AppRoutes() {
//   return (
//     <Routes>
//       {/* Public */}
//       <Route path="/login"    element={<LoginPage />} />
//       <Route path="/register" element={<RegisterPage />} />

//       {/* Employee routes */}
//       <Route path="/dashboard" element={
//         <ProtectedRoute><DashboardPage /></ProtectedRoute>
//       } />
//       <Route path="/expenses" element={
//         <ProtectedRoute><ExpenseListPage /></ProtectedRoute>
//       } />
//       <Route path="/expenses/new" element={
//         <ProtectedRoute><NewExpensePage /></ProtectedRoute>
//       } />
//        <Route path="/profile" element={
//         <ProtectedRoute><ProfilePage /></ProtectedRoute>
//       } />
//       <Route path="/receipts/scan" element={
//         <ProtectedRoute><ReceiptScannerPage /></ProtectedRoute>
//       } />
//       <Route path="/profile" element={
//         <ProtectedRoute><ProfilePage /></ProtectedRoute>
//       } />

//       {/* Manager / Finance / Admin routes */}
//       <Route path="/approvals" element={
//         <ProtectedRoute roles={["MANAGER","FINANCE","ADMIN"]}>
//           <ApprovalPage />
//         </ProtectedRoute>
//       } />

//       {/* Redirects */}
//       <Route path="/"  element={<Navigate to="/dashboard" replace />} />
//       <Route path="*"  element={<Navigate to="/dashboard" replace />} />
//     </Routes>
    
//   );
// }



// import { Routes, Route, Navigate } from "react-router-dom";

// import ProtectedRoute from "../components/common/ProtectedRoute.jsx";


// import LoginPage from "../pages/LoginPage.jsx";
// import RegisterPage from "../pages/RegisterPage.jsx";
// import DashboardPage from "../pages/DashboardPage.jsx";
// import ExpenseListPage from "../pages/ExpenseListPage.jsx";
// import NewExpensePage from "../pages/NewExpensePage.jsx";
// import ProfilePage from "../pages/ProfilePage.jsx";
// import ApprovalPage from "../pages/ApprovalPage.jsx";
// import ReceiptScannerPage from "../pages/ReceiptScannerPage.jsx";
// import NotificationPage from "../pages/NotificationPage.jsx";
// import ReportsPage from "../pages/ReportsPage.jsx";
// import AdminPage from "../pages/AdminPage";
// import AdminOverviewPage from "../pages/AdminOverviewpage.jsx";
// import PolicyPage from "../pages/PolicyPage";
// import AdminPolicyPage from "../pages/AdminPolicyPage"; 
// import AIAssistant from "../components/common/AIAssistant";


// export default function AppRoutes() {
//   return (
//     <Routes>

//       {/* ================= PUBLIC ROUTES ================= */}

//       <Route path="/login" element={<LoginPage />} />

//       <Route path="/register" element={<RegisterPage />} />
//       <Route path="/policy" element={<PolicyPage />} />
      

//       {/* <Route path="/admin" element={<AdminPage />} /> */}
//       <Route
//   path="/admin"
//   element={
//     <ProtectedRoute roles={["ADMIN"]}>
//       <AdminOverviewPage />
//     </ProtectedRoute>
//   }
// />
// <Route
//   path="/admin/employees"
//   element={
//     <ProtectedRoute roles={["ADMIN"]}>
//       <AdminPage />
//     </ProtectedRoute>
//   }
// />
// <Route
//     path="/admin/policy"
//     element={
//         <ProtectedRoute roles={["ADMIN"]}>
//             <AdminPolicyPage />
//         </ProtectedRoute>
//     }
// />



//       {/* ================= EMPLOYEE ROUTES ================= */}

//       <Route
//         path="/dashboard"
//         element={
//           <ProtectedRoute>
//             <DashboardPage />
//           </ProtectedRoute>
//         }
//       />

//       <Route
//         path="/expenses"
//         element={
//           <ProtectedRoute>
//             <ExpenseListPage />
//           </ProtectedRoute>
//         }
//       />

//       <Route
//         path="/expenses/new"
//         element={
//           <ProtectedRoute>
//             <NewExpensePage />
//           </ProtectedRoute>
//         }
//       />

//       <Route
//         path="/receipts/scan"
//         element={
//           <ProtectedRoute>
//             <ReceiptScannerPage />
//           </ProtectedRoute>
//         }
//       />

//       <Route
//         path="/profile"
//         element={
//           <ProtectedRoute>
//             <ProfilePage />
//           </ProtectedRoute>
//         }
//       />

//       <Route
//         path="/notifications"
//         element={
//           <ProtectedRoute>
//             <NotificationPage />
//           </ProtectedRoute>
//         }
//       />



//       {/* ================= MANAGER / FINANCE / ADMIN ================= */}

//       <Route
//         path="/approvals"
//         element={
//           <ProtectedRoute roles={["MANAGER", "FINANCE", "ADMIN"]}>
//             <ApprovalPage />
//           </ProtectedRoute>
//         }
//       />
// // Add this route
// <Route path="/reports" element={
//   <ProtectedRoute roles={["MANAGER","FINANCE","ADMIN"]}>
//     <ReportsPage />
//   </ProtectedRoute>
// } />


//       {/* ================= REDIRECT ================= */}

//       <Route
//         path="/"
//         element={<Navigate to="/dashboard" replace />}
//       />

//       <Route
//         path="*"
//         element={<Navigate to="/dashboard" replace />}
//       />

//     </Routes>

    
//   );
// }


import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "../components/common/ProtectedRoute.jsx";

import LoginPage from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import DashboardPage from "../pages/DashboardPage.jsx";
import ExpenseListPage from "../pages/ExpenseListPage.jsx";
import NewExpensePage from "../pages/NewExpensePage.jsx";
import ProfilePage from "../pages/ProfilePage.jsx";
import ApprovalPage from "../pages/ApprovalPage.jsx";
import ReceiptScannerPage from "../pages/ReceiptScannerPage.jsx";
import NotificationPage from "../pages/NotificationPage.jsx";
import ReportsPage from "../pages/ReportsPage.jsx";
import AdminPage from "../pages/AdminPage";
import AdminOverviewPage from "../pages/AdminOverviewpage.jsx";
import PolicyPage from "../pages/PolicyPage";
import AdminPolicyPage from "../pages/AdminPolicyPage";

import AIAssistant from "../components/common/AIAssistant";

export default function AppRoutes() {
  return (
    <>
      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/policy" element={<PolicyPage />} />

        {/* ================= ADMIN ROUTES ================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AdminOverviewPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/employees"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AdminPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/policy"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AdminPolicyPage />
            </ProtectedRoute>
          }
        />

        {/* ================= EMPLOYEE ROUTES ================= */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/expenses"
          element={
            <ProtectedRoute>
              <ExpenseListPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/expenses/new"
          element={
            <ProtectedRoute>
              <NewExpensePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/receipts/scan"
          element={
            <ProtectedRoute>
              <ReceiptScannerPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <NotificationPage />
            </ProtectedRoute>
          }
        />

        {/* ================= MANAGER / FINANCE / ADMIN ================= */}

        <Route
          path="/approvals"
          element={
            <ProtectedRoute roles={["MANAGER", "FINANCE", "ADMIN"]}>
              <ApprovalPage />
            </ProtectedRoute>
          }
        />

        {/* Reports Route */}

        <Route
          path="/reports"
          element={
            <ProtectedRoute roles={["MANAGER", "FINANCE", "ADMIN"]}>
              <ReportsPage />
            </ProtectedRoute>
          }
        />

        {/* ================= REDIRECT ================= */}

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      {/* Floating AI Assistant on every page */}

      <AIAssistant />
    </>
  );
}
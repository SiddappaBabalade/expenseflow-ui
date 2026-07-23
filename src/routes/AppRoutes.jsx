import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute   from "../components/common/ProtectedRoute.jsx";
import LoginPage        from "../pages/LoginPage.jsx";
import RegisterPage     from "../pages/RegisterPage.jsx";
import DashboardPage    from "../pages/DashboardPage.jsx";
import ExpenseListPage  from "../pages/ExpenseListPage.jsx";
import NewExpensePage   from "../pages/NewExpensePage.jsx";
import ProfilePage      from "../pages/ProfilePage.jsx";
import ApprovalPage     from "../pages/ApprovalPage.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login"    element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Employee routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute><DashboardPage /></ProtectedRoute>
      } />
      <Route path="/expenses" element={
        <ProtectedRoute><ExpenseListPage /></ProtectedRoute>
      } />
      <Route path="/expenses/new" element={
        <ProtectedRoute><NewExpensePage /></ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute><ProfilePage /></ProtectedRoute>
      } />

      {/* Manager / Finance / Admin routes */}
      <Route path="/approvals" element={
        <ProtectedRoute roles={["MANAGER","FINANCE","ADMIN"]}>
          <ApprovalPage />
        </ProtectedRoute>
      } />

      {/* Redirects */}
      <Route path="/"  element={<Navigate to="/dashboard" replace />} />
      <Route path="*"  element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
// App.jsx
// This is the main component for routing.
// It decides which page should open for each URL and protects employee/admin routes.

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavigationBar from './components/NavigationBar';
import {
  Landing,
  EmployeeLoginPage,
  AdminLoginPage,
  RegisterPage,
  EmployeeDashboardPage,
  ApplyLeavePage,
  LeaveHistoryPage,
  AdminDashboardPage,
  ManageRequestsPage
} from './router/appRoutes';

import { AuthContext } from './context/AuthContext';
import { useContext } from 'react';

function ProtectedRoute({ children, role }) {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
}

function App() {
  const { user } = useContext(AuthContext);

  return (
    <>
      {user && <NavigationBar />}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={user ? (user.role === 'admin' ? <Navigate to="/admin" /> : <Navigate to="/employee" />) : <Landing />} />
          
          <Route path="/employee-login" element={user ? <Navigate to="/employee" /> : <EmployeeLoginPage />} />
          <Route path="/admin-login" element={user ? <Navigate to="/admin" /> : <AdminLoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Employee Routes */}
          <Route path="/employee" element={<ProtectedRoute role="employee"><EmployeeDashboardPage /></ProtectedRoute>} />
          <Route path="/employee/apply" element={<ProtectedRoute role="employee"><ApplyLeavePage /></ProtectedRoute>} />
          <Route path="/employee/history" element={<ProtectedRoute role="employee"><LeaveHistoryPage /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboardPage /></ProtectedRoute>} />
          <Route path="/admin/requests" element={<ProtectedRoute role="admin"><ManageRequestsPage /></ProtectedRoute>} />
        </Routes>
      </div>
    </>
  );
}

export default App;

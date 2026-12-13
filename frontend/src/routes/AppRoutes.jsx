import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "../pages/customer/Home";

import Login from "../pages/auth/Login";

import AdminLogin from "../pages/auth/AdminLogin";

import Register from "../pages/auth/Register";

import CustomerDashboard from "../pages/customer/Dashboard";

import AdminDashboard from "../pages/admin/Dashboard";

import ProtectedRoute from "../components/auth/ProtectedRoute";

import AdminRoute from "../components/auth/AdminRoute";

import Loader from "../components/common/Loader";

import useAuth from "../hooks/useAuth";


function GuestRoute({ children }) {

  const { user, loading } = useAuth();

  if (loading) {

    return <Loader />;

  }

  if (user) {

    return (

      <Navigate
        to={
          user.role === "admin"
            ? "/admin/dashboard"
            : "/dashboard"
        }
        replace
      />

    );

  }

  return children;

}


export default function AppRoutes() {

  return (

    <Routes>

      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={
          <GuestRoute>
            <Login />
          </GuestRoute>
        }
      />

      <Route
        path="/admin/login"
        element={
          <GuestRoute>
            <AdminLogin />
          </GuestRoute>
        }
      />

      <Route
        path="/register"
        element={
          <GuestRoute>
            <Register />
          </GuestRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>

  );

}
import { Navigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";

import Loader from "../common/Loader";

export default function AdminRoute({ children }) {

  const { user, loading } = useAuth();

  if (loading) {

    return <Loader />;

  }

  if (!user) {

    return <Navigate to="/admin/login" replace />;

  }

  if (user.role !== "admin") {

    return <Navigate to="/dashboard" replace />;

  }

  return children;

}
import { Link, useNavigate } from "react-router-dom";

import {
  UtensilsCrossed,
  LogOut,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import toast from "react-hot-toast";

import useAuth from "../../hooks/useAuth";

export default function Navbar() {

  const { user, logout, loading } = useAuth();

  const navigate = useNavigate();

  const handleLogout = async () => {

    const wasAdmin = user?.role === "admin";

    await logout();

    toast.success("Logged out successfully");

    navigate(
      wasAdmin ? "/admin/login" : "/login",
      { replace: true }
    );

  };

  return (

    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-slate-100 shadow-sm">

      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

        <Link to="/" className="flex items-center gap-3">

          <div className="bg-orange-500 text-white p-2.5 rounded-xl">

            <UtensilsCrossed size={25} />

          </div>

          <span className="text-2xl font-extrabold text-slate-900">

            Food<span className="text-orange-500">ie</span>

          </span>

        </Link>

        <div className="flex flex-wrap items-center gap-6">

          <Link
            to="/"
            className="font-medium text-slate-600 hover:text-orange-500 transition"
          >
            Home
          </Link>

          {!loading && !user && (

            <>

              <Link
                to="/login"
                className="font-medium text-slate-600 hover:text-orange-500 transition"
              >
                Customer Login
              </Link>

              <Link
                to="/admin/login"
                className="flex items-center gap-2 text-slate-600 hover:text-orange-500 transition"
              >

                <ShieldCheck size={18} />

                Admin Login

              </Link>

              <Link
                to="/register"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-orange-100 transition"
              >
                Register
              </Link>

            </>

          )}

          {!loading && user && (

            <>

              <Link
                to={
                  user.role === "admin"
                    ? "/admin/dashboard"
                    : "/dashboard"
                }
                className="font-medium text-slate-600 hover:text-orange-500"
              >
                Dashboard
              </Link>

              <div className="flex items-center gap-3">

                <div className="bg-orange-100 text-orange-600 p-2 rounded-full">

                  <UserRound size={20} />

                </div>

                <span className="font-semibold text-slate-700">
                  {user.name}
                </span>

              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2.5 rounded-xl hover:bg-red-100 transition"
              >

                <LogOut size={18} />

                Logout

              </button>

            </>

          )}

        </div>

      </div>

    </nav>

  );

}
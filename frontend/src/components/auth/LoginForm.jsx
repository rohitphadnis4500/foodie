import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  UserRound,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import useAuth from "../../hooks/useAuth";

export default function LoginForm({ role = "customer" }) {

  const admin = role === "admin";

  const navigate = useNavigate();

  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {

    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));

  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (!form.email.trim() || !form.password) {

      toast.error("Please fill in all fields");

      return;

    }

    setLoading(true);

    try {

      const user = await login({
        email: form.email.trim(),
        password: form.password,
        role,
      });

      toast.success(`Welcome back, ${user.name}!`);

      navigate(
        admin ? "/admin/dashboard" : "/dashboard",
        { replace: true }
      );

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to login. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };

  return (
    <div>

      <div
        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6
        ${
          admin
            ? "bg-slate-900 text-white"
            : "bg-orange-100 text-orange-600"
        }`}
      >

        {admin ? (
          <ShieldCheck size={32} />
        ) : (
          <UserRound size={32} />
        )}

      </div>

      <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">

        {admin ? "Admin Portal" : "Customer Portal"}

      </span>

      <h1 className="text-4xl font-extrabold text-slate-900 mt-3">

        {admin ? "Admin Login" : "Welcome Back"}

      </h1>

      <p className="text-slate-500 mt-3 mb-8">

        {admin
          ? "Sign in to manage your Foodie restaurant."
          : "Sign in to discover your favourite meals."}

      </p>

      <form onSubmit={handleSubmit} className="space-y-6">

        <div>

          <label
            htmlFor="login-email"
            className="block text-sm font-semibold text-slate-700 mb-2"
          >
            Email Address
          </label>

          <div className="relative">

            <Mail
              size={20}
              className="absolute left-4 top-4 text-slate-400"
            />

            <input
              id="login-email"
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full bg-white border border-slate-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition"
            />

          </div>

        </div>

        <div>

          <label
            htmlFor="login-password"
            className="block text-sm font-semibold text-slate-700 mb-2"
          >
            Password
          </label>

          <div className="relative">

            <Lock
              size={20}
              className="absolute left-4 top-4 text-slate-400"
            />

            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full bg-white border border-slate-200 rounded-xl py-4 pl-12 pr-12 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition"
            />

            <button
              type="button"
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
            >

              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}

            </button>

          </div>

        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full flex items-center justify-center gap-3
          text-white py-4 rounded-xl font-semibold
          shadow-lg transition-all duration-300
          hover:-translate-y-0.5 disabled:opacity-50
          ${
            admin
              ? "bg-slate-900 hover:bg-slate-800"
              : "bg-orange-500 hover:bg-orange-600 shadow-orange-200"
          }`}
        >

          {loading ? (

            <>
              <LoaderCircle className="animate-spin" size={20} />
              Signing in...
            </>

          ) : (

            <>
              {admin ? "Sign in as Admin" : "Sign In"}
              <ArrowRight size={20} />
            </>

          )}

        </button>

      </form>

      {!admin && (

        <p className="text-center text-slate-500 mt-8">

          New to Foodie?{" "}

          <Link
            to="/register"
            className="text-orange-600 font-semibold hover:underline"
          >
            Create Account
          </Link>

        </p>

      )}

      <div className="border-t border-slate-200 mt-8 pt-6 text-center">

        <Link
          to={admin ? "/login" : "/admin/login"}
          className="text-sm font-medium text-slate-500 hover:text-orange-500 transition"
        >

          {admin
            ? "Switch to Customer Login"
            : "Restaurant Administrator? Admin Login"}

        </Link>

      </div>

    </div>
  );
}
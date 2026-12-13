import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  UserRound,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  UserPlus,
} from "lucide-react";

import toast from "react-hot-toast";

import AuthLayout from "../../components/auth/AuthLayout";

import api from "../../services/api";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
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

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (form.password.length < 8) {
      toast.error("Password must contain at least 8 characters");
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(form.phone.trim())) {
      toast.error("Enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);

    try {

      await api.post("/auth/register", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      });

      toast.success("Account created successfully!");

      navigate("/login", { replace: true });

    } catch (error) {

      const data = error.response?.data;

      const validationError = data?.errors
        ? Object.values(data.errors)[0]
        : null;

      toast.error(
        validationError ||
        data?.message ||
        "Registration failed. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };

  const fields = [
    {
      name: "name",
      label: "Full Name",
      placeholder: "Enter your full name",
      icon: UserRound,
      type: "text",
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "Enter your email",
      icon: Mail,
      type: "email",
      autoComplete: "email",
    },
    {
      name: "phone",
      label: "Mobile Number",
      placeholder: "Enter your mobile number",
      icon: Phone,
      type: "tel",
      autoComplete: "tel",
    },
    {
      name: "password",
      label: "Password",
      placeholder: "Minimum 8 characters",
      icon: Lock,
      type: showPassword ? "text" : "password",
      autoComplete: "new-password",
    },
    {
      name: "confirmPassword",
      label: "Confirm Password",
      placeholder: "Re-enter your password",
      icon: Lock,
      type: showPassword ? "text" : "password",
      autoComplete: "new-password",
    },
  ];

  return (

    <AuthLayout>

      <div className="animate-fade-up">

        <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-5">

          <UserPlus size={32} />

        </div>

        <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">
          Join Foodie
        </p>

        <h1 className="text-4xl font-extrabold mt-2">
          Create your account
        </h1>

        <p className="text-slate-500 mt-3 mb-7">
          Your favourite food is just a few clicks away.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {fields.map((field) => {

            const Icon = field.icon;

            return (

              <div key={field.name}>

                <label
                  htmlFor={field.name}
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  {field.label}
                </label>

                <div className="relative">

                  <Icon
                    size={19}
                    className="absolute left-4 top-4 text-slate-400"
                  />

                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    value={form[field.name]}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-slate-200 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition"
                  />

                  {field.name === "password" && (

                    <button
                      type="button"
                      aria-label={
                        showPassword ? "Hide passwords" : "Show passwords"
                      }
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-4 text-slate-400"
                    >

                      {showPassword
                        ? <EyeOff size={20} />
                        : <Eye size={20} />}

                    </button>

                  )}

                </div>

              </div>

            );

          })}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl py-4 flex items-center justify-center gap-3 shadow-lg shadow-orange-200 transition disabled:opacity-50 mt-6"
          >

            {loading ? (

              <>
                <LoaderCircle size={20} className="animate-spin" />
                Creating account...
              </>

            ) : (

              <>
                Create Account
                <ArrowRight size={20} />
              </>

            )}

          </button>

        </form>

        <p className="text-center text-slate-500 mt-6">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-orange-600 font-bold hover:underline"
          >
            Sign In
          </Link>

        </p>

      </div>

    </AuthLayout>

  );

}
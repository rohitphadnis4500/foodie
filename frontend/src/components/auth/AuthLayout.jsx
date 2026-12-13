import { Link } from "react-router-dom";

import {
  UtensilsCrossed,
  ShieldCheck,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

export default function AuthLayout({
  children,
  admin = false,
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left branding panel */}

      <div
        className={`hidden lg:flex relative overflow-hidden
        flex-col justify-between p-14 text-white
        ${
          admin
            ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800"
            : "bg-gradient-to-br from-orange-400 via-orange-500 to-red-600"
        }`}
      >

        <div className="absolute w-96 h-96 rounded-full bg-white/10 -top-32 -right-32" />

        <div className="absolute w-80 h-80 rounded-full bg-white/10 -bottom-32 -left-32" />

        <Link
          to="/"
          className="relative flex items-center gap-3 text-3xl font-bold"
        >
          <UtensilsCrossed size={36} />

          Foodie
        </Link>

        <div className="relative">

          <div className="w-24 h-24 rounded-3xl bg-white/15 backdrop-blur-md flex items-center justify-center mb-10">

            {admin ? (
              <ShieldCheck size={50} />
            ) : (
              <UtensilsCrossed size={50} />
            )}

          </div>

          <span className="inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-full text-sm mb-6">

            <Sparkles size={16} />

            {admin
              ? "Restaurant Management Portal"
              : "Your Favourite Food Destination"}

          </span>

          <h1 className="text-5xl xl:text-6xl font-extrabold leading-tight">

            {admin
              ? "Manage smarter. Deliver better."
              : "Good food. Great moments."}

          </h1>

          <p className="text-white/80 text-lg leading-relaxed mt-6 max-w-lg">

            {admin
              ? "Manage your restaurant, monitor orders and grow your business from one powerful dashboard."
              : "Discover delicious meals, order effortlessly and enjoy your favourites delivered to your doorstep."}

          </p>

        </div>

        <p className="relative text-white/60 text-sm">
          © {new Date().getFullYear()} Foodie.
          All rights reserved.
        </p>

      </div>

      {/* Right authentication panel */}

      <div className="bg-slate-50 flex flex-col justify-center items-center px-6 py-12">

        <div className="w-full max-w-md">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-orange-500 transition mb-8"
          >

            <ArrowLeft size={18} />

            Back to Home

          </Link>

          {children}

        </div>

      </div>

    </div>
  );
}
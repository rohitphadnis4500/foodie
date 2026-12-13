import { Link } from "react-router-dom";

import {
  ArrowRight,
  UtensilsCrossed,
  Truck,
  Clock3,
  ShieldCheck,
  ChefHat,
  Flame,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

const features = [
  {
    icon: ChefHat,
    title: "Freshly Prepared",
    description: "Delicious meals prepared with care and fresh ingredients.",
  },
  {
    icon: Truck,
    title: "Doorstep Delivery",
    description: "Enjoy your favourite meals from the comfort of your home.",
  },
  {
    icon: Clock3,
    title: "Easy Ordering",
    description: "Discover, select and order your food in just a few clicks.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Experience",
    description: "Protected accounts and a simple ordering experience.",
  },
];

export default function Home() {

  const { user } = useAuth();

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : "/dashboard";

  return (
    <div className="bg-[#fffaf5] overflow-hidden">

      {/* Hero Section */}

      <section className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-14 items-center">

        <div className="animate-fade-up">

          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-2 text-sm font-bold">

            <Flame size={17} />

            YOUR NEXT DELICIOUS MEAL

          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.08] mt-7 tracking-tight">

            Great food.

            <span className="block text-orange-500">
              Great mood.
            </span>

            Delivered.

          </h1>

          <p className="text-slate-500 text-lg leading-relaxed mt-6 max-w-lg">

            From comforting classics to irresistible favourites,
            discover delicious food and enjoy every bite
            without leaving your home.

          </p>

          <div className="flex flex-wrap gap-4 mt-9">

            <Link
              to={user ? dashboardPath : "/register"}
              className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-orange-200 transition hover:-translate-y-1"
            >

              {user ? "Go to Dashboard" : "Get Started"}

              <ArrowRight size={21} />

            </Link>

            {!user && (
              <Link
                to="/login"
                className="px-8 py-4 rounded-2xl border border-orange-200 bg-white font-bold hover:bg-orange-50 transition"
              >
                Customer Login
              </Link>
            )}

          </div>

          <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-500">

            <span className="flex items-center gap-2">
              <ShieldCheck className="text-orange-500" size={18} />
              Secure accounts
            </span>

            <span className="flex items-center gap-2">
              <UtensilsCrossed className="text-orange-500" size={18} />
              Delicious meals
            </span>

          </div>

        </div>

        {/* Hero Image */}

        <div className="relative animate-fade-up">

          <div className="absolute inset-8 bg-orange-200 rounded-full blur-3xl opacity-60" />

          <div className="relative rounded-[40px] overflow-hidden shadow-2xl h-[420px] lg:h-[520px]">

            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85"
              alt="Fresh and delicious food bowl"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            <div className="absolute bottom-8 left-8 text-white">

              <p className="text-sm uppercase tracking-widest">
                Made with care
              </p>

              <h2 className="text-3xl font-bold mt-2">
                Happiness in every bite.
              </h2>

            </div>

          </div>

          <div className="absolute -bottom-5 -left-3 md:-left-8 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4 animate-floating">

            <div className="bg-orange-100 text-orange-600 p-3 rounded-xl">
              <ChefHat size={30} />
            </div>

            <div>
              <p className="font-bold">Fresh & Delicious</p>
              <p className="text-sm text-slate-500">
                Prepared with care
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Features Section */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">
              The Foodie Experience
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold mt-4">
              Good food, made simple.
            </h2>

            <p className="text-slate-500 mt-4">
              Everything you need for a delightful food ordering experience.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {features.map((feature) => {

              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group border border-orange-100 bg-[#fffaf5] p-7 rounded-3xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >

                  <div className="bg-orange-100 text-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition">

                    <Icon size={30} />

                  </div>

                  <h3 className="text-xl font-bold mt-6">
                    {feature.title}
                  </h3>

                  <p className="text-slate-500 leading-relaxed mt-3">
                    {feature.description}
                  </p>

                </div>
              );

            })}

          </div>

        </div>

      </section>

      {/* Call To Action */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-[36px] p-10 md:p-16 text-white text-center">

          <h2 className="text-4xl md:text-5xl font-extrabold">
            Hungry already?
          </h2>

          <p className="text-orange-100 mt-4 text-lg">
            Your next favourite meal is waiting for you.
          </p>

          <Link
            to={user ? dashboardPath : "/register"}
            className="inline-flex items-center gap-3 bg-white text-orange-600 rounded-2xl px-8 py-4 font-bold mt-8 hover:scale-105 transition"
          >

            {user ? "Explore Dashboard" : "Join Foodie"}

            <ArrowRight size={20} />

          </Link>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-slate-950 text-white">

        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-wrap justify-between items-center gap-8">

          <div>

            <div className="flex items-center gap-3 text-3xl font-bold">

              <UtensilsCrossed className="text-orange-500" />

              Foodie

            </div>

            <p className="text-slate-400 mt-3">
              Great food. Great moments.
            </p>

          </div>

          <div className="flex flex-wrap gap-6 text-slate-300">

            <Link to="/" className="hover:text-orange-400">
              Home
            </Link>

            <Link to="/login" className="hover:text-orange-400">
              Customer Login
            </Link>

            <Link to="/admin/login" className="hover:text-orange-400">
              Admin Portal
            </Link>

          </div>

        </div>

        <div className="border-t border-slate-800 py-5 text-center text-slate-500 text-sm">

          © {new Date().getFullYear()} Foodie. All rights reserved.

        </div>

      </footer>

    </div>
  );
}
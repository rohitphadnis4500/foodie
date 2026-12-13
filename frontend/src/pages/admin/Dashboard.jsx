import { useState } from "react";

import {
  Menu,
  ShoppingBag,
  UtensilsCrossed,
  Layers3,
  IndianRupee,
  ArrowUpRight,
  ShieldCheck,
  ClipboardList,
  ChartNoAxesCombined,
  Clock3,
  CalendarDays,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";

import useAuth from "../../hooks/useAuth";

const statistics = [
  {
    title: "Total Revenue",
    icon: IndianRupee,
    color: "bg-emerald-100 text-emerald-600",
    phase: "Available in Phase 8",
  },
  {
    title: "Total Orders",
    icon: ShoppingBag,
    color: "bg-blue-100 text-blue-600",
    phase: "Available in Phase 7",
  },
  {
    title: "Food Items",
    icon: UtensilsCrossed,
    color: "bg-orange-100 text-orange-600",
    phase: "Available in Phase 3",
  },
  {
    title: "Categories",
    icon: Layers3,
    color: "bg-purple-100 text-purple-600",
    phase: "Available in Phase 3",
  },
];

export default function Dashboard() {

  const { user } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (

    <div className="min-h-screen bg-slate-50">

      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="lg:ml-72 min-h-screen">

        {/* Top Header */}

        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-6 md:px-8 py-5 flex items-center justify-between gap-4">

          <div className="flex items-center gap-4">

            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden bg-slate-100 p-3 rounded-xl"
            >

              <Menu size={22} />

            </button>

            <div>

              <h2 className="text-xl font-bold">
                Dashboard Overview
              </h2>

              <p className="text-sm text-slate-500">
                Restaurant management
              </p>

            </div>

          </div>

          <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500">

            <CalendarDays size={18} />

            {today}

          </div>

        </header>

        <main className="p-6 md:p-8">

          {/* Welcome Banner */}

          <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white rounded-3xl p-8 md:p-10 animate-fade-up">

            <div className="absolute w-80 h-80 bg-orange-500/15 rounded-full blur-3xl -right-16 -top-20" />

            <div className="relative">

              <span className="inline-flex items-center gap-2 bg-green-500/15 text-green-400 px-4 py-2 rounded-full text-sm">

                <ShieldCheck size={17} />

                Administrator Access

              </span>

              <h1 className="text-3xl md:text-5xl font-extrabold mt-5">

                Welcome back, {user?.name}!

              </h1>

              <p className="text-slate-400 mt-4 max-w-xl leading-relaxed">

                Manage your restaurant, monitor orders and
                control your entire Foodie operation from
                one central workspace.

              </p>

            </div>

          </section>

          {/* Statistics Cards */}

          <section className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">

            {statistics.map((stat) => {

              const Icon = stat.icon;

              return (

                <div
                  key={stat.title}
                  className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
                >

                  <div className="flex items-center justify-between">

                    <div className={`${stat.color} p-3 rounded-xl`}>

                      <Icon size={25} />

                    </div>

                    <ArrowUpRight
                      size={20}
                      className="text-slate-300"
                    />

                  </div>

                  <p className="text-slate-500 font-medium mt-5">
                    {stat.title}
                  </p>

                  <h2 className="text-4xl font-bold mt-2">
                    —
                  </h2>

                  <p className="text-xs text-slate-400 mt-3">
                    {stat.phase}
                  </p>

                </div>

              );

            })}

          </section>

          {/* Analytics and Orders */}

          <section className="grid xl:grid-cols-2 gap-6 mt-8">

            <div className="bg-white border border-slate-100 rounded-3xl p-7 shadow-sm">

              <div className="flex items-center gap-3">

                <ChartNoAxesCombined
                  className="text-orange-500"
                  size={25}
                />

                <h2 className="text-xl font-bold">
                  Sales Overview
                </h2>

              </div>

              <div className="min-h-64 flex flex-col items-center justify-center text-center">

                <div className="bg-orange-50 text-orange-400 p-6 rounded-full">

                  <ChartNoAxesCombined size={45} />

                </div>

                <h3 className="font-bold text-lg mt-5">
                  Analytics coming soon
                </h3>

                <p className="text-sm text-slate-400 mt-2 max-w-xs">

                  Revenue charts and sales statistics will appear
                  once the analytics module is connected.

                </p>

              </div>

            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-7 shadow-sm">

              <div className="flex items-center gap-3">

                <ClipboardList
                  className="text-orange-500"
                  size={25}
                />

                <h2 className="text-xl font-bold">
                  Recent Orders
                </h2>

              </div>

              <div className="min-h-64 flex flex-col items-center justify-center text-center">

                <div className="bg-slate-100 text-slate-400 p-6 rounded-full">

                  <ShoppingBag size={45} />

                </div>

                <h3 className="font-bold text-lg mt-5">
                  Order management coming soon
                </h3>

                <p className="text-sm text-slate-400 mt-2 max-w-xs">

                  Customer orders and their current status
                  will be displayed here.

                </p>

              </div>

            </div>

          </section>

          {/* Account Status */}

          <section className="bg-white border border-slate-100 rounded-3xl p-7 mt-8 shadow-sm">

            <h2 className="text-xl font-bold mb-6">
              Account Status
            </h2>

            <div className="flex flex-wrap items-center gap-4">

              <div className="bg-green-100 text-green-600 p-3 rounded-xl">

                <ShieldCheck size={28} />

              </div>

              <div className="flex-1">

                <p className="font-bold">
                  Administrator authenticated
                </p>

                <p className="text-sm text-slate-500">
                  {user?.email}
                </p>

              </div>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                Active Session
              </span>

            </div>

          </section>

        </main>

      </div>

    </div>

  );

}
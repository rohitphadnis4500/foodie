import { Link, useNavigate } from "react-router-dom";

import {
  UtensilsCrossed,
  LayoutDashboard,
  Layers3,
  ShoppingBag,
  ClipboardList,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  ChevronRight,
  X,
} from "lucide-react";

import toast from "react-hot-toast";

import useAuth from "../../hooks/useAuth";

const menuItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/admin/dashboard",
    active: true,
  },
  {
    label: "Categories",
    icon: Layers3,
  },
  {
    label: "Food Items",
    icon: UtensilsCrossed,
  },
  {
    label: "Orders",
    icon: ClipboardList,
  },
  {
    label: "Sales Analytics",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Settings",
    icon: Settings,
  },
];

export default function AdminSidebar({ open, onClose }) {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = async () => {

    try {

      await logout();

      toast.success("Logged out successfully");

      navigate("/admin/login", { replace: true });

    } catch {

      toast.error("Unable to logout");

    }

  };

  return (

    <>

      {open && (

        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />

      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 text-white flex flex-col transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >

        {/* Logo */}

        <div className="px-7 py-8 border-b border-slate-800">

          <div className="flex items-center justify-between">

            <Link to="/" className="flex items-center gap-3">

              <div className="bg-orange-500 p-3 rounded-xl">

                <UtensilsCrossed size={25} />

              </div>

              <div>

                <h1 className="text-2xl font-extrabold">
                  Foodie
                </h1>

                <p className="text-xs text-slate-400">
                  ADMIN CONSOLE
                </p>

              </div>

            </Link>

            <button
              onClick={onClose}
              aria-label="Close sidebar"
              className="lg:hidden text-slate-400"
            >

              <X size={24} />

            </button>

          </div>

        </div>

        {/* Navigation */}

        <div className="flex-1 overflow-y-auto px-4 py-7">

          <p className="text-xs uppercase tracking-widest text-slate-500 font-bold px-4 mb-5">
            Workspace
          </p>

          <nav className="space-y-2">

            {menuItems.map((item) => {

              const Icon = item.icon;

              if (item.active) {

                return (

                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={onClose}
                    className="flex items-center gap-3 bg-orange-500 text-white px-4 py-3.5 rounded-xl font-semibold shadow-lg"
                  >

                    <Icon size={21} />

                    <span className="flex-1">
                      {item.label}
                    </span>

                    <ChevronRight size={17} />

                  </Link>

                );

              }

              return (

                <div
                  key={item.label}
                  title="Available in an upcoming phase"
                  className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-500"
                >

                  <Icon size={21} />

                  <span className="flex-1">
                    {item.label}
                  </span>

                  <span className="text-[10px] bg-slate-800 px-2 py-1 rounded">
                    SOON
                  </span>

                </div>

              );

            })}

          </nav>

        </div>

        {/* Admin Account */}

        <div className="border-t border-slate-800 p-5">

          <div className="flex items-center gap-3 mb-5">

            <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center font-bold text-xl">

              {user?.name?.charAt(0).toUpperCase() || "A"}

            </div>

            <div className="min-w-0">

              <p className="font-bold truncate">
                {user?.name}
              </p>

              <p className="text-xs text-slate-400">
                Administrator
              </p>

            </div>

          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 bg-slate-800 hover:bg-red-500/20 hover:text-red-400 rounded-xl py-3 transition"
          >

            <LogOut size={19} />

            Logout

          </button>

        </div>

      </aside>

    </>

  );

}
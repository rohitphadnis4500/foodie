import {
  UtensilsCrossed,
  ShoppingBag,
  ShoppingCart,
  MapPin,
  UserRound,
  ArrowUpRight,
  Sparkles,
  Clock3,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

const quickActions = [
  {
    title: "Browse Food",
    description: "Explore delicious meals and food categories.",
    icon: UtensilsCrossed,
    color: "bg-orange-100 text-orange-600",
    phase: "Phase 3",
  },
  {
    title: "My Cart",
    description: "Review your selected meals before checkout.",
    icon: ShoppingCart,
    color: "bg-blue-100 text-blue-600",
    phase: "Phase 4",
  },
  {
    title: "Delivery Addresses",
    description: "Manage your saved delivery locations.",
    icon: MapPin,
    color: "bg-emerald-100 text-emerald-600",
    phase: "Phase 5",
  },
  {
    title: "My Orders",
    description: "View your orders and delivery status.",
    icon: ShoppingBag,
    color: "bg-purple-100 text-purple-600",
    phase: "Phase 6",
  },
  {
    title: "My Profile",
    description: "Manage your personal account information.",
    icon: UserRound,
    color: "bg-pink-100 text-pink-600",
    phase: "Phase 8",
  },
];

export default function Dashboard() {

  const { user } = useAuth();

  const firstName = user?.name?.split(" ")[0] || "Customer";

  return (

    <main className="min-h-screen bg-[#fffaf5]">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Welcome Banner */}

        <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 rounded-[32px] text-white p-8 md:p-12 animate-fade-up">

          <div className="absolute w-96 h-96 rounded-full bg-white/10 -right-28 -top-28" />

          <div className="absolute w-64 h-64 rounded-full bg-white/10 right-32 -bottom-40" />

          <div className="relative grid md:grid-cols-2 items-center gap-8">

            <div>

              <span className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm">

                <Sparkles size={16} />

                Your Foodie Dashboard

              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold mt-6">

                Hello, {firstName}!

              </h1>

              <p className="text-3xl font-bold mt-2">
                What's cooking today?
              </p>

              <p className="text-orange-100 mt-4 max-w-md leading-relaxed">

                Discover delicious meals, manage your orders
                and enjoy a personalized food ordering experience.

              </p>

            </div>

            <div className="hidden md:block">

              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=85"
                alt="Delicious freshly prepared pizza"
                className="w-72 h-72 object-cover rounded-full mx-auto border-8 border-white/20 shadow-2xl"
              />

            </div>

          </div>

        </section>

        {/* Quick Actions */}

        <section className="mt-12">

          <h2 className="text-3xl font-bold">
            Quick Actions
          </h2>

          <p className="text-slate-500 mt-2">
            Everything you need, all in one place.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-7">

            {quickActions.map((action) => {

              const Icon = action.icon;

              return (

                <article
                  key={action.title}
                  className="bg-white border border-slate-100 rounded-3xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >

                  <div className="flex justify-between items-start">

                    <div className={`${action.color} w-14 h-14 rounded-2xl flex items-center justify-center`}>

                      <Icon size={28} />

                    </div>

                    <ArrowUpRight
                      size={22}
                      className="text-slate-300"
                    />

                  </div>

                  <h3 className="text-xl font-bold mt-6">
                    {action.title}
                  </h3>

                  <p className="text-slate-500 mt-2 leading-relaxed">
                    {action.description}
                  </p>

                  <span className="inline-flex items-center gap-2 text-xs bg-slate-100 text-slate-500 px-3 py-2 rounded-full mt-5">

                    <Clock3 size={13} />

                    Coming soon

                  </span>

                </article>

              );

            })}

          </div>

        </section>

        {/* Account Information */}

        <section className="bg-white border border-slate-100 rounded-3xl p-8 mt-10 shadow-sm">

          <div className="flex flex-wrap items-center gap-5">

            <div className="bg-orange-100 text-orange-600 w-16 h-16 rounded-full flex items-center justify-center">

              <UserRound size={32} />

            </div>

            <div>

              <h3 className="text-2xl font-bold">
                {user?.name}
              </h3>

              <p className="text-slate-500">
                {user?.email}
              </p>

              <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mt-2">
                Customer Account
              </span>

            </div>

          </div>

        </section>

      </div>

    </main>

  );

}

import { useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/admin/AdminSidebar";
import AdminHeader from "../components/admin/AdminHeader";
import api from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalDestinations: 0,
    totalTourismServices: 0,
    totalGuides: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardStats = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/dashboard/stats");
      setStats(response.data);
    } catch (err) {
      console.error("Failed to fetch dashboard stats:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardStats();
  }, [fetchDashboardStats]);

  const statCards = [
    {
      title: "Total Destinations",
      value: stats.totalDestinations,
      icon: "📍",
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Tourism Services",
      value: stats.totalTourismServices,
      icon: "🏨",
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Tour Guides",
      value: stats.totalGuides,
      icon: "🧑‍💼",
      color: "bg-purple-50 text-purple-700",
    },
  ];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-50">
      {/* Responsive Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="min-h-screen min-w-0 w-full pt-16 md:ml-64 md:w-[calc(100%-16rem)] md:pt-0">
        {/* Header */}
        <AdminHeader title="Dashboard" />

        <main className="min-w-0 p-4 sm:p-6 lg:p-8">
          {/* Welcome Section */}
          <div className="mb-7 sm:mb-8">
            <h2 className="break-words text-xl font-bold leading-snug text-emerald-950 sm:text-2xl">
              Welcome to Explore Eastern India!
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
              Manage destinations, tourism services, tour guides and gallery
              images from one place.
            </p>
          </div>

          {/* Dashboard Statistics */}
          <section className="mb-8">
            <h3 className="mb-4 text-base font-semibold text-gray-800 sm:mb-5 sm:text-lg">
              Overview
            </h3>

            {/* Loading State */}
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-5">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-28 animate-pulse rounded-xl bg-gray-200 sm:h-32"
                  />
                ))}
              </div>
            ) : error ? (
              /* Error State */
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-5 text-center sm:p-6"
              >
                <p className="text-sm font-semibold text-red-700 sm:text-base">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={fetchDashboardStats}
                  className="mt-4 min-h-11 rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                >
                  Try Again
                </button>
              </div>
            ) : (
              /* Statistics Cards */
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-5">
                {statCards.map((card) => (
                  <div
                    key={card.title}
                    className="min-w-0 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="break-words text-sm font-medium text-gray-500">
                          {card.title}
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-gray-900 sm:mt-3 sm:text-3xl">
                          {card.value}
                        </h3>
                      </div>

                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl sm:h-12 sm:w-12 sm:text-2xl ${card.color}`}
                      >
                        {card.icon}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Nested Admin Pages */}
          <div className="min-w-0">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;


import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: "📊",
  },
  {
    name: "Destinations",
    path: "/admin/dashboard/destinations",
    icon: "🏛️",
  },
  {
    name: "Tourism Services",
    path: "/admin/dashboard/services",
    icon: "🏨",
  },
  {
    name: "Tour Guides",
    path: "/admin/dashboard/guides",
    icon: "🧑‍💼",
  },
  {
    name: "Image Gallery",
    path: "/admin/dashboard/gallery",
    icon: "🖼️",
  },
];

function AdminSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex h-screen w-64 shrink-0 flex-col overflow-hidden bg-emerald-950 text-white shadow-xl">
      
      {/* Logo */}
      <div className="shrink-0 border-b border-white/10 px-6 py-7">
        <h2 className="text-xl font-extrabold">
          Explore
          <span className="text-orange-400">Eastern</span>
        </h2>

        <p className="mt-1 text-xs text-emerald-300">
          Administration Panel
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
        <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-emerald-400">
          Main Menu
        </p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-orange-500 text-white shadow-lg"
                  : "text-emerald-100 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="shrink-0 border-t border-white/10 p-5">
        <p className="text-xs text-emerald-300">
          Explore Eastern India
        </p>

        <p className="mt-1 text-xs text-emerald-400">
          Admin Panel v1.0
        </p>
      </div>
    </aside>
  );
}

export default AdminSidebar;


import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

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
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile sidebar after navigating
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Close sidebar with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-gray-200 bg-emerald-950 px-4 text-white md:hidden">

        <div>
          <h2 className="text-lg font-extrabold">
            Explore
            <span className="text-orange-400">Eastern</span>
          </h2>
          <p className="text-[10px] text-emerald-300">
            Administration Panel
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="admin-sidebar-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl transition hover:bg-white/10"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        id="admin-sidebar-navigation"
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 shrink-0 flex-col overflow-hidden bg-emerald-950 text-white shadow-xl transition-transform duration-300 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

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
                `flex min-h-11 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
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
    </>
  );
}

export default AdminSidebar;


import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function AdminHeader({ title }) {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <header className="flex flex-col gap-4 border-b border-gray-200 bg-white px-4 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">

      {/* Page Title */}
      <div className="min-w-0">
        <p className="text-xs text-gray-500 sm:text-sm">
          Admin Panel / {title}
        </p>

        <h1 className="mt-1 break-words text-xl font-extrabold text-emerald-950 sm:text-2xl">
          {title}
        </h1>
      </div>

      {/* Admin Profile and Logout */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:justify-start sm:gap-4">

        {/* Profile */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-800 sm:h-11 sm:w-11">
            {admin?.username?.charAt(0).toUpperCase() || "A"}
          </div>

          <div className="min-w-0">
            <p className="max-w-[150px] truncate text-sm font-bold text-gray-800 sm:max-w-[200px]">
              {admin?.username || "Administrator"}
            </p>

            <p className="text-xs text-emerald-700">
              {admin?.role || "ADMIN"}
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="min-h-10 shrink-0 rounded-xl border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 sm:text-sm"
        >
          Logout
        </button>

      </div>
    </header>
  );
}

export default AdminHeader;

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
    <header className="flex flex-col justify-between gap-4 border-b border-gray-200 bg-white px-6 py-5 sm:flex-row sm:items-center lg:px-8">
      <div>
        <p className="text-sm text-gray-500">
          Admin Panel / {title}
        </p>

        <h1 className="mt-1 text-2xl font-extrabold text-emerald-950">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-800">
          {admin?.username?.charAt(0).toUpperCase() || "A"}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-gray-800">
            {admin?.username || "Administrator"}
          </p>
          <p className="text-xs text-emerald-700">
            {admin?.role || "ADMIN"}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default AdminHeader;

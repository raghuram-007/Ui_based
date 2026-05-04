import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useAuthStore } from "../../store/authStore";

const ALL_NAV = [
  {
    to: "/analytics",
    label: "Analytics",
    icon: "📊",
    roles: ["Admin", "Editor", "Viewer"],
  },
  { to: "/users", label: "Users", icon: "👥", roles: ["Admin", "Editor"] },
  { to: "/settings", label: "Settings", icon: "⚙️", roles: ["Admin"] },
];

const ROLE_BADGE = {
  Admin: "bg-purple-100 text-purple-700",
  Editor: "bg-blue-100 text-blue-700",
  Viewer: "bg-gray-100 text-gray-600",
};

export default function Sidebar() {
  const { location } = useRouterState();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const visibleLinks = ALL_NAV.filter((l) => l.roles.includes(user?.role));

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate({ to: "/login" });
  };

  return (
    <div className="w-56 bg-white border-r border-gray-200 h-screen flex flex-col shadow-2xl">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-gray-200">
        <div className="flex items-center gap-2.5 group cursor-pointer">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-xl transition-shadow duration-200">
            A
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">AdminPanel</p>
            <p className="text-xs text-gray-400">v2.0.0</p>
          </div>
        </div>
      </div>

      {/* User info */}
      {user && (
        <div className="px-4 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 text-white text-sm font-bold flex items-center justify-center shadow-lg">
              {user.name?.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-gray-900 truncate">
                {user.name}
              </p>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-md inline-block mt-1 ${ROLE_BADGE[user.role]}`}
              >
                {user.role}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-3 mb-3">
          Menu
        </p>
        {visibleLinks.map(({ to, label, icon }) => {
          const isActive = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold transition-all duration-150 ${
                isActive
                  ? "bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg"
                  : "text-gray-700 hover:bg-gray-100 hover:text-indigo-600"
              }`}
            >
              <span className="text-base">{icon}</span>
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-gray-200 bg-gray-50">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition-all duration-150 shadow-sm"
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </div>
  );
}

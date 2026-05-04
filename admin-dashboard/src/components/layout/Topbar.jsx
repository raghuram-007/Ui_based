import { useUIStore } from "../../store/uiStore";
import { useAuthStore } from "../../store/authStore";

export default function Topbar() {
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const user = useAuthStore((s) => s.user);

  return (
    <div className="h-16 border-b border-gray-200 bg-white/90 backdrop-blur-sm flex items-center justify-between px-6 shadow-lg sticky top-0 z-10 transition-all duration-300">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2.5 rounded-lg hover:bg-gray-100 transition-all duration-200 text-gray-600 hover:text-gray-900 font-bold text-lg hover:shadow-sm"
          title="Toggle sidebar"
        >
          ☰
        </button>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 shadow-lg shadow-indigo-500/30 animate-pulse"></div>
          <h4 className="text-sm font-bold text-gray-900 tracking-wide">
            Dashboard
          </h4>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <div className="text-xs font-medium text-gray-600 hidden sm:block px-3 py-1.5 rounded-lg bg-gray-100/80 backdrop-blur-sm">
            {user.email}
          </div>
        )}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 text-white text-sm font-bold flex items-center justify-center shadow-md shadow-indigo-500/30">
          {user?.name?.charAt(0) || "A"}
        </div>
      </div>
    </div>
  );
}

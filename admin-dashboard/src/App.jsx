import { Outlet, useLocation } from "@tanstack/react-router";
import { Toaster } from "sonner";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import { useUIStore } from "./store/uiStore";
import { useAuthStore } from "./store/authStore";

export default function App() {
  const { pathname } = useLocation();
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const token = useAuthStore((s) => s.token);

  const isLoginPage = pathname === "/login";

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 transition-colors duration-300">
      <Toaster position="top-right" richColors closeButton />

      {!isLoginPage && token && (
        <div
          className={`${sidebarOpen ? "w-56" : "w-0 overflow-hidden"} transition-all duration-300 flex-shrink-0`}
        >
          <Sidebar />
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {!isLoginPage && token && <Topbar />}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

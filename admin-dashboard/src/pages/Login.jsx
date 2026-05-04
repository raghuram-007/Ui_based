import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useAuthStore } from "../store/authStore";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(4, "Min 4 characters"),
});

// Fake users DB
const FAKE_USERS = [
  {
    email: "admin@demo.com",
    password: "admin",
    role: "Admin",
    name: "Admin User",
  },
  {
    email: "editor@demo.com",
    password: "editor",
    role: "Editor",
    name: "Editor User",
  },
  {
    email: "viewer@demo.com",
    password: "viewer",
    role: "Viewer",
    name: "Viewer User",
  },
];

export default function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async ({ email, password }) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate API
    const found = FAKE_USERS.find(
      (u) => u.email === email && u.password === password,
    );
    if (!found) {
      toast.error("Invalid email or password");
      setLoading(false);
      return;
    }
    login(found, "fake-jwt-token-" + found.role);
    toast.success(`Welcome back, ${found.name}!`);
    navigate({ to: "/analytics" });
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-slate-100 px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl hover:shadow-2xl transition-shadow duration-300 p-8">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
              A
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">AdminPanel</p>
              <p className="text-xs text-gray-500">Sign in to continue</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-sm font-bold text-gray-700 mb-2 block">
                Email
              </label>
              <input
                {...register("email")}
                placeholder="admin@demo.com"
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 shadow-sm hover:shadow-md placeholder-gray-400"
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1.5 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700 mb-2 block">
                Password
              </label>
              <input
                {...register("password")}
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 shadow-sm hover:shadow-md placeholder-gray-400"
              />
              {errors.password && (
                <p className="text-xs text-red-500 mt-1.5 font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white text-sm font-bold transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-3"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-7 p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200">
            <p className="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">
              Demo Credentials:
            </p>
            <div className="space-y-2 text-xs font-mono text-gray-600">
              <p className="bg-white px-3 py-2 rounded border border-gray-200">
                <span className="font-bold text-indigo-600">Admin:</span>{" "}
                admin@demo.com / admin
              </p>
              <p className="bg-white px-3 py-2 rounded border border-gray-200">
                <span className="font-bold text-blue-600">Editor:</span>{" "}
                editor@demo.com / editor
              </p>
              <p className="bg-white px-3 py-2 rounded border border-gray-200">
                <span className="font-bold text-gray-600">Viewer:</span>{" "}
                viewer@demo.com / viewer
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

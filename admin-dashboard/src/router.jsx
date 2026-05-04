import {
  createRouter,
  createRootRoute,
  createRoute,
  redirect,
} from "@tanstack/react-router";
import App from "./App";
import Analytics from "./pages/Analytics";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import { useAuthStore } from "./store/authStore";

const rootRoute = createRootRoute({ component: App });

// Auth guard helper
const requireAuth = () => {
  const token = useAuthStore.getState().token;
  if (!token) throw redirect({ to: "/login" });
};

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/analytics",
  beforeLoad: requireAuth,
  component: Analytics,
});

const usersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/users",
  beforeLoad: requireAuth,
  component: Users,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  beforeLoad: requireAuth,
  component: Settings,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/analytics" });
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  analyticsRoute,
  usersRoute,
  settingsRoute,
]);

export const router = createRouter({ routeTree });

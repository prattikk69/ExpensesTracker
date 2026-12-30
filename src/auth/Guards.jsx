import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./useAuth";

// home, login and signup: a logged-in user goes straight to the dashboard
export function GuestOnly() {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
}

export function RequireUser() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

// convenience only: the real check is on the server
export function RequireAdmin() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return user.role === "admin" ? <Outlet /> : <Navigate to="/dashboard" replace />;
}

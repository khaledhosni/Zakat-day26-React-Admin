import { Navigate, Outlet, useLocation } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { useAuthStore } from "../features/auth/model/auth.store";
import type { Role } from "../features/auth/model/auth.model";
export function SessionLoading() {
  return (
    <div className="min-h-screen grid place-items-center">
      <CircularProgress aria-label="Checking session" />
    </div>
  );
}
export function ProtectedRoute({ roles }: { roles: Role[] }) {
  const { ready, user, tokens } = useAuthStore();
  const location = useLocation();
  if (!ready) return <SessionLoading />;
  if (!tokens || !user)
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return roles.includes(user.role) ? (
    <Outlet />
  ) : (
    <Navigate to="/403" replace />
  );
}
export function GuestRoute() {
  const { ready, user } = useAuthStore();
  if (!ready) return <SessionLoading />;
  return user?.role === "ADMIN" ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <Outlet />
  );
}

import React, { type JSX } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const token = useAppSelector((s) => s.auth.accessToken);
  const location = useLocation();

  if (!token) {
    return (
      <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />
    );
  }

  return children;
}

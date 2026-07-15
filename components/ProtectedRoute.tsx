"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

export default function ProtectedRoute({
  children,
  requireAdmin = false,
  isAllowed,
}: {
  children: ReactNode;
  requireAdmin?: boolean;
  isAllowed?: (email?: string | null) => boolean;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (requireAdmin && isAllowed && !isAllowed(user.email)) {
      router.replace("/dashboard");
    }
  }, [user, loading, requireAdmin, isAllowed, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-brand-500">Loading...</p>
      </div>
    );
  }

  if (requireAdmin && isAllowed && !isAllowed(user.email)) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-brand-500">Redirecting...</p>
      </div>
    );
  }

  return <>{children}</>;
}

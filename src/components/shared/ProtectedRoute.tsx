"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { getCurrentSession } from "@/lib/auth";

type ProtectedRouteProps = {
  children: React.ReactNode;
};

function subscribeToSession() {
  return () => {};
}

function getSessionSnapshot() {
  return getCurrentSession();
}

function getServerSessionSnapshot() {
  return null;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();

  const session = useSyncExternalStore(
    subscribeToSession,
    getSessionSnapshot,
    getServerSessionSnapshot,
  );

  useEffect(() => {
    if (!session) {
      router.replace("/login");
    }
  }, [router, session]);

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f9f4]">
        <p className="text-sm text-[#667085]">Checking session...</p>
      </main>
    );
  }

  return <>{children}</>;
}

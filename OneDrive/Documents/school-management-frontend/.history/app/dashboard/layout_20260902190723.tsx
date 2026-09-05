"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Topbar from "@/components/dashboard/Topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    setChecking(false);
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffdf5]">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-yellow-200 border-t-yellow-600" />

          <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-gray-400">
            Chargement
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffdf5] text-gray-900">
      {/* SIDEBAR FIXE */}
      <Header />

      {/* ZONE PRINCIPALE */}
      <div className="lg:ml-[245px]">
        <Topbar />

        <main className="min-h-[calc(100vh-72px)]">
          {children}
        </main>
      </div>
    </div>
  );
}
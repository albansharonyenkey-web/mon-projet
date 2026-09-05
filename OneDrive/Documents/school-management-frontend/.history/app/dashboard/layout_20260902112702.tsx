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
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    setChecking(false);
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080a11]">
        <div className="text-center">
          <div
            className="
              mx-auto
              h-8
              w-8
              animate-spin
              rounded-full
              border-2
              border-yellow-500/20
              border-t-yellow-400
            "
          />

          <p className="mt-4 font-mono text-xs text-gray-500">
            Chargement...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#080a11]">
      {/* SIDEBAR */}

      <Header />

      {/* ZONE PRINCIPALE */}

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        {/* TOPBAR */}

        <Topbar />

        {/* CONTENU */}

        <main className="min-w-0 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
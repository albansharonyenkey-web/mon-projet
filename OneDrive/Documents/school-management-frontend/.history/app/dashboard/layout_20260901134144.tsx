"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Topbar from "@/components/dashboard/Topbar";


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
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
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="font-mono text-sm text-muted">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Header />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}


Dashboardlayout · TSX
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
      localStorage.getItem("token") || sessionStorage.getItem("token");
 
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
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-yellow-200 border-t-yellow-500" />
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-gray-400">
            Chargement
          </p>
        </div>
      </div>
    );
  }
 
  return (
    <div className="relative flex h-screen overflow-hidden bg-[#fffdf5] text-gray-900">
      {/* BACKGROUND LOGO PATTERN */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'url("/alpha-logo.png")',
            backgroundSize: "260px",
            backgroundRepeat: "repeat",
          }}
        />
 
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'url("/alpha-logo.png")',
            backgroundSize: "520px",
            backgroundPosition: "120px 100px",
            backgroundRepeat: "repeat",
            filter: "blur(1px)",
          }}
        />
 
        <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-yellow-200/20 blur-[120px]" />
 
        <div className="absolute -left-40 bottom-10 h-[400px] w-[400px] rounded-full bg-red-100/20 blur-[120px]" />
      </div>
 
      {/* SIDEBAR */}
      <div className="relative z-40">
        <Header />
      </div>
 
      {/* MAIN AREA */}
      <div className="relative z-10 flex h-screen min-w-0 flex-1 flex-col">
        <Topbar />
 
        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="relative min-h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
 

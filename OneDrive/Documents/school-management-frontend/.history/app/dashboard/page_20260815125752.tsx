"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [role, setRole] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    setRole(storedRole);
    setChecking(false);
  }, []);

  if (checking) {
    return (
      <div className="flex flex-1 items-center justify-center bg-background">
        <p className="font-mono text-sm text-muted">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-background px-8 py-10">
      <h1 className="font-display text-3xl font-semibold text-foreground">
        Bienvenue
      </h1>
      <p className="mt-2 font-mono text-sm text-accent-cyan">
        Rôle : {role}
      </p>
    </div>
  );
}
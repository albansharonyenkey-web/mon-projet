"use client";

import Header from "@/components/Header";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

type Student = {
  id: number;
  firstName: string;
  lastName: string;
  classroomName: string;
};

type Fee = {
  id: number;
  studentFullName: string;
  description: string;
  amount: number;
  status: string;
};

export default function DashboardPage() {
  const [role, setRole] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [students, setStudents] = useState<Student[]>([]);
  const [overdueFees, setOverdueFees] = useState<Fee[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    setRole(storedRole);
    setChecking(false);

    loadDashboardData(storedRole);
  }, []);

  async function loadDashboardData(currentRole: string | null) {
    try {
      const studentsData = await apiFetch("/api/students");
      setStudents(studentsData);

      if (currentRole === "DIRECTOR" || currentRole === "ACCOUNTANT") {
        const overdueData = await apiFetch("/api/fees/overdue");
        setOverdueFees(overdueData);
      }
    } catch (err) {
      console.error("Erreur de chargement du dashboard", err);
    } finally {
      setLoadingData(false);
    }
  }

  if (checking) {
    return (
      <div className="flex flex-1 items-center justify-center bg-background">
        <p className="font-mono text-sm text-muted">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-background px-8 py-10">
      <Header />
      <h1 className="font-display text-3xl font-semibold text-foreground">
        Bienvenue
      </h1>
      <p className="mt-2 font-mono text-sm text-accent-cyan">
        Rôle : {role}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-surface p-6">
          <p className="font-mono text-xs text-muted">ÉLÈVES</p>
          <p className="mt-2 font-display text-3xl font-semibold text-foreground">
            {loadingData ? "..." : students.length}
          </p>
        </div>

        {(role === "DIRECTOR" || role === "ACCOUNTANT") && (
          <div className="rounded-2xl border border-white/10 bg-surface p-6">
            <p className="font-mono text-xs text-muted">FRAIS EN RETARD</p>
            <p className="mt-2 font-display text-3xl font-semibold text-accent-amber">
              {loadingData ? "..." : overdueFees.length}
            </p>
          </div>
        )}
      </div>

      {(role === "DIRECTOR" || role === "ACCOUNTANT") && overdueFees.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Frais impayés en retard
          </h2>
          <div className="mt-4 flex flex-col gap-2">
            {overdueFees.map((fee) => (
              <div
                key={fee.id}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-surface px-4 py-3"
              >
                <div>
                  <p className="text-foreground">{fee.studentFullName}</p>
                  <p className="font-mono text-xs text-muted">
                    {fee.description}
                  </p>
                </div>
                <p className="font-mono text-accent-amber">
                  {fee.amount.toLocaleString()} FCFA
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
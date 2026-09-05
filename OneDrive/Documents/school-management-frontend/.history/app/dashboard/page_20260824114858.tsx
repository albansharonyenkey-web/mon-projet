"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Icon } from "@/components/Icon";

type Student = { id: number };
type Classroom = { id: number };
type Fee = {
  id: number;
  studentFullName: string;
  description: string;
  amount: number;
};

export default function DashboardPage() {
  const [role, setRole] = useState<string | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [overdueFees, setOverdueFees] = useState<Fee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole);
    loadData(storedRole);
  }, []);

  async function loadData(currentRole: string | null) {
    try {
      const studentsData = await apiFetch("/api/students");
      setStudents(studentsData);

      if (currentRole === "DIRECTOR" || currentRole === "SECRETARY") {
        const classroomsData = await apiFetch("/api/classrooms");
        setClassrooms(classroomsData);
      }

      if (currentRole === "DIRECTOR" || currentRole === "ACCOUNTANT") {
        const overdueData = await apiFetch("/api/fees/overdue");
        setOverdueFees(overdueData);
      }
    } catch (err) {
      console.error("Erreur de chargement du dashboard", err);
    } finally {
      setLoading(false);
    }
  }

  const quickActions = [
    { label: "Ajouter un élève", href: "/dashboard/students", roles: ["DIRECTOR", "SECRETARY"] },
    { label: "Créer une classe", href: "/dashboard/classrooms", roles: ["DIRECTOR"] },
    { label: "Enregistrer un frais", href: "/dashboard/fees", roles: ["DIRECTOR", "ACCOUNTANT"] },
  ].filter((action) => role && action.roles.includes(role));

  return (
    <div className="px-8 py-10">
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-surface via-surface to-accent-violet/10 p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-cyan/10 blur-[100px]" />
        <p className="font-mono text-xs tracking-[0.2em] text-accent-cyan">
          TABLEAU DE BORD
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
          Bienvenue
        </h1>
        <p className="mt-2 font-mono text-sm text-muted">Rôle : {role}</p>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon="students" title="ÉLÈVES" value={loading ? "..." : students.length} />

        {(role === "DIRECTOR" || role === "SECRETARY") && (
          <StatCard icon="classes" title="CLASSES" value={loading ? "..." : classrooms.length} />
        )}

        {(role === "DIRECTOR" || role === "ACCOUNTANT") && (
          <StatCard
            icon="fees"
            title="FRAIS EN RETARD"
            value={loading ? "..." : overdueFees.length}
            accent
          />
        )}
      </section>

      {quickActions.length > 0 && (
        <section className="mt-6 rounded-2xl border border-white/10 bg-surface p-6">
          <p className="font-display text-lg font-semibold text-foreground">
            Accès rapides
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {quickActions.map((action) => (
              
                key={action.href}
                href={action.href}
                className="group flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-foreground transition hover:border-accent-cyan/40 hover:bg-white/5"
              >
                {action.label}
                <Icon
                  name="arrow"
                  size={16}
                  className="text-muted transition group-hover:translate-x-1 group-hover:text-accent-cyan"
                />
              </a>
            ))}
          </div>
        </section>
      )}

      {(role === "DIRECTOR" || role === "ACCOUNTANT") && overdueFees.length > 0 && (
        <section className="mt-6">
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
                  <p className="font-mono text-xs text-muted">{fee.description}</p>
                </div>
                <p className="font-mono text-accent-amber">
                  {fee.amount.toLocaleString()} FCFA
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
  accent = false,
}: {
  icon: "students" | "classes" | "fees";
  title: string;
  value: number | string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-surface p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-accent-cyan">
          <Icon name={icon} size={18} />
        </div>
        <p className="font-mono text-xs text-muted">{title}</p>
      </div>
      <p
        className={`mt-3 font-display text-3xl font-semibold ${
          accent ? "text-accent-amber" : "text-foreground"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
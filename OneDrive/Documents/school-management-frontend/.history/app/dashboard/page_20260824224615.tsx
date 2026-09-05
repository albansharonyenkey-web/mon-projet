"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Icon } from "@/components/Icon";

type Student = { id: number };
type Classroom = { id: number };
type Fee = { id: number; studentFullName: string; description: string; amount: number };
type QuickAction = { label: string; href: string; roles: string[] };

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
      setStudents(Array.isArray(studentsData) ? studentsData : []);
      if (currentRole === "DIRECTOR" || currentRole === "SECRETARY") {
        const classroomsData = await apiFetch("/api/classrooms");
        setClassrooms(Array.isArray(classroomsData) ? classroomsData : []);
      }
      if (currentRole === "DIRECTOR" || currentRole === "ACCOUNTANT") {
        const overdueData = await apiFetch("/api/fees/overdue");
        setOverdueFees(Array.isArray(overdueData) ? overdueData : []);
      }
    } catch (err) {
      console.error("Erreur de chargement du dashboard", err);
    } finally {
      setLoading(false);
    }
  }
  const quickActions: QuickAction[] = [
    { label: "Ajouter un élève", href: "/dashboard/students", roles: ["DIRECTOR", "SECRETARY"] },
    { label: "Créer une classe", href: "/dashboard/classrooms", roles: ["DIRECTOR"] },
    { label: "Enregistrer un frais", href: "/dashboard/fees", roles: ["DIRECTOR", "ACCOUNTANT"] },
  ];

  const visibleActions = quickActions.filter((action) => (role ? action.roles.includes(role) : false));
  const totalOverdue = overdueFees.reduce((total, fee) => total + Number(fee.amount || 0), 0);

  const roleLabel: Record<string, string> = {
    DIRECTOR: "Directeur",
    SECRETARY: "Secrétaire",
    ACCOUNTANT: "Comptable",
    PARENT: "Parent",
    SUPERVISOR: "Superviseur",
  };

  const currentRoleLabel = role && roleLabel[role] ? roleLabel[role] : "Utilisateur";

  function formatAmount(amount: number) {
    return new Intl.NumberFormat("fr-FR").format(amount);
  }

  function renderQuickAction(action: QuickAction) {
    return (
      <a key={action.href} href={action.href} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent-cyan/40">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent-cyan">
          <span className="text-lg">+</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground
  return (
    <div className="px-5 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-[1400px]">
        <header className="mb-8 border-b border-white/5 pb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-cyan/80">TABLEAU DE BORD</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Bonjour, <span className="text-accent-cyan">{currentRoleLabel}</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Élèves, classes et frais scolaires, centralisés en un seul endroit.
          </p>
        </header>

        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon="students" title="Élèves inscrits" value={loading ? "—" : students.length} />

          {(role === "DIRECTOR" || role === "SECRETARY") && (
            <StatCard icon="classes" title="Classes" value={loading ? "—" : classrooms.length} />
          )}

          {(role === "DIRECTOR" || role === "ACCOUNTANT") && (
            <StatCard icon="fees" title="Frais en retard" value={loading ? "—" : overdueFees.length} accent />
          )}

          {(role === "DIRECTOR" || role === "ACCOUNTANT") && (
            <StatCard icon="fees" title="Montant en retard" value={loading ? "—" : `${formatAmount(totalOverdue)} FCFA`} accent />
          )}
        </section>

        {visibleActions.length > 0 && (
          <section className="mb-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent-cyan/70">ACTIONS RAPIDES</p>
            <h2 className="mt-2 font-display text-xl font-semibold text-foreground">Que souhaitez-vous faire ?</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleActions.map(renderQuickAction)}
            </div>
          </section>
        )}

        {(role === "DIRECTOR" || role === "ACCOUNTANT") && (
          <section className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-surface">
            <div className="flex flex-col gap-3 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-xl font-semibold text-foreground">Frais en retard</h2>
              <a href="/dashboard/fees" className="text-xs font-medium text-accent-cyan transition hover:text-accent-cyan/80">
                Voir tous les frais →
              </a>
            </div>

            {loading ? (
              <div className="p-8 text-center text-sm text-muted">Chargement des données...</div>
            ) : overdueFees.length === 0 ? (
              <div className="p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-accent-cyan">✓</div>
                <p className="mt-4 text-sm font-medium text-foreground">Aucun frais en retard</p>
                <p className="mt-1 text-xs text-muted">Tous les paiements sont à jour.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-white/10 text-left">
                      <th className="px-6 py-4 font-mono text-[10px] uppercase tracking-wider text-muted">Élève</th>
                      <th className="px-6 py-4 font-mono text-[10px] uppercase tracking-wider text-muted">Description</th>
                      <th className="px-6 py-4 text-right font-mono text-[10px] uppercase tracking-wider text-muted">Montant</th>
                    </tr>
                  </thead>
                  <tbody>{overdueFees.slice(0, 8).map(renderFeeRow)}</tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, accent = false }: { icon: "students" | "classes" | "fees"; title: string; value: number | string; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-surface p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted">{title}</p>
          <p className={`mt-3 font-display text-2xl font-semibold ${accent ? "text-accent-amber" : "text-foreground"}`}>{value}</p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 ${accent ? "text-accent-amber" : "text-accent-cyan"}`}>
          <Icon name={icon} size={20} />
        </div>
      </div>
    </div>
  );
}
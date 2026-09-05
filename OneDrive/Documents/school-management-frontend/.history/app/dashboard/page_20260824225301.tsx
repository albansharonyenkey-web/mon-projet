"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Icon } from "@/components/Icon";

type Student = {
  id: number;
};

type Classroom = {
  id: number;
};

type Fee = {
  id: number;
  studentFullName: string;
  description: string;
  amount: number;
};

type QuickAction = {
  label: string;
  href: string;
  roles: string[];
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

      setStudents(
        Array.isArray(studentsData) ? studentsData : []
      );

      if (
        currentRole === "DIRECTOR" ||
        currentRole === "SECRETARY"
      ) {
        const classroomsData = await apiFetch(
          "/api/classrooms"
        );

        setClassrooms(
          Array.isArray(classroomsData)
            ? classroomsData
            : []
        );
      }

      if (
        currentRole === "DIRECTOR" ||
        currentRole === "ACCOUNTANT"
      ) {
        const overdueData = await apiFetch(
          "/api/fees/overdue"
        );

        setOverdueFees(
          Array.isArray(overdueData)
            ? overdueData
            : []
        );
      }
    } catch (err) {
      console.error(
        "Erreur de chargement du dashboard",
        err
      );
    } finally {
      setLoading(false);
    }
  }

  const quickActions: QuickAction[] = [
    {
      label: "Ajouter un élève",
      href: "/dashboard/students",
      roles: ["DIRECTOR", "SECRETARY"],
    },
    {
      label: "Créer une classe",
      href: "/dashboard/classrooms",
      roles: ["DIRECTOR"],
    },
    {
      label: "Enregistrer un frais",
      href: "/dashboard/fees",
      roles: ["DIRECTOR", "ACCOUNTANT"],
    },
  ];

  const visibleActions = quickActions.filter((action) =>
    role
      ? action.roles.includes(role)
      : false
  );

  const totalOverdue = overdueFees.reduce(
    (total, fee) =>
      total + Number(fee.amount || 0),
    0
  );

  const roleLabel: Record<string, string> = {
    DIRECTOR: "Directeur",
    SECRETARY: "Secrétaire",
    ACCOUNTANT: "Comptable",
    PARENT: "Parent",
    SUPERVISOR: "Superviseur",
  };

  const currentRoleLabel =
    role && roleLabel[role]
      ? roleLabel[role]
      : "Utilisateur";

  function formatAmount(amount: number) {
    return new Intl.NumberFormat("fr-FR").format(
      amount
    );
  }

  function renderQuickAction(
    action: QuickAction
  ) {
    return (
      <a
        key={action.href}
        href={action.href}
        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent-amber/40"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent-amber transition group-hover:bg-accent-amber/10">
          <span className="text-lg">
            +
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground transition group-hover:text-accent-amber">
            {action.label}
          </p>

          <p className="mt-1 text-xs text-muted">
            Accéder à cette fonctionnalité
          </p>
        </div>

        <span className="text-lg text-muted transition group-hover:translate-x-1 group-hover:text-accent-amber">
          →
        </span>
      </a>
    );
  }

  function renderFeeRow(fee: Fee) {
    return (
      <tr
        key={fee.id}
        className="border-b border-white/5 transition hover:bg-white/[0.02]"
      >
        <td className="px-6 py-4 text-sm text-foreground">
          {fee.studentFullName}
        </td>

        <td className="px-6 py-4 text-sm text-muted">
          {fee.description}
        </td>

        <td className="px-6 py-4 text-right text-sm font-medium text-accent-amber">
          {formatAmount(
            Number(fee.amount || 0)
          )}{" "}
          FCFA
        </td>
      </tr>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* ================================================= */}
      {/* BACKGROUND                                        */}
      {/* ================================================= */}

      <div className="pointer-events-none fixed inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.08]"
          style={{
            backgroundImage:
              "url('/school-background.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-black/95" />

        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-accent-amber/10 blur-[120px]" />

        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-red-500/10 blur-[120px]" />
      </div>

      {/* ================================================= */}
      {/* CONTENU                                           */}
      {/* ================================================= */}

      <div className="px-5 py-6 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1400px]">

          {/* ================================================= */}
          {/* HEADER                                            */}
          {/* ================================================= */}

          <header className="mb-8 border-b border-white/5 pb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-amber/80">
              TABLEAU DE BORD
            </p>

            <h1 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Bonjour,{" "}
              <span className="text-accent-amber">
                {currentRoleLabel}
              </span>
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              L&apos;excellence et la réussite de vos
              enfants, au cœur de votre gestion
              scolaire.
            </p>
          </header>

          {/* ================================================= */}
          {/* STATISTIQUES                                      */}
          {/* ================================================= */}

          <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              icon="students"
              title="Élèves inscrits"
              value={
                loading
                  ? "—"
                  : students.length
              }
            />

            {(role === "DIRECTOR" ||
              role === "SECRETARY") && (
              <StatCard
                icon="classes"
                title="Classes"
                value={
                  loading
                    ? "—"
                    : classrooms.length
                }
              />
            )}

            {(role === "DIRECTOR" ||
              role === "ACCOUNTANT") && (
              <StatCard
                icon="fees"
                title="Frais en retard"
                value={
                  loading
                    ? "—"
                    : overdueFees.length
                }
                accent
              />
            )}

            {(role === "DIRECTOR" ||
              role === "ACCOUNTANT") && (
              <StatCard
                icon="fees"
                title="Montant en retard"
                value={
                  loading
                    ? "—"
                    : `${formatAmount(
                        totalOverdue
                      )} FCFA`
                }
                accent
              />
            )}

          </section>

          {/* ================================================= */}
          {/* ACTIONS RAPIDES                                   */}
          {/* ================================================= */}

          {visibleActions.length > 0 && (
            <section className="mb-8">

              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent-amber/70">
                ACTIONS RAPIDES
              </p>

              <h2 className="mt-2 font-display text-xl font-semibold text-foreground">
                Que souhaitez-vous faire ?
              </h2>

              <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {visibleActions.map(
                  renderQuickAction
                )}
              </div>

            </section>
          )}

          {/* ================================================= */}
          {/* FRAIS EN RETARD                                   */}
          {/* ================================================= */}

          {(role === "DIRECTOR" ||
            role === "ACCOUNTANT") && (
            <section className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-surface">

              <div className="flex flex-col gap-3 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent-amber/70">
                    PAIEMENTS
                  </p>

                  <h2 className="mt-2 font-display text-xl font-semibold text-foreground">
                    Frais en retard
                  </h2>
                </div>

                <a
                  href="/dashboard/fees"
                  className="text-xs font-medium text-accent-amber transition hover:text-accent-amber/80"
                >
                  Voir tous les frais →
                </a>

              </div>

              {loading ? (
                <div className="p-8 text-center text-sm text-muted">
                  Chargement des données...
                </div>
              ) : overdueFees.length === 0 ? (
                <div className="p-8 text-center">

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-accent-amber">
                    ✓
                  </div>

                  <p className="mt-4 text-sm font-medium text-foreground">
                    Aucun frais en retard
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    Tous les paiements sont à jour.
                  </p>

                </div>
              ) : (
                <div className="overflow-x-auto">

                  <table className="w-full min-w-[600px]">

                    <thead>
                      <tr className="border-b border-white/10 text-left">

                        <th className="px-6 py-4 font-mono text-[10px] uppercase tracking-wider text-muted">
                          Élève
                        </th>

                        <th className="px-6 py-4 font-mono text-[10px] uppercase tracking-wider text-muted">
                          Description
                        </th>

                        <th className="px-6 py-4 text-right font-mono text-[10px] uppercase tracking-wider text-muted">
                          Montant
                        </th>

                      </tr>
                    </thead>

                    <tbody>
                      {overdueFees
                        .slice(0, 8)
                        .map(renderFeeRow)}
                    </tbody>

                  </table>

                </div>
              )}

            </section>
          )}

          {/* ================================================= */}
          {/* INFORMATIONS ALPHA                                */}
          {/* ================================================= */}

          <section className="mb-8 grid gap-4 md:grid-cols-2">

            <div className="rounded-2xl border border-accent-amber/10 bg-surface p-6">

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-amber/10 bg-accent-amber/5 text-accent-amber">
                  A
                </div>

                <div>
                  <h3 className="font-display font-semibold text-foreground">
                    ALPHA
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    Une plateforme moderne pour
                    simplifier la gestion de votre
                    établissement scolaire.
                  </p>
                </div>

              </div>

            </div>

            <div className="rounded-2xl border border-red-500/10 bg-surface p-6">

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/10 bg-red-500/5 text-red-400">
                  +
                </div>

                <div>
                  <h3 className="font-display font-semibold text-foreground">
                    L&apos;excellence et la réussite
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    Centralisez les informations
                    importantes de votre établissement
                    dans un espace sécurisé et moderne.
                  </p>
                </div>

              </div>

            </div>

          </section>

          {/* ================================================= */}
          {/* FOOTER                                            */}
          {/* ================================================= */}

          <footer className="border-t border-white/5 py-6 text-center">

            <p className="font-display text-sm font-semibold tracking-[0.25em] text-accent-amber">
              ALPHA
            </p>

            <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-muted">
              L&apos;excellence et la réussite de vos enfants
            </p>

          </footer>

        </div>
      </div>
    </div>
  );
}

/* ========================================================= */
/* STAT CARD                                                  */
/* ========================================================= */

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
    <div className="rounded-2xl border border-white/10 bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent-amber/20">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-xs text-muted">
            {title}
          </p>

          <p
            className={`mt-3 font-display text-2xl font-semibold ${
              accent
                ? "text-accent-amber"
                : "text-foreground"
            }`}
          >
            {value}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 ${
            accent
              ? "text-accent-amber"
              : "text-accent-cyan"
          }`}
        >
          <Icon
            name={icon}
            size={20}
          />
        </div>

      </div>

    </div>
  );
}
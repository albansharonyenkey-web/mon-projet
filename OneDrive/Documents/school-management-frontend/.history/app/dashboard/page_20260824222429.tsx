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
      setStudents(Array.isArray(studentsData) ? studentsData : []);

      if (
        currentRole === "DIRECTOR" ||
        currentRole === "SECRETARY"
      ) {
        const classroomsData = await apiFetch("/api/classrooms");

        setClassrooms(
          Array.isArray(classroomsData) ? classroomsData : []
        );
      }

      if (
        currentRole === "DIRECTOR" ||
        currentRole === "ACCOUNTANT"
      ) {
        const overdueData = await apiFetch("/api/fees/overdue");

        setOverdueFees(
          Array.isArray(overdueData) ? overdueData : []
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
    role ? action.roles.includes(role) : false
  );

  const totalOverdue = overdueFees.reduce(
    (total, fee) => total + Number(fee.amount || 0),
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
    role && roleLabel[role] ? roleLabel[role] : "Utilisateur";

  function formatAmount(amount: number) {
    return new Intl.NumberFormat("fr-FR").format(amount);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080a11] text-white">
      {/* ===================================================== */}
      {/* BACKGROUND                                            */}
      {/* ===================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[#080a11]" />

        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.10]"
          style={{
            backgroundImage: "url('/school-background.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#080a11]/95 via-[#0b0e17]/90 to-[#120b0b]/95" />

        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-yellow-500/10 blur-[140px]" />

        <div className="absolute -right-40 top-[25%] h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[150px]" />

        <div className="absolute bottom-0 left-[35%] h-[400px] w-[400px] rounded-full bg-yellow-600/5 blur-[140px]" />
      </div>

      {/* ===================================================== */}
      {/* CONTENU                                               */}
      {/* ===================================================== */}

      <div className="mx-auto w-full max-w-[1600px] px-5 py-6 sm:px-8 lg:px-10">
        {/* =================================================== */}
        {/* HEADER                                               */}
        {/* =================================================== */}

        <header className="mb-8 flex flex-col gap-5 border-b border-white/5 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-1 w-10 rounded-full bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]" />

              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-yellow-400/80">
                ALPHA
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Bonjour,{" "}
              <span className="text-yellow-400">
                {currentRoleLabel}
              </span>
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-400">
              L'excellence et la réussite de vos enfants,
              au cœur de votre gestion scolaire.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-yellow-500/10 bg-white/[0.03] px-5 py-3 backdrop-blur-xl">
              <p className="text-[9px] uppercase tracking-[0.2em] text-gray-500">
                Votre espace
              </p>

              <p className="mt-1 text-sm font-medium text-yellow-400">
                {currentRoleLabel}
              </p>
            </div>
          </div>
        </header>

        {/* =================================================== */}
        {/* MESSAGE DE BIENVENUE                                */}
        {/* =================================================== */}

        <section className="relative mb-8 overflow-hidden rounded-3xl border border-yellow-500/10 bg-gradient-to-br from-yellow-500/[0.07] via-white/[0.02] to-red-500/[0.04] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-yellow-400/10 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-red-500/5 blur-[90px]" />

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex rounded-full border border-yellow-500/20 bg-yellow-500/5 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-yellow-400">
              Tableau de bord
            </span>

            <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
              Bienvenue sur ALPHA
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Gérez facilement les élèves, les classes,
              les paiements et les différents aspects de
              votre établissement depuis un espace unique.
            </p>
          </div>
        </section>

        {/* =================================================== */}
        {/* STATISTIQUES                                         */}
        {/* =================================================== */}

        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Élèves */}
          <div className="group relative overflow-hidden rounded-2xl border border-yellow-500/10 bg-white/[0.025] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-yellow-500/20">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-yellow-500/10 blur-[50px]" />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500">
                  Élèves inscrits
                </p>

                <p className="mt-3 text-3xl font-semibold text-white">
                  {loading ? "—" : students.length}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-500/10 bg-yellow-500/5 text-yellow-400">
                <Icon name="students" size={21} />
              </div>
            </div>

            <div className="mt-5 h-px bg-gradient-to-r from-yellow-500/30 to-transparent" />
          </div>

          {/* Classes */}
          <div className="group relative overflow-hidden rounded-2xl border border-yellow-500/10 bg-white/[0.025] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-yellow-500/20">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-yellow-500/10 blur-[50px]" />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500">
                  Classes
                </p>

                <p className="mt-3 text-3xl font-semibold text-white">
                  {loading ? "—" : classrooms.length}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-500/10 bg-yellow-500/5 text-yellow-400">
                <Icon name="classes" size={21} />
              </div>
            </div>

            <div className="mt-5 h-px bg-gradient-to-r from-yellow-500/30 to-transparent" />
          </div>

          {/* Frais en retard */}
          <div className="group relative overflow-hidden rounded-2xl border border-red-500/10 bg-white/[0.025] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-red-500/20">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-red-500/10 blur-[50px]" />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500">
                  Frais en retard
                </p>

                <p className="mt-3 text-3xl font-semibold text-white">
                  {loading ? "—" : overdueFees.length}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/10 bg-red-500/5 text-red-400">
                <Icon name="fees" size={21} />
              </div>
            </div>

            <div className="mt-5 h-px bg-gradient-to-r from-red-500/30 to-transparent" />
          </div>

          {/* Montant */}
          <div className="group relative overflow-hidden rounded-2xl border border-yellow-500/10 bg-white/[0.025] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-yellow-500/20">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-yellow-500/10 blur-[50px]" />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500">
                  Montant en retard
                </p>

                <p className="mt-3 text-2xl font-semibold text-white">
                  {loading
                    ? "—"
                    : `${formatAmount(totalOverdue)} FCFA`}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-500/10 bg-yellow-500/5 text-yellow-400">
                <Icon name="fees" size={21} />
              </div>
            </div>

            <div className="mt-5 h-px bg-gradient-to-r from-yellow-500/30 to-transparent" />
          </div>
        </section>

        {/* =================================================== */}
        {/* ACTIONS RAPIDES                                      */}
        {/* =================================================== */}

        {visibleActions.length > 0 && (
          <section className="mb-8">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-yellow-400/70">
                  Actions rapides
                </p>

                <h2 className="mt-2 text-xl font-semibold text-white">
                  Que souhaitez-vous faire ?
                </h2>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleActions.map((action) => (
                <a
                  key={action.href}
                  href={action.href}
                  className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.025] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500/20 hover:bg-yellow-500/[0.03]"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-yellow-400/5 blur-[50px] transition group-hover:bg-yellow-400/10" />

                  <div className="relative flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-yellow-500/10 bg-yellow-500/5 text-yellow-400 transition duration-300 group-hover:border-yellow-500/20 group-hover:bg-yellow-500/10">
                      <span className="text-lg">+</span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-white transition group-hover:text-yellow-400">
                        {action.label}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Accéder à cette fonctionnalité
                      </p>
                    </div>

                    <span className="text-lg text-gray-600 transition group-hover:translate-x-1 group-hover:text-yellow-400">
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* =================================================== */}
        {/* FRAIS EN RETARD                                      */}
        {/* =================================================== */}

        {(role === "DIRECTOR" || role === "ACCOUNTANT") && (
          <section className="mb-8 overflow-hidden rounded-2xl border border-white/5 bg-white/[0.025] backdrop-blur-xl">
            <div className="flex flex-col gap-3 border-b border-white/5 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-red-400/70">
                  Paiements
                </p>

                <h2 className="mt-2 text-xl font-semibold text-white">
                  Frais en retard
                </h2>
              </div>

              <a
                href="/dashboard/fees"
                className="text-xs font-medium text-yellow-400 transition hover:text-yellow-300"
              >
                Voir tous les frais →
              </a>
            </div>

            {loading ? (
              <div className="p-8 text-center text-sm text-gray-500">
                Chargement des données...
              </div>
            ) : overdueFees.length === 0 ? (
              <div className="p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-yellow-500/10 bg-yellow-500/5 text-yellow-400">
                  ✓
                </div>

                <p className="mt-4 text-sm font-medium text-white">
                  Aucun frais en retard
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Tous les paiements sont à jour.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-white/5 text-left">
                      <th className="px-6 py-4 text-[10px] font-medium uppercase tracking-wider text-gray-500">
                        Élève
                      </th>

                      <th className="px-6 py-4 text-[10px] font-medium uppercase tracking-wider text-gray-500">
                        Description
                      </th>

                      <th className="px-6 py-4 text-right text-[10px] font-medium uppercase tracking-wider text-gray-500">
                        Montant
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {overdueFees.slice(0, 8).map((fee) => (
                      <tr
                        key={fee.id}
                        className="border-b border-white/[0.03] transition hover:bg-white/[0.02]"
                      >
                        <td className="px-6 py-4 text-sm text-white">
                          {fee.studentFullName}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-400">
                          {fee.description}
                        </td>

                        <td className="px-6 py-4 text-right text-sm font-medium text-red-400">
                          {formatAmount(Number(fee.amount))} FCFA
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* =================================================== */}
        {/* INFORMATIONS                                         */}
        {/* =================================================== */}

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-yellow-500/10 bg-gradient-to-br from-yellow-500/[0.05] to-transparent p-6 backdrop-blur-xl">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-yellow-500/10 bg-yellow-500/5 text-yellow-400">
                <span className="font-serif text-lg font-bold">
                  A
                </span>
              </div>

              <div>
                <h3 className="font-medium text-white">
                  ALPHA
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Une plateforme pensée pour simplifier
                  la gestion de votre établissement et
                  accompagner la réussite de vos élèves.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-red-500/10 bg-gradient-to-br from-red-500/[0.04] to-transparent p-6 backdrop-blur-xl">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/10 bg-red-500/5 text-red-400">
                <span className="text-lg">+</span>
              </div>

              <div>
                <h3 className="font-medium text-white">
                  L'excellence et la réussite
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Centralisez les informations importantes
                  de votre établissement dans un espace
                  moderne, sécurisé et accessible.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================== */}
        {/* FOOTER                                               */}
        {/* =================================================== */}

        <footer className="mt-10 border-t border-white/5 py-6 text-center">
          <p className="font-serif text-sm font-semibold tracking-[0.2em] text-yellow-400">
            ALPHA
          </p>

          <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-gray-600">
            L'excellence et la réussite de vos enfants
          </p>
        </footer>
      </div>
    </main>
  );
}
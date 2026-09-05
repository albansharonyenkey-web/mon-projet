"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getToken,
  getRole,
  logout,
} from "@/lib/auth";

export default function DashboardPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const token = getToken();

    // Aucun token → retour à la connexion
    if (!token) {
      router.replace("/login");
      return;
    }

    // Récupérer le rôle
    setRole(getRole());

    setLoading(false);
  }, [router]);

  /**
   * Déconnexion complète
   */
  function handleLogout() {
    // Supprime le token de localStorage
    // et de sessionStorage
    logout();

    // Retour à la page de connexion
    router.replace("/login");
  }

  // Pendant la vérification de la session
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-accent-cyan/20 border-t-accent-cyan" />

          <p className="mt-4 text-sm text-muted">
            Vérification de votre session...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* ================= HEADER ================= */}

      <header className="border-b border-white/10 bg-surface/80 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* LOGO */}

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-cyan/20 bg-accent-cyan/10">

              <span className="font-display text-lg font-bold text-accent-cyan">
                A
              </span>

            </div>

            <div>
              <h1 className="font-display text-lg font-bold tracking-wide">
                ALPHA
              </h1>

              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                Gestion scolaire
              </p>
            </div>

          </div>

          {/* ================= DROITE ================= */}

          <div className="flex items-center gap-4">

            {/* ROLE */}

            {role && (
              <span className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-muted sm:block">
                {role}
              </span>
            )}

            {/* DECONNEXION */}

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2.5 text-sm font-medium text-red-400 transition-all duration-300 hover:border-red-500/40 hover:bg-red-500/20"
            >
              Déconnexion
            </button>

          </div>

        </div>

      </header>

      {/* ================= CONTENU ================= */}

      <section className="relative overflow-hidden">

        {/* GLOW CYAN */}

        <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-accent-cyan/10 blur-[130px]" />

        {/* GLOW VIOLET */}

        <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-accent-violet/10 blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">

          {/* ================= BIENVENUE ================= */}

          <div className="mb-10">

            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-cyan">
              Espace sécurisé
            </p>

            <h2 className="mt-3 font-display text-4xl font-bold">
              Bienvenue sur ALPHA
            </h2>

            <p className="mt-3 max-w-2xl text-muted">
              Gérez votre établissement scolaire depuis une
              plateforme moderne, centralisée et sécurisée.
            </p>

          </div>

          {/* ================= CARTES ================= */}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* ETUDIANTS */}

            <div className="rounded-2xl border border-white/10 bg-surface/70 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-accent-cyan/30">

              <p className="font-mono text-xs text-muted">
                ÉTUDIANTS
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Gestion des étudiants
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted">
                Consultez et gérez les informations des étudiants
                de votre établissement.
              </p>

            </div>

            {/* CLASSES */}

            <div className="rounded-2xl border border-white/10 bg-surface/70 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-accent-violet/30">

              <p className="font-mono text-xs text-muted">
                CLASSES
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Gestion des classes
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted">
                Organisez vos classes, vos niveaux et vos groupes
                scolaires.
              </p>

            </div>

            {/* PAIEMENTS */}

            <div className="rounded-2xl border border-white/10 bg-surface/70 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-accent-cyan/30">

              <p className="font-mono text-xs text-muted">
                PAIEMENTS
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Suivi des paiements
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted">
                Suivez les frais scolaires et l'état des paiements.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
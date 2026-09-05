"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  function handleDiscover() {
    const remembered = localStorage.getItem("alpha_remembered");
    const token = localStorage.getItem("token");

    if (remembered === "true" && token) {
      router.push("/dashboard");
      return;
    }

    const hasVisited = localStorage.getItem("alpha_has_visited");

    if (!hasVisited) {
      localStorage.setItem("alpha_has_visited", "true");
      router.push("/register");
      return;
    }

    router.push("/login");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">

      {/* ================= GLOW CYAN ================= */}

      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-accent-cyan/10 blur-[140px]" />

      {/* ================= GLOW VIOLET ================= */}

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent-violet/10 blur-[140px]" />

      {/* ================= CENTRE ================= */}

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-12">

        <div className="w-full max-w-5xl">

          {/* ================= CARD ================= */}

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface/80 p-8 shadow-2xl backdrop-blur-xl sm:p-12 lg:p-16">

            {/* Décor */}

            <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-accent-cyan/10 blur-3xl" />

            <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-accent-violet/10 blur-3xl" />

            {/* ================= CONTENU ================= */}

            <div className="relative z-10 flex flex-col items-center text-center">

              {/* LOGO */}

              <div className="relative mb-8 h-[220px] w-[220px] sm:h-[260px] sm:w-[260px]">

                <Image
                  src="/alpha-logo.png"
                  alt="Logo ALPHA"
                  fill
                  priority
                  sizes="260px"
                  className="object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.18)]"
                />

              </div>

              {/* NOM */}

              <h1 className="font-display text-5xl font-black tracking-[0.2em] text-foreground sm:text-6xl lg:text-7xl">
                ALPHA
              </h1>

              {/* LIGNE */}

              <div className="mt-5 h-px w-24 bg-accent-cyan shadow-[0_0_15px_rgba(34,211,238,0.6)]" />

              {/* SOUS-TITRE */}

              <p className="mt-5 font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan sm:text-sm">
                Gestion scolaire nouvelle génération
              </p>

              {/* DESCRIPTION */}

              <p className="mt-7 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                Une plateforme moderne et sécurisée pour gérer
                votre établissement scolaire, vos étudiants,
                vos classes, vos enseignants et vos paiements
                depuis un seul espace.
              </p>

              {/* BOUTON */}

              <button
                type="button"
                onClick={handleDiscover}
                className="group mt-10 rounded-full bg-accent-cyan px-10 py-4 font-medium text-background shadow-lg shadow-accent-cyan/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-accent-cyan/40"
              >
                <span className="flex items-center gap-3">
                  Découvrir la plateforme

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </button>

              {/* PETITE INFO */}

              <p className="mt-6 text-xs text-muted/60">
                Une expérience pensée pour simplifier la gestion scolaire.
              </p>

            </div>
          </div>

          {/* FOOTER */}

          <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted/40">
            ALPHA — L'excellence et la réussite de vos enfants
          </p>

        </div>
      </div>
    </main>
  );
}
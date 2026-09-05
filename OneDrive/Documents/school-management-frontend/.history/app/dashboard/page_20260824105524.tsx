"use client";

import { useEffect, useState } from "react";

type StatCardProps = {
  title: string;
  value: string;
  description: string;
};

function StatCard({ title, value, description }: StatCardProps) {
  return (
    <div
      className="
        group
        rounded-2xl
        border
        border-white/10
        bg-white/[0.035]
        p-5
        backdrop-blur-xl
        transition
        duration-300
        hover:-translate-y-1
        hover:border-[#D4AF37]/30
        hover:bg-white/[0.055]
      "
    >
      <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
        {title}
      </p>

      <p className="mt-3 text-3xl font-bold text-white">
        {value}
      </p>

      <p className="mt-2 text-xs text-gray-500">
        {description}
      </p>
    </div>
  );
}

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userName, setUserName] = useState("Administrateur");

  useEffect(() => {
    const savedName = localStorage.getItem("userName");

    if (savedName) {
      setUserName(savedName);
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("rememberMe");

    window.location.href = "/login";
  }

  return (
    <main className="min-h-screen bg-[#050914] text-white">

      {/* ========================================= */}
      {/* BACKGROUND */}
      {/* ========================================= */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <div
          className="
            absolute
            -left-64
            -top-64
            h-[600px]
            w-[600px]
            rounded-full
            bg-[#D4AF37]/8
            blur-[160px]
          "
        />

        <div
          className="
            absolute
            -bottom-64
            -right-64
            h-[600px]
            w-[600px]
            rounded-full
            bg-[#D4AF37]/6
            blur-[160px]
          "
        />

      </div>

      {/* ========================================= */}
      {/* MOBILE OVERLAY */}
      {/* ========================================= */}

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setSidebarOpen(false)}
          className="
            fixed
            inset-0
            z-40
            bg-black/60
            backdrop-blur-sm
            lg:hidden
          "
        />
      )}

      {/* ========================================= */}
      {/* SIDEBAR */}
      {/* ========================================= */}

      <aside
        className={`
          fixed
          inset-y-0
          left-0
          z-50
          flex
          w-72
          flex-col
          border-r
          border-white/10
          bg-[#070b16]/95
          px-5
          py-6
          backdrop-blur-2xl
          transition-transform
          duration-300
          lg:translate-x-0
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* LOGO */}

        <div className="flex items-center justify-between">

          <button
            type="button"
            onClick={() => {
              window.location.href = "/dashboard";
            }}
            className="group flex items-center gap-3"
          >

            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                border
                border-[#D4AF37]/20
                bg-[#D4AF37]/10
                shadow-[0_0_25px_rgba(212,175,55,0.08)]
              "
            >
              <span
                className="
                  font-serif
                  text-xl
                  font-black
                  italic
                  text-[#F5D76E]
                "
              >
                A
              </span>
            </div>

            <div className="text-left">

              <p
                className="
                  font-serif
                  text-xl
                  font-black
                  italic
                  tracking-[0.15em]
                  text-[#F5D76E]
                "
              >
                ALPHA
              </p>

              <p className="text-[8px] uppercase tracking-[0.2em] text-gray-600">
                Excellence scolaire
              </p>

            </div>

          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="
              rounded-lg
              p-2
              text-gray-500
              hover:bg-white/5
              hover:text-white
              lg:hidden
            "
          >
            ×
          </button>

        </div>

        {/* NAVIGATION */}

        <nav className="mt-10 flex-1">

          <p
            className="
              mb-4
              px-3
              text-[9px]
              uppercase
              tracking-[0.25em]
              text-gray-600
            "
          >
            Navigation
          </p>

          <div className="space-y-2">

            <SidebarItem
              label="Tableau de bord"
              active
              onClick={() => {
                window.location.href = "/dashboard";
              }}
            />

            <SidebarItem
              label="Élèves"
              onClick={() => {
                window.location.href = "/students";
              }}
            />

            <SidebarItem
              label="Enseignants"
              onClick={() => {
                window.location.href = "/teachers";
              }}
            />

            <SidebarItem
              label="Classes"
              onClick={() => {
                window.location.href = "/classrooms";
              }}
            />

            <SidebarItem
              label="Paiements"
              onClick={() => {
                window.location.href = "/payments";
              }}
            />

          </div>

          <p
            className="
              mb-4
              mt-10
              px-3
              text-[9px]
              uppercase
              tracking-[0.25em]
              text-gray-600
            "
          >
            Administration
          </p>

          <div className="space-y-2">

            <SidebarItem
              label="Utilisateurs"
              onClick={() => {
                window.location.href = "/users";
              }}
            />

            <SidebarItem
              label="Paramètres"
              onClick={() => {
                window.location.href = "/settings";
              }}
            />

          </div>

        </nav>

        {/* UTILISATEUR */}

        <div
          className="
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            p-4
          "
        >

          <p className="text-[9px] uppercase tracking-[0.2em] text-gray-600">
            Session
          </p>

          <p className="mt-2 truncate text-sm font-medium text-white">
            {userName}
          </p>

          <button
            type="button"
            onClick={handleLogout}
            className="
              mt-3
              text-xs
              text-gray-500
              transition
              hover:text-[#D4AF37]
            "
          >
            Se déconnecter
          </button>

        </div>

      </aside>

      {/* ========================================= */}
      {/* CONTENU */}
      {/* ========================================= */}

      <div className="relative min-h-screen lg:pl-72">

        {/* HEADER */}

        <header
          className="
            sticky
            top-0
            z-30
            border-b
            border-white/10
            bg-[#050914]/80
            px-5
            py-4
            backdrop-blur-2xl
            sm:px-8
          "
        >

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="
                  rounded-xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-2.5
                  text-gray-400
                  hover:text-white
                  lg:hidden
                "
              >
                ☰
              </button>

              <div>

                <p className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37]">
                  ALPHA
                </p>

                <h1 className="mt-1 text-xl font-semibold sm:text-2xl">
                  Tableau de bord
                </h1>

              </div>

            </div>

            <div className="hidden text-right sm:block">

              <p className="text-xs text-gray-500">
                Bienvenue,
              </p>

              <p className="text-sm font-medium text-white">
                {userName}
              </p>

            </div>

          </div>

        </header>

        {/* ========================================= */}
        {/* MAIN */}
        {/* ========================================= */}

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

          {/* INTRODUCTION */}

          <section
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-[#D4AF37]/15
              bg-gradient-to-br
              from-[#D4AF37]/10
              via-white/[0.025]
              to-transparent
              p-6
              sm:p-8
            "
          >

            <div
              className="
                pointer-events-none
                absolute
                -right-24
                -top-24
                h-64
                w-64
                rounded-full
                bg-[#D4AF37]/10
                blur-[100px]
              "
            />

            <div className="relative">

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  text-[#D4AF37]
                "
              >
                L'excellence et la réussite
              </p>

              <h2
                className="
                  mt-3
                  max-w-2xl
                  text-2xl
                  font-bold
                  leading-tight
                  sm:text-4xl
                "
              >
                Gérez votre établissement
                <span className="text-[#F5D76E]">
                  {" "}simplement.
                </span>
              </h2>

              <p
                className="
                  mt-3
                  max-w-2xl
                  text-sm
                  leading-6
                  text-gray-400
                "
              >
                Retrouvez toutes les informations importantes
                de votre établissement depuis un seul espace.
              </p>

            </div>

          </section>

          {/* ========================================= */}
          {/* STATISTIQUES */}
          {/* ========================================= */}

          <section className="mt-8">

            <div className="mb-5">

              <p className="text-[10px] uppercase tracking-[0.25em] text-gray-600">
                Vue générale
              </p>

              <h2 className="mt-1 text-lg font-semibold">
                Aperçu de l'établissement
              </h2>

            </div>

            <div
              className="
                grid
                gap-4
                sm:grid-cols-2
                xl:grid-cols-4
              "
            >

              <StatCard
                title="Élèves"
                value="0"
                description="Élèves enregistrés"
              />

              <StatCard
                title="Enseignants"
                value="0"
                description="Enseignants actifs"
              />

              <StatCard
                title="Classes"
                value="0"
                description="Classes disponibles"
              />

              <StatCard
                title="Paiements"
                value="0 FCFA"
                description="Paiements enregistrés"
              />

            </div>

          </section>

          {/* ========================================= */}
          {/* CONTENU */}
          {/* ========================================= */}

          <section
            className="
              mt-8
              grid
              gap-5
              lg:grid-cols-3
            "
          >

            {/* ACTIVITÉS */}

            <div
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/[0.03]
                p-6
                backdrop-blur-xl
                lg:col-span-2
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[9px] uppercase tracking-[0.25em] text-gray-600">
                    Activité
                  </p>

                  <h2 className="mt-1 text-lg font-semibold">
                    Activités récentes
                  </h2>

                </div>

                <span
                  className="
                    rounded-full
                    border
                    border-[#D4AF37]/20
                    bg-[#D4AF37]/10
                    px-3
                    py-1
                    text-[9px]
                    uppercase
                    tracking-wider
                    text-[#D4AF37]
                  "
                >
                  Aujourd'hui
                </span>

              </div>

              <div className="mt-6">

                <EmptyState
                  title="Aucune activité"
                  description="Les activités récentes apparaîtront ici."
                />

              </div>

            </div>

            {/* ACCÈS RAPIDES */}

            <div
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/[0.03]
                p-6
                backdrop-blur-xl
              "
            >

              <p className="text-[9px] uppercase tracking-[0.25em] text-gray-600">
                Actions
              </p>

              <h2 className="mt-1 text-lg font-semibold">
                Accès rapides
              </h2>

              <div className="mt-5 space-y-3">

                <QuickAction
                  title="Ajouter un élève"
                  onClick={() => {
                    window.location.href = "/students";
                  }}
                />

                <QuickAction
                  title="Ajouter un enseignant"
                  onClick={() => {
                    window.location.href = "/teachers";
                  }}
                />

                <QuickAction
                  title="Créer une classe"
                  onClick={() => {
                    window.location.href = "/classrooms";
                  }}
                />

                <QuickAction
                  title="Enregistrer un paiement"
                  onClick={() => {
                    window.location.href = "/payments";
                  }}
                />

              </div>

            </div>

          </section>

          {/* ========================================= */}
          {/* FOOTER */}
          {/* ========================================= */}

          <footer className="mt-12 pb-5 text-center">

            <p
              className="
                font-serif
                text-sm
                font-black
                italic
                tracking-[0.15em]
                text-[#D4AF37]
              "
            >
              ALPHA
            </p>

            <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-gray-700">
              L'excellence et la réussite de vos enfants
            </p>

          </footer>

        </div>

      </div>

    </main>
  );
}


/* ========================================================= */
/* SIDEBAR ITEM                                              */
/* ========================================================= */

function SidebarItem({
  label,
  active = false,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group
        flex
        w-full
        items-center
        gap-3
        rounded-xl
        px-3
        py-3
        text-left
        text-sm
        transition
        duration-300
        ${
          active
            ? "border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#F5D76E]"
            : "text-gray-500 hover:bg-white/[0.04] hover:text-white"
        }
      `}
    >

      <span
        className={`
          h-1.5
          w-1.5
          rounded-full
          transition
          ${
            active
              ? "bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.8)]"
              : "bg-gray-700 group-hover:bg-[#D4AF37]"
          }
        `}
      />

      {label}

    </button>
  );
}


/* ========================================================= */
/* QUICK ACTION                                               */
/* ========================================================= */

function QuickAction({
  title,
  onClick,
}: {
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        flex
        w-full
        items-center
        justify-between
        rounded-xl
        border
        border-white/5
        bg-white/[0.025]
        px-4
        py-3
        text-left
        text-xs
        text-gray-400
        transition
        duration-300
        hover:border-[#D4AF37]/20
        hover:bg-[#D4AF37]/5
        hover:text-white
      "
    >

      <span>{title}</span>

      <span className="text-[#D4AF37]">
        →
      </span>

    </button>
  );
}


/* ========================================================= */
/* EMPTY STATE                                                */
/* ========================================================= */

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div
      className="
        flex
        min-h-40
        flex-col
        items-center
        justify-center
        rounded-2xl
        border
        border-dashed
        border-white/10
        bg-white/[0.015]
        px-5
        text-center
      "
    >

      <div
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-full
          border
          border-[#D4AF37]/20
          bg-[#D4AF37]/5
          text-[#D4AF37]
        "
      >
        A
      </div>

      <p className="mt-3 text-sm font-medium text-gray-300">
        {title}
      </p>

      <p className="mt-1 text-xs text-gray-600">
        {description}
      </p>

    </div>
  );
}
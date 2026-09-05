"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type MenuItem = {
  label: string;
  description: string;
};

const menuItems: MenuItem[] = [
  {
    label: "Vue d'ensemble",
    description: "Tableau de bord",
  },
  {
    label: "Élèves",
    description: "Gestion des élèves",
  },
  {
    label: "Enseignants",
    description: "Personnel enseignant",
  },
  {
    label: "Classes",
    description: "Organisation des classes",
  },
  {
    label: "Paiements",
    description: "Suivi financier",
  },
];

export default function DashboardPage() {
  const [activeMenu, setActiveMenu] = useState("Vue d'ensemble");
  const [userRole, setUserRole] = useState("Utilisateur");
  const [userName, setUserName] = useState("Utilisateur");

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role) {
      setUserRole(role);
    }

    const storedName = localStorage.getItem("name");

    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");

    window.location.href = "/login";
  }

  function handleMenuClick(label: string) {
    setActiveMenu(label);
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#05070b] text-white">

      {/* ========================================================= */}
      {/* BACKGROUND DE L'ÉCOLE ALPHA                              */}
      {/* ========================================================= */}

      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/alpha-school-bg.jfif')",
          backgroundPosition: "center center",
        }}
      />

      {/* ========================================================= */}
      {/* OVERLAY SOMBRE                                           */}
      {/* ========================================================= */}

      <div className="pointer-events-none fixed inset-0 z-[1] bg-[#05070b]/85" />

      {/* ========================================================= */}
      {/* TEINTE OR                                                */}
      {/* ========================================================= */}

      <div className="pointer-events-none fixed inset-0 z-[2] bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-[#D21034]/10" />

      {/* ========================================================= */}
      {/* GLOW OR                                                  */}
      {/* ========================================================= */}

      <div className="pointer-events-none fixed -left-40 top-20 z-[2] h-[420px] w-[420px] rounded-full bg-[#D4AF37]/10 blur-[130px]" />

      {/* ========================================================= */}
      {/* GLOW ROUGE                                               */}
      {/* ========================================================= */}

      <div className="pointer-events-none fixed -right-40 bottom-0 z-[2] h-[420px] w-[420px] rounded-full bg-[#D21034]/10 blur-[140px]" />

      {/* ========================================================= */}
      {/* LAYOUT PRINCIPAL                                         */}
      {/* ========================================================= */}

      <div className="relative z-10 flex min-h-screen">

        {/* ======================================================= */}
        {/* SIDEBAR                                                 */}
        {/* ======================================================= */}

        <aside
          className="
            fixed
            left-0
            top-0
            z-50
            hidden
            h-screen
            w-[270px]
            flex-col
            border-r
            border-[#D4AF37]/15
            bg-[#070a10]/90
            backdrop-blur-2xl
            lg:flex
          "
        >

          {/* LOGO */}

          <div className="border-b border-white/5 px-6 py-7">

            <div className="flex items-center gap-3">

              <div
                className="
                  relative
                  h-[58px]
                  w-[58px]
                  shrink-0
                  overflow-hidden
                  rounded-full
                  border
                  border-[#D4AF37]/40
                  bg-black/30
                  shadow-[0_0_30px_rgba(212,175,55,0.15)]
                "
              >
                <Image
                  src="/alpha-logo.png"
                  alt="Logo ALPHA"
                  fill
                  priority
                  sizes="58px"
                  className="object-contain"
                />
              </div>

              <div>
                <h1
                  className="
                    font-serif
                    text-xl
                    font-black
                    tracking-[0.18em]
                    text-[#D4AF37]
                  "
                >
                  ALPHA
                </h1>

                <p
                  className="
                    mt-1
                    text-[8px]
                    uppercase
                    tracking-[0.16em]
                    text-gray-500
                  "
                >
                  Excellence & réussite
                </p>
              </div>

            </div>

          </div>

          {/* MENU */}

          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6">

            <p
              className="
                mb-4
                px-3
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-gray-600
              "
            >
              Navigation
            </p>

            <nav className="space-y-2">

              {menuItems.map((item) => {

                const active = activeMenu === item.label;

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleMenuClick(item.label)}
                    className={`
                      group
                      flex
                      w-full
                      items-center
                      gap-3
                      rounded-xl
                      border
                      px-4
                      py-3
                      text-left
                      transition-all
                      duration-300
                      ${
                        active
                          ? "border-[#D4AF37]/30 bg-[#D4AF37]/10 shadow-[0_0_25px_rgba(212,175,55,0.08)]"
                          : "border-transparent hover:border-[#D4AF37]/15 hover:bg-white/[0.03]"
                      }
                    `}
                  >

                    <span
                      className={`
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        border
                        text-xs
                        font-bold
                        ${
                          active
                            ? "border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#D4AF37]"
                            : "border-white/10 bg-white/[0.03] text-gray-500 group-hover:text-[#D4AF37]"
                        }
                      `}
                    >
                      {item.label.charAt(0)}
                    </span>

                    <span className="min-w-0">

                      <span
                        className={`
                          block
                          truncate
                          text-sm
                          font-medium
                          ${
                            active
                              ? "text-[#F5D76E]"
                              : "text-gray-300 group-hover:text-white"
                          }
                        `}
                      >
                        {item.label}
                      </span>

                      <span className="mt-0.5 block truncate text-[10px] text-gray-600">
                        {item.description}
                      </span>

                    </span>

                  </button>
                );
              })}

            </nav>

            {/* PARAMÈTRES */}

            <div className="mt-8">

              <p
                className="
                  mb-4
                  px-3
                  text-[9px]
                  font-semibold
                  uppercase
                  tracking-[0.25em]
                  text-gray-600
                "
              >
                Système
              </p>

              <button
                type="button"
                onClick={() => handleMenuClick("Paramètres")}
                className="
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-transparent
                  px-4
                  py-3
                  text-left
                  transition
                  hover:border-[#D4AF37]/15
                  hover:bg-white/[0.03]
                "
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-xs text-gray-500">
                  P
                </span>

                <span>
                  <span className="block text-sm font-medium text-gray-300">
                    Paramètres
                  </span>

                  <span className="mt-0.5 block text-[10px] text-gray-600">
                    Configuration
                  </span>
                </span>
              </button>

            </div>

          </div>

          {/* PROFIL */}

          <div className="border-t border-white/5 p-4">

            <div
              className="
                mb-3
                rounded-xl
                border
                border-[#D4AF37]/10
                bg-white/[0.025]
                p-3
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-[#D4AF37]
                    to-[#9d7d19]
                    text-sm
                    font-bold
                    text-[#080a0f]
                  "
                >
                  {userName.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">

                  <p className="truncate text-sm font-medium text-white">
                    {userName}
                  </p>

                  <p className="mt-0.5 truncate text-[10px] uppercase tracking-wider text-[#D4AF37]">
                    {userRole}
                  </p>

                </div>

              </div>

            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="
                flex
                w-full
                items-center
                justify-center
                rounded-xl
                border
                border-red-500/15
                bg-red-500/[0.04]
                px-4
                py-2.5
                text-xs
                font-medium
                text-red-400
                transition
                hover:border-red-500/30
                hover:bg-red-500/10
              "
            >
              Se déconnecter
            </button>

          </div>

        </aside>

        {/* ======================================================= */}
        {/* CONTENU                                                  */}
        {/* ======================================================= */}

        <section className="min-w-0 flex-1 lg:ml-[270px]">

          {/* ===================================================== */}
          {/* TOPBAR                                                */}
          {/* ===================================================== */}

          <header
            className="
              sticky
              top-0
              z-40
              border-b
              border-white/5
              bg-[#070a10]/75
              backdrop-blur-2xl
            "
          >

            <div
              className="
                flex
                min-h-[76px]
                items-center
                justify-between
                gap-4
                px-5
                sm:px-8
                lg:px-10
              "
            >

              <div className="min-w-0">

                <p className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37]">
                  ALPHA
                </p>

                <h2 className="mt-1 truncate text-xl font-semibold text-white sm:text-2xl">
                  Bonjour, {userName}
                </h2>

              </div>

              <div className="flex items-center gap-3">

                <div
                  className="
                    hidden
                    rounded-full
                    border
                    border-[#D4AF37]/15
                    bg-white/[0.025]
                    px-4
                    py-2
                    text-[10px]
                    uppercase
                    tracking-wider
                    text-gray-500
                    sm:block
                  "
                >
                  {userRole}
                </div>

                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#D4AF37]/30
                    bg-[#D4AF37]/10
                    font-semibold
                    text-[#D4AF37]
                  "
                >
                  {userName.charAt(0).toUpperCase()}
                </div>

              </div>

            </div>

          </header>

          {/* ===================================================== */}
          {/* MOBILE NAVIGATION                                     */}
          {/* ===================================================== */}

          <div
            className="
              sticky
              top-[76px]
              z-30
              overflow-x-auto
              border-b
              border-white/5
              bg-[#070a10]/85
              backdrop-blur-xl
              lg:hidden
            "
          >

            <div className="flex min-w-max gap-2 px-5 py-3">

              {menuItems.map((item) => {

                const active = activeMenu === item.label;

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleMenuClick(item.label)}
                    className={`
                      whitespace-nowrap
                      rounded-full
                      border
                      px-4
                      py-2
                      text-xs
                      transition
                      ${
                        active
                          ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#F5D76E]"
                          : "border-white/10 bg-white/[0.02] text-gray-500"
                      }
                    `}
                  >
                    {item.label}
                  </button>
                );
              })}

            </div>

          </div>

          {/* ===================================================== */}
          {/* MAIN CONTENT                                          */}
          {/* ===================================================== */}

          <div className="px-5 py-8 sm:px-8 lg:px-10">

            {/* HERO */}

            <section
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-[#D4AF37]/15
                bg-[#080b12]/75
                p-6
                shadow-[0_30px_100px_rgba(0,0,0,0.35)]
                backdrop-blur-xl
                sm:p-8
                lg:p-10
              "
            >

              {/* glow */}

              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[100px]" />

              <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#D21034]/10 blur-[100px]" />

              <div className="relative z-10 max-w-3xl">

                <div className="mb-5 flex items-center gap-3">

                  <div className="h-px w-10 bg-[#D4AF37]" />

                  <p className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]">
                    Tableau de bord
                  </p>

                </div>

                <h1
                  className="
                    font-serif
                    text-3xl
                    font-bold
                    leading-tight
                    text-white
                    sm:text-4xl
                    lg:text-5xl
                  "
                >
                  L'excellence et la réussite
                  <span className="block text-[#D4AF37]">
                    de vos enfants.
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                  Bienvenue dans votre espace ALPHA. Retrouvez rapidement
                  les informations essentielles de votre établissement et
                  gardez une vision claire de votre activité scolaire.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">

                  <button
                    type="button"
                    onClick={() => handleMenuClick("Élèves")}
                    className="
                      rounded-full
                      bg-[#D4AF37]
                      px-6
                      py-3
                      text-sm
                      font-semibold
                      text-[#070a10]
                      shadow-[0_0_30px_rgba(212,175,55,0.18)]
                      transition
                      hover:-translate-y-0.5
                      hover:bg-[#F5D76E]
                    "
                  >
                    Gérer les élèves
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMenuClick("Classes")}
                    className="
                      rounded-full
                      border
                      border-white/10
                      bg-white/[0.03]
                      px-6
                      py-3
                      text-sm
                      font-medium
                      text-gray-300
                      transition
                      hover:border-[#D4AF37]/30
                      hover:bg-[#D4AF37]/5
                      hover:text-[#F5D76E]
                    "
                  >
                    Voir les classes
                  </button>

                </div>

              </div>

            </section>

            {/* =================================================== */}
            {/* STATISTIQUES                                        */}
            {/* =================================================== */}

            <section className="mt-7">

              <div className="mb-4 flex items-end justify-between">

                <div>
                  <p className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37]">
                    Aperçu
                  </p>

                  <h2 className="mt-1 text-xl font-semibold text-white">
                    Activité scolaire
                  </h2>
                </div>

                <span className="hidden text-xs text-gray-600 sm:block">
                  Données générales
                </span>

              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {/* ÉLÈVES */}

                <div
                  className="
                    group
                    rounded-2xl
                    border
                    border-[#D4AF37]/10
                    bg-[#080b12]/75
                    p-5
                    backdrop-blur-xl
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:border-[#D4AF37]/30
                  "
                >

                  <div className="flex items-center justify-between">

                    <span className="text-xs text-gray-500">
                      Élèves
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D4AF37]/10 text-xs font-bold text-[#D4AF37]">
                      E
                    </span>

                  </div>

                  <p className="mt-5 text-3xl font-bold text-white">
                    —
                  </p>

                  <p className="mt-2 text-[10px] text-gray-600">
                    Élèves enregistrés
                  </p>

                </div>

                {/* ENSEIGNANTS */}

                <div
                  className="
                    group
                    rounded-2xl
                    border
                    border-[#D4AF37]/10
                    bg-[#080b12]/75
                    p-5
                    backdrop-blur-xl
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:border-[#D4AF37]/30
                  "
                >

                  <div className="flex items-center justify-between">

                    <span className="text-xs text-gray-500">
                      Enseignants
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D21034]/10 text-xs font-bold text-[#e95b73]">
                      E
                    </span>

                  </div>

                  <p className="mt-5 text-3xl font-bold text-white">
                    —
                  </p>

                  <p className="mt-2 text-[10px] text-gray-600">
                    Personnel enseignant
                  </p>

                </div>

                {/* CLASSES */}

                <div
                  className="
                    group
                    rounded-2xl
                    border
                    border-[#D4AF37]/10
                    bg-[#080b12]/75
                    p-5
                    backdrop-blur-xl
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:border-[#D4AF37]/30
                  "
                >

                  <div className="flex items-center justify-between">

                    <span className="text-xs text-gray-500">
                      Classes
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D4AF37]/10 text-xs font-bold text-[#D4AF37]">
                      C
                    </span>

                  </div>

                  <p className="mt-5 text-3xl font-bold text-white">
                    —
                  </p>

                  <p className="mt-2 text-[10px] text-gray-600">
                    Classes actives
                  </p>

                </div>

                {/* PAIEMENTS */}

                <div
                  className="
                    group
                    rounded-2xl
                    border
                    border-[#D21034]/10
                    bg-[#080b12]/75
                    p-5
                    backdrop-blur-xl
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:border-[#D21034]/30
                  "
                >

                  <div className="flex items-center justify-between">

                    <span className="text-xs text-gray-500">
                      Paiements
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D21034]/10 text-xs font-bold text-[#e95b73]">
                      P
                    </span>

                  </div>

                  <p className="mt-5 text-3xl font-bold text-white">
                    —
                  </p>

                  <p className="mt-2 text-[10px] text-gray-600">
                    Situation financière
                  </p>

                </div>

              </div>

            </section>

            {/* =================================================== */}
            {/* ZONE ACTIVITÉ                                      */}
            {/* =================================================== */}

            <section className="mt-7 grid gap-6 xl:grid-cols-[1.5fr_1fr]">

              {/* ACTIVITÉ */}

              <div
                className="
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/5
                  bg-[#080b12]/75
                  backdrop-blur-xl
                "
              >

                <div className="border-b border-white/5 p-6">

                  <p className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37]">
                    Activité
                  </p>

                  <h2 className="mt-1 text-lg font-semibold text-white">
                    Vue générale
                  </h2>

                </div>

                <div className="p-6">

                  <div className="flex h-[250px] items-end gap-3">

                    {[35, 52, 43, 68, 57, 78, 64, 88, 72, 94, 81, 100].map(
                      (height, index) => (
                        <div
                          key={index}
                          className="group flex h-full flex-1 items-end"
                        >
                          <div
                            className="
                              w-full
                              rounded-t-lg
                              bg-gradient-to-t
                              from-[#8f731e]
                              via-[#D4AF37]
                              to-[#F5D76E]
                              opacity-70
                              transition-all
                              duration-300
                              group-hover:opacity-100
                            "
                            style={{
                              height: `${height}%`,
                            }}
                          />
                        </div>
                      )
                    )}

                  </div>

                  <div className="mt-4 flex justify-between text-[9px] uppercase tracking-wider text-gray-600">
                    <span>Jan</span>
                    <span>Fév</span>
                    <span>Mar</span>
                    <span>Avr</span>
                    <span>Mai</span>
                    <span>Juin</span>
                    <span>Juil</span>
                    <span>Août</span>
                    <span>Sep</span>
                    <span>Oct</span>
                    <span>Nov</span>
                    <span>Déc</span>
                  </div>

                </div>

              </div>

              {/* INFORMATIONS */}

              <div
                className="
                  rounded-2xl
                  border
                  border-[#D4AF37]/10
                  bg-[#080b12]/75
                  p-6
                  backdrop-blur-xl
                "
              >

                <p className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37]">
                  ALPHA
                </p>

                <h2 className="mt-1 text-lg font-semibold text-white">
                  Votre établissement
                </h2>

                <div className="mt-6 space-y-4">

                  <div className="rounded-xl border border-white/5 bg-white/[0.025] p-4">

                    <p className="text-xs text-gray-500">
                      État de la plateforme
                    </p>

                    <div className="mt-3 flex items-center gap-2">

                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />

                      <span className="text-sm text-gray-300">
                        Système opérationnel
                      </span>

                    </div>

                  </div>

                  <div className="rounded-xl border border-white/5 bg-white/[0.025] p-4">

                    <p className="text-xs text-gray-500">
                      Sécurité
                    </p>

                    <p className="mt-2 text-sm text-gray-300">
                      Authentification sécurisée
                    </p>

                  </div>

                  <div className="rounded-xl border border-[#D4AF37]/10 bg-[#D4AF37]/[0.03] p-4">

                    <p className="text-xs text-[#D4AF37]">
                      Signature ALPHA
                    </p>

                    <p className="mt-2 font-serif text-sm italic text-gray-300">
                      L'excellence et la réussite de vos enfants
                    </p>

                  </div>

                </div>

              </div>

            </section>

            {/* =================================================== */}
            {/* FOOTER                                              */}
            {/* =================================================== */}

            <footer className="mt-10 border-t border-white/5 py-6">

              <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

                <div className="flex items-center gap-3">

                  <div className="relative h-9 w-9">

                    <Image
                      src="/alpha-logo.png"
                      alt="Logo ALPHA"
                      fill
                      sizes="36px"
                      className="object-contain"
                    />

                  </div>

                  <div>

                    <p className="font-serif text-sm font-bold tracking-[0.15em] text-[#D4AF37]">
                      ALPHA
                    </p>

                    <p className="text-[9px] text-gray-600">
                      Excellence et réussite
                    </p>

                  </div>

                </div>

                <p className="text-[9px] uppercase tracking-[0.15em] text-gray-600">
                  L'excellence et la réussite de vos enfants
                </p>

              </div>

            </footer>

          </div>

        </section>

      </div>

    </main>
  );
}
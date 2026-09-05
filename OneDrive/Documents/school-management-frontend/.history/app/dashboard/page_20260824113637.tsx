
"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

/* =========================================================
   TYPES
========================================================= */

type IconName =
  | "dashboard"
  | "students"
  | "teachers"
  | "classes"
  | "payments"
  | "users"
  | "settings"
  | "logout"
  | "search"
  | "bell"
  | "menu"
  | "plus"
  | "arrow"
  | "wallet"
  | "activity"
  | "trend"
  | "close";

/* =========================================================
   ICONES SVG
   Aucun package externe nécessaire
========================================================= */

function Icon({
  name,
  size = 22,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };

  switch (name) {
    case "dashboard":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );

    case "students":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20c0-3.2 2.5-5.5 6-5.5s6 2.3 6 5.5" />
          <path d="M16 5.5a3 3 0 0 1 0 5.5" />
          <path d="M18 14.5c2 .7 3 2.1 3 4.5" />
        </svg>
      );

    case "teachers":
      return (
        <svg {...common}>
          <circle cx="8" cy="8" r="3" />
          <path d="M2.5 20c.5-3.3 2.5-5 5.5-5s5 1.7 5.5 5" />
          <path d="M15 5l6 3-6 3-6-3 6-3z" />
          <path d="M18 12v4" />
        </svg>
      );

    case "classes":
      return (
        <svg {...common}>
          <path d="M3 21h18" />
          <path d="M5 21V8l7-4 7 4v13" />
          <path d="M9 21v-6h6v6" />
          <path d="M8 9h1M12 9h1M16 9h1" />
        </svg>
      );

    case "payments":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 9h18" />
          <path d="M7 14h4" />
        </svg>
      );

    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20c0-3.2 2.5-5.5 6-5.5s6 2.3 6 5.5" />
          <path d="M16 11a3 3 0 1 0 0-6" />
          <path d="M18 14.5c1.8.7 3 2.2 3 4.5" />
        </svg>
      );

    case "settings":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.5v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.5-1H6.3v-2.5h.2A1.7 1.7 0 0 0 8 10a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.5v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1z" />
        </svg>
      );

    case "logout":
      return (
        <svg {...common}>
          <path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5" />
          <path d="M14 8l4 4-4 4" />
          <path d="M8 12h10" />
        </svg>
      );

    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l5 5" />
        </svg>
      );

    case "bell":
      return (
        <svg {...common}>
          <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        </svg>
      );

    case "menu":
      return (
        <svg {...common}>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      );

    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h13" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      );

    case "wallet":
      return (
        <svg {...common}>
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z" />
          <path d="M4 8h16" />
          <path d="M15 14h3" />
        </svg>
      );

    case "activity":
      return (
        <svg {...common}>
          <path d="M3 12h4l2-6 4 12 2-6h6" />
        </svg>
      );

    case "trend":
      return (
        <svg {...common}>
          <path d="M4 17l6-6 4 3 6-7" />
          <path d="M15 7h5v5" />
        </svg>
      );

    case "close":
      return (
        <svg {...common}>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </svg>
      );

    default:
      return null;
  }
}

/* =========================================================
   TYPES NAVIGATION
========================================================= */

const mainNavigation: {
  label: string;
  icon: IconName;
  href: string;
}[] = [
  {
    label: "Tableau de bord",
    icon: "dashboard",
    href: "/dashboard",
  },
  {
    label: "Élèves",
    icon: "students",
    href: "/dashboard/students",
  },
  {
    label: "Enseignants",
    icon: "teachers",
    href: "/dashboard/teachers",
  },
  {
    label: "Classes",
    icon: "classes",
    href: "/dashboard/classes",
  },
  {
    label: "Paiements",
    icon: "payments",
    href: "/dashboard/payments",
  },
];

const administrationNavigation: {
  label: string;
  icon: IconName;
  href: string;
}[] = [
  {
    label: "Utilisateurs",
    icon: "users",
    href: "/dashboard/users",
  },
  {
    label: "Paramètres",
    icon: "settings",
    href: "/dashboard/settings",
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function DashboardPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("ADMINISTRATEUR");

  useEffect(() => {
    const storedRole = localStorage.getItem("role");

    if (storedRole) {
      setRole(storedRole);
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("rememberMe");

    window.location.href = "/login";
  }

  return (
    <div className="min-h-screen bg-[#050504] text-white">
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/8 blur-[150px]" />

        <div className="absolute right-[-200px] top-[20%] h-[500px] w-[500px] rounded-full bg-[#D4AF37]/6 blur-[160px]" />

        <div className="absolute bottom-[-200px] left-[20%] h-[450px] w-[450px] rounded-full bg-red-700/5 blur-[150px]" />

        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/4 blur-[170px]" />
      </div>

      {/* =====================================================
          MOBILE OVERLAY
      ===================================================== */}

      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-[270px]
          flex-col border-r border-[#D4AF37]/15
          bg-[#080807]/95 backdrop-blur-xl
          transition-transform duration-300
          lg:translate-x-0
          ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* LOGO */}

        <div className="flex h-[120px] shrink-0 items-center justify-center border-b border-white/5 px-6">
          <div className="relative h-[88px] w-[180px]">
            <Image
              src="/alpha-logo.png"
              alt="Logo ALPHA"
              fill
              priority
              sizes="180px"
              className="object-contain drop-shadow-[0_0_25px_rgba(212,175,55,0.35)]"
            />
          </div>
        </div>

        {/* MENU SCROLLABLE */}

        <div className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#D4AF37]/20">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4AF37]/70">
            Navigation
          </p>

          <nav className="space-y-2">
            {mainNavigation.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`
                  group flex items-center gap-4 rounded-xl px-4 py-3.5
                  transition-all duration-300
                  ${
                    index === 0
                      ? "border border-[#D4AF37]/60 bg-[#D4AF37]/12 text-[#F5D76E] shadow-[0_0_25px_rgba(212,175,55,0.12)]"
                      : "text-white/65 hover:bg-[#D4AF37]/8 hover:text-[#F5D76E]"
                  }
                `}
              >
                <Icon
                  name={item.icon}
                  size={21}
                  className={
                    index === 0
                      ? "text-[#F5D76E]"
                      : "text-[#D4AF37]/70 group-hover:text-[#F5D76E]"
                  }
                />

                <span className="text-sm font-medium">{item.label}</span>

                {index === 0 && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#F5D76E] shadow-[0_0_10px_#D4AF37]" />
                )}
              </a>
            ))}
          </nav>

          <div className="my-7 h-px bg-white/5" />

          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4AF37]/70">
            Administration
          </p>

          <nav className="space-y-2">
            {administrationNavigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-center gap-4 rounded-xl px-4 py-3.5 text-white/65 transition-all duration-300 hover:bg-[#D4AF37]/8 hover:text-[#F5D76E]"
              >
                <Icon
                  name={item.icon}
                  size={21}
                  className="text-[#D4AF37]/70 group-hover:text-[#F5D76E]"
                />

                <span className="text-sm font-medium">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* LOGOUT */}

        <div className="shrink-0 border-t border-white/5 p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="group flex w-full items-center gap-4 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3.5 text-white/70 transition-all duration-300 hover:border-red-700/30 hover:bg-red-900/10 hover:text-red-300"
          >
            <Icon
              name="logout"
              size={21}
              className="text-[#D4AF37] group-hover:text-red-300"
            />

            <span className="text-sm font-medium">Se déconnecter</span>
          </button>

          <p className="mt-4 text-center text-[9px] uppercase tracking-[0.25em] text-white/20">
            ALPHA
          </p>
        </div>
      </aside>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="relative min-h-screen lg:pl-[270px]">
        {/* =================================================
            TOP NAVBAR
        ================================================= */}

        <header className="sticky top-0 z-30 border-b border-white/5 bg-[#050504]/85 backdrop-blur-xl">
          <div className="flex h-[82px] items-center gap-4 px-5 sm:px-8">
            {/* MOBILE MENU */}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/20 bg-white/[0.03] text-[#D4AF37] transition hover:bg-[#D4AF37]/10 lg:hidden"
            >
              <Icon name="menu" size={22} />
            </button>

            {/* SEARCH */}

            <div className="relative w-full max-w-[430px]">
              <Icon
                name="search"
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher..."
                className="h-11 w-full rounded-xl border border-white/8 bg-white/[0.035] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#D4AF37]/40 focus:bg-[#D4AF37]/[0.03]"
              />
            </div>

            <div className="ml-auto flex items-center gap-3">
              {/* NOTIFICATION */}

              <button
                type="button"
                className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/8 bg-white/[0.025] text-white/60 transition hover:border-[#D4AF37]/30 hover:text-[#F5D76E]"
              >
                <Icon name="bell" size={21} />

                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#050504] bg-[#D4AF37] px-1 text-[9px] font-bold text-black">
                  3
                </span>
              </button>

              {/* PROFILE */}

              <div className="hidden items-center gap-3 sm:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 shadow-[0_0_18px_rgba(212,175,55,0.15)]">
                  <span className="text-sm font-bold text-[#F5D76E]">
                    A
                  </span>
                </div>

                <div className="hidden md:block">
                  <p className="text-sm font-semibold text-white">
                    Administrateur
                  </p>

                  <p className="text-[11px] text-white/35">
                    {role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* =================================================
            CONTENT
        ================================================= */}

        <div className="px-5 py-7 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-[1500px]">
            {/* =================================================
                HERO
            ================================================= */}

            <section className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#0d0c08] via-[#090908] to-[#151007] p-7 shadow-[0_0_40px_rgba(212,175,55,0.04)] sm:p-9 lg:p-10">
              {/* GOLD GLOW */}

              <div className="pointer-events-none absolute -right-24 -top-32 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/10 blur-[100px]" />

              {/* RED TOUCH */}

              <div className="pointer-events-none absolute bottom-[-150px] left-[35%] h-[300px] w-[300px] rounded-full bg-red-800/8 blur-[110px]" />

              {/* DECORATIVE LINE */}

              <div className="pointer-events-none absolute right-0 top-1/2 hidden h-px w-[60%] rotate-[-10deg] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent lg:block" />

              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-[#D4AF37]">
                    Tableau de bord
                  </p>

                  <h1 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                    Bienvenue dans{" "}
                    <span className="text-[#F5D76E]">ALPHA</span>
                  </h1>

                  <p className="mt-4 text-sm uppercase tracking-[0.18em] text-[#D4AF37] sm:text-base">
                    L'excellence et la réussite de vos enfants
                  </p>

                  <p className="mt-4 max-w-2xl text-sm leading-6 text-white/45">
                    Gérez votre établissement scolaire depuis un espace
                    centralisé, moderne et sécurisé.
                  </p>
                </div>

                {/* LOGO */}

                <div className="relative mx-auto h-[135px] w-[135px] shrink-0 sm:h-[160px] sm:w-[160px] lg:mx-0">
                  <div className="absolute inset-[-30px] rounded-full bg-[#D4AF37]/10 blur-[45px]" />

                  <Image
                    src="/alpha-logo.png"
                    alt="Logo ALPHA"
                    fill
                    sizes="160px"
                    className="relative object-contain drop-shadow-[0_0_35px_rgba(212,175,55,0.35)]"
                  />
                </div>
              </div>
            </section>

            {/* =================================================
                STATS
            ================================================= */}

            <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon="students"
                title="ÉLÈVES"
                value="1 245"
                subtitle="Total élèves"
                variation="+12%"
              />

              <StatCard
                icon="teachers"
                title="ENSEIGNANTS"
                value="87"
                subtitle="Total enseignants"
                variation="+8%"
              />

              <StatCard
                icon="classes"
                title="CLASSES"
                value="42"
                subtitle="Total classes"
                variation="+5%"
              />

              <StatCard
                icon="payments"
                title="PAIEMENTS"
                value="12 450 000"
                subtitle="Total encaissé (FCFA)"
                variation="+15%"
              />
            </section>

            {/* =================================================
                ROW GRAPHIQUE + ACCES RAPIDES
            ================================================= */}

            <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(360px,1fr)]">
              {/* GRAPHIQUE */}

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#F5D76E]">
                      Évolution des paiements
                    </p>

                    <p className="mt-1 text-xs text-white/30">
                      Suivi financier de l'établissement
                    </p>
                  </div>

                  <select className="rounded-lg border border-white/10 bg-[#0c0b09] px-3 py-2 text-xs text-white/60 outline-none focus:border-[#D4AF37]/40">
                    <option>Cette année</option>
                    <option>Cette année</option>
                  </select>
                </div>

                <PaymentChart />
              </div>

              {/* ACCES RAPIDES */}

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <div className="mb-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#F5D76E]">
                    Accès rapides
                  </p>

                  <p className="mt-1 text-xs text-white/30">
                    Les actions les plus utilisées
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                  <QuickAction
                    icon="students"
                    title="Ajouter un élève"
                    href="/dashboard/students/new"
                  />

                  <QuickAction
                    icon="teachers"
                    title="Ajouter un enseignant"
                    href="/dashboard/teachers/new"
                  />

                  <QuickAction
                    icon="classes"
                    title="Créer une classe"
                    href="/dashboard/classes/new"
                  />

                  <QuickAction
                    icon="payments"
                    title="Enregistrer un paiement"
                    href="/dashboard/payments/new"
                  />
                </div>
              </div>
            </section>

            {/* =================================================
                ACTIVITES + REPARTITION
            ================================================= */}

            <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(350px,1fr)]">
              {/* ACTIVITES */}

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#F5D76E]">
                      Activités récentes
                    </p>

                    <p className="mt-1 text-xs text-white/30">
                      Dernières actions effectuées
                    </p>
                  </div>

                  <button
                    type="button"
                    className="rounded-lg border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-3 py-2 text-xs text-[#F5D76E] transition hover:bg-[#D4AF37]/10"
                  >
                    Voir tout
                  </button>
                </div>

                <div className="divide-y divide-white/5">
                  <ActivityRow
                    icon="payments"
                    title="Nouveau paiement enregistré"
                    description="Frais de scolarité • Élève : Koffi Abena"
                    time="Il y a 10 min"
                  />

                  <ActivityRow
                    icon="students"
                    title="Nouvel élève ajouté"
                    description="Nom : Mensah Koku"
                    time="Il y a 25 min"
                  />

                  <ActivityRow
                    icon="classes"
                    title="Nouvelle classe créée"
                    description="Classe de 5ème B"
                    time="Il y a 1 h"
                  />

                  <ActivityRow
                    icon="teachers"
                    title="Enseignant ajouté"
                    description="Nom : Akakpo Komi"
                    time="Il y a 2 h"
                  />
                </div>
              </div>

              {/* REPARTITION */}

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#F5D76E]">
                  Répartition des élèves
                </p>

                <p className="mt-1 text-xs text-white/30">
                  Distribution par niveau
                </p>

                <div className="mt-6 flex flex-col items-center gap-7 sm:flex-row xl:flex-col">
                  <StudentDonut />

                  <div className="w-full space-y-4">
                    <LegendRow
                      label="Primaire"
                      percent="45%"
                      value="560"
                    />

                    <LegendRow
                      label="Collège"
                      percent="35%"
                      value="435"
                    />

                    <LegendRow
                      label="Lycée"
                      percent="20%"
                      value="250"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                FOOTER
            ================================================= */}

            <footer className="mt-10 border-t border-white/5 py-7 text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]/60">
                ALPHA
              </p>

              <p className="mt-2 text-xs text-white/25">
                L'excellence et la réussite de vos enfants
              </p>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon,
  title,
  value,
  subtitle,
  variation,
}: {
  icon: IconName;
  title: string;
  value: string;
  subtitle: string;
  variation: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#0a0907] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/45 hover:shadow-[0_15px_45px_rgba(212,175,55,0.08)]">
      <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#D4AF37]/7 blur-2xl transition duration-500 group-hover:bg-[#D4AF37]/12" />

      <div className="relative flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/8 text-[#F5D76E] shadow-[0_0_20px_rgba(212,175,55,0.08)]">
          <Icon name={icon} size={26} />
        </div>

        <div className="min-w-0">
          <p className="text-[10px] font-semibold tracking-[0.15em] text-[#D4AF37]">
            {title}
          </p>

          <p className="mt-1 truncate text-2xl font-semibold text-white">
            {value}
          </p>

          <div className="mt-1 flex items-center gap-2">
            <p className="text-[11px] text-white/35">{subtitle}</p>

            <span className="text-[10px] font-semibold text-[#F5D76E]">
              ↑ {variation}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   QUICK ACTION
========================================================= */

function QuickAction({
  icon,
  title,
  href,
}: {
  icon: IconName;
  title: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group flex min-h-[88px] items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/35 hover:bg-[#D4AF37]/5"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/8 text-[#F5D76E]">
        <Icon name={icon} size={22} />
      </div>

      <span className="flex-1 text-xs font-medium leading-5 text-white/80">
        {title}
      </span>

      <Icon
        name="arrow"
        size={17}
        className="text-[#D4AF37]/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#F5D76E]"
      />
    </a>
  );
}

/* =========================================================
   ACTIVITY ROW
========================================================= */

function ActivityRow({
  icon,
  title,
  description,
  time,
}: {
  icon: IconName;
  title: string;
  description: string;
  time: string;
}) {
  return (
    <div className="flex items-center gap-4 py-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/8 text-[#F5D76E]">
        <Icon name={icon} size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-white/90">
          {title}
        </p>

        <p className="mt-1 truncate text-xs text-white/35">
          {description}
        </p>
      </div>

      <span className="shrink-0 text-[10px] text-white/30">
        {time}
      </span>
    </div>
  );
}

/* =========================================================
   LEGEND
========================================================= */

function LegendRow({
  label,
  percent,
  value,
}: {
  label: string;
  percent: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-3 w-3 rounded-[4px] bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.35)]" />

      <span className="flex-1 text-sm text-white/70">{label}</span>

      <span className="text-xs font-semibold text-[#F5D76E]">
        {percent}
      </span>

      <span className="w-10 text-right text-xs text-white/35">
        {value}
      </span>
    </div>
  );
}

/* =========================================================
   PAYMENT CHART
========================================================= */

function PaymentChart() {
  const values = [
    2.5, 3.2, 5.4, 4.8, 6.2, 7.8, 6.2, 6.8, 7.7, 8.9, 9.5, 8.6, 8.1,
    8.7, 9.4, 10.4, 11.6, 9.8, 11.2, 13.2,
  ];

  const max = 15;

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 100 - (value / max) * 100;

      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="mt-6">
      <div className="relative h-[260px] overflow-hidden rounded-xl">
        {/* GRID */}

        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-2">
          {[15, 10, 5, 0].map((value) => (
            <div
              key={value}
              className="flex items-center gap-3 border-b border-white/5 pb-2"
            >
              <span className="w-8 text-[9px] text-white/25">
                {value === 0 ? "0" : `${value}M`}
              </span>

              <div className="h-px flex-1 bg-white/5" />
            </div>
          ))}
        </div>

        {/* CHART */}

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute bottom-8 left-10 right-2 top-2 h-[190px] w-[calc(100%-50px)] overflow-visible"
        >
          <defs>
            <linearGradient
              id="alphaGoldGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#D4AF37"
                stopOpacity="0.32"
              />

              <stop
                offset="100%"
                stopColor="#D4AF37"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          <polygon
            points={`0,100 ${points} 100,100`}
            fill="url(#alphaGoldGradient)"
          />

          <polyline
            points={points}
            fill="none"
            stroke="#D4AF37"
            strokeWidth="0.8"
            vectorEffect="non-scaling-stroke"
          />

          {values.map((value, index) => {
            const x = (index / (values.length - 1)) * 100;
            const y = 100 - (value / max) * 100;

            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="1"
                fill="#F5D76E"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {/* MONTHS */}

        <div className="absolute bottom-0 left-10 right-2 flex justify-between">
          {[
            "Jan",
            "Fév",
            "Mar",
            "Avr",
            "Mai",
            "Juin",
            "Juil",
            "Août",
            "Sep",
            "Oct",
            "Nov",
            "Déc",
          ].map((month) => (
            <span
              key={month}
              className="text-[9px] text-white/25"
            >
              {month}
            </span>
          ))}
        </div>

        {/* LAST VALUE */}

        <div className="absolute right-4 top-[22%] rounded-lg border border-[#D4AF37]/30 bg-[#0b0a08]/95 px-3 py-2 shadow-[0_0_25px_rgba(212,175,55,0.08)]">
          <p className="text-[9px] text-[#D4AF37]">
            Décembre 2026
          </p>

          <p className="mt-1 text-sm font-semibold text-[#F5D76E]">
            13 200 000 FCFA
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   DONUT
========================================================= */

function StudentDonut() {
  return (
    <div className="relative h-[190px] w-[190px] shrink-0">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(#F5D76E 0deg 162deg, #D4AF37 162deg 288deg, #8F741B 288deg 360deg)",
        }}
      />

      <div className="absolute inset-[24px] flex flex-col items-center justify-center rounded-full border border-white/5 bg-[#0a0907]">
        <span className="text-2xl font-semibold text-white">
          1 245
        </span>

        <span className="mt-1 text-[10px] text-[#D4AF37]">
          Total
        </span>
      </div>
    </div>
  );
}
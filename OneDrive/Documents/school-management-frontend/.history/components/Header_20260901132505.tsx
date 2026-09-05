"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Icon, IconName } from "./Icon";

type Role =
  | "DIRECTOR"
  | "SECRETARY"
  | "ACCOUNTANT"
  | "PARENT"
  | "SUPERVISOR";

type NavItem = {
  label: string;
  href: string;
  icon: IconName;
};

const navItemsByRole: Record<Role, NavItem[]> = {
  DIRECTOR: [
    {
      label: "Vue d'ensemble",
      href: "/dashboard",
      icon: "dashboard",
    },
    {
      label: "Élèves",
      href: "/dashboard/students",
      icon: "students",
    },
    {
      label: "Classes",
      href: "/dashboard/classrooms",
      icon: "classes",
    },
    {
      label: "Frais",
      href: "/dashboard/fees",
      icon: "fees",
    },
    {
      label: "Utilisateurs",
      href: "/dashboard/users",
      icon: "users",
    },
  ],

  SECRETARY: [
    {
      label: "Vue d'ensemble",
      href: "/dashboard",
      icon: "dashboard",
    },
    {
      label: "Élèves",
      href: "/dashboard/students",
      icon: "students",
    },
    {
      label: "Classes",
      href: "/dashboard/classrooms",
      icon: "classes",
    },
  ],

  ACCOUNTANT: [
    {
      label: "Vue d'ensemble",
      href: "/dashboard",
      icon: "dashboard",
    },
    {
      label: "Frais",
      href: "/dashboard/fees",
      icon: "fees",
    },
  ],

  PARENT: [
    {
      label: "Vue d'ensemble",
      href: "/dashboard",
      icon: "dashboard",
    },
    {
      label: "Mes enfants",
      href: "/dashboard/students",
      icon: "students",
    },
  ],

  SUPERVISOR: [
    {
      label: "Vue d'ensemble",
      href: "/dashboard",
      icon: "dashboard",
    },
  ],
};

const roleLabels: Record<Role, string> = {
  DIRECTOR: "Directeur",
  SECRETARY: "Secrétaire",
  ACCOUNTANT: "Comptable",
  PARENT: "Parent",
  SUPERVISOR: "Superviseur",
};

export default function Header() {
  const pathname = usePathname();

  const [role, setRole] = useState<Role | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");

    if (
      storedRole === "DIRECTOR" ||
      storedRole === "SECRETARY" ||
      storedRole === "ACCOUNTANT" ||
      storedRole === "PARENT" ||
      storedRole === "SUPERVISOR"
    ) {
      setRole(storedRole);
    }
  }, []);

  const navItems = role ? navItemsByRole[role] ?? [] : [];

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.location.href = "/";
  }

  return (
    <>
      {/* =====================================================
          BOUTON MOBILE
      ====================================================== */}

      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        className="
          fixed left-4 top-4 z-50
          flex h-10 w-10
          items-center justify-center
          rounded-xl
          border border-yellow-500/20
          bg-[#0b0d16]/95
          text-yellow-400
          shadow-lg
          backdrop-blur-xl
          lg:hidden
        "
        aria-label="Ouvrir le menu"
      >
        <span className="text-lg">
          {mobileOpen ? "×" : "☰"}
        </span>
      </button>

      {/* =====================================================
          OVERLAY MOBILE
      ====================================================== */}

      {mobileOpen && (
        <div
          className="
            fixed inset-0 z-30
            bg-black/60
            backdrop-blur-sm
            lg:hidden
          "
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* =====================================================
          SIDEBAR
      ====================================================== */}

      <aside
        className={`
          fixed left-0 top-0 z-40
          flex h-screen w-[250px]
          shrink-0 flex-col
          overflow-hidden
          border-r border-white/[0.06]
          bg-[#0b0d16]
          shadow-[10px_0_50px_rgba(0,0,0,0.30)]
          transition-transform duration-300

          lg:sticky
          lg:translate-x-0

          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Glow jaune */}

        <div
          className="
            pointer-events-none
            absolute
            -left-24
            -top-24
            h-56
            w-56
            rounded-full
            bg-yellow-500/10
            blur-[90px]
          "
        />

        {/* Petit glow rouge */}

        <div
          className="
            pointer-events-none
            absolute
            -right-24
            top-32
            h-56
            w-56
            rounded-full
            bg-red-600/[0.07]
            blur-[90px]
          "
        />

        {/* =====================================================
            LOGO COMPACT
        ====================================================== */}

        <div
          className="
            relative
            flex
            h-[82px]
            shrink-0
            items-center
            border-b
            border-white/[0.06]
            px-5
          "
        >
          <a
            href="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="
              group
              flex
              items-center
              gap-3
            "
          >
            <div
              className="
                flex
                h-12
                w-12
                shrink-0
                items-center
                justify-center
                overflow-hidden
                rounded-xl
                border
                border-yellow-500/15
                bg-white/[0.025]
                transition
                duration-300
                group-hover:border-yellow-500/30
                group-hover:bg-yellow-500/[0.04]
              "
            >
              <Image
                src="/alpha-logo.png"
                alt="Logo ALPHA"
                width={60}
                height={60}
                priority
                className="
                  h-10
                  w-10
                  object-contain
                  drop-shadow-[0_0_14px_rgba(234,179,8,0.25)]
                  transition
                  duration-300
                  group-hover:scale-105
                "
              />
            </div>

            <div className="min-w-0">
              <p
                className="
                  font-serif
                  text-[17px]
                  font-bold
                  tracking-[0.18em]
                  text-yellow-400
                "
              >
                ALPHA
              </p>

              <p
                className="
                  mt-0.5
                  truncate
                  text-[8px]
                  uppercase
                  tracking-[0.12em]
                  text-gray-500
                "
              >
                Excellence & réussite
              </p>
            </div>
          </a>
        </div>

        {/* =====================================================
            UTILISATEUR / ROLE
        ====================================================== */}

        <div className="relative shrink-0 px-4 pt-4">
          {role && (
            <div
              className="
                flex
                items-center
                gap-3
                rounded-xl
                border
                border-white/[0.06]
                bg-white/[0.025]
                px-3
                py-2.5
              "
            >
              <div
                className="
                  flex
                  h-8
                  w-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-yellow-500/10
                  bg-yellow-500/[0.05]
                  text-xs
                  font-semibold
                  text-yellow-400
                "
              >
                {roleLabels[role].charAt(0)}
              </div>

              <div className="min-w-0">
                <p className="text-[9px] uppercase tracking-[0.12em] text-gray-600">
                  Espace
                </p>

                <p className="truncate text-xs font-medium text-gray-300">
                  {roleLabels[role]}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* =====================================================
            NAVIGATION
        ====================================================== */}

        <div className="relative flex min-h-0 flex-1 flex-col">
          <div className="px-4 pb-2 pt-5">
            <p
              className="
                px-2
                font-mono
                text-[8px]
                font-medium
                uppercase
                tracking-[0.25em]
                text-gray-600
              "
            >
              Navigation
            </p>
          </div>

          <nav
            className="
              flex-1
              overflow-y-auto
              overflow-x-hidden
              px-3
              pb-5

              scrollbar-thin
              scrollbar-track-transparent
              scrollbar-thumb-yellow-500/20
            "
          >
            <div className="flex flex-col gap-1">

              {navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(item.href));

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`
                      group
                      relative
                      flex
                      items-center
                      gap-3
                      overflow-hidden
                      rounded-xl
                      border
                      px-3
                      py-2.5
                      text-sm
                      transition-all
                      duration-200

                      ${
                        isActive
                          ? `
                            border-yellow-500/15
                            bg-yellow-500/[0.08]
                            text-yellow-400
                          `
                          : `
                            border-transparent
                            text-gray-400
                            hover:border-white/[0.05]
                            hover:bg-white/[0.035]
                            hover:text-gray-200
                          `
                      }
                    `}
                  >
                    {/* Indicateur actif */}

                    {isActive && (
                      <span
                        className="
                          absolute
                          bottom-2
                          left-0
                          top-2
                          w-[2px]
                          rounded-r-full
                          bg-yellow-400
                          shadow-[0_0_10px_rgba(234,179,8,0.8)]
                        "
                      />
                    )}

                    {/* Icon */}

                    <span
                      className={`
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        transition

                        ${
                          isActive
                            ? `
                              bg-yellow-500/[0.08]
                              text-yellow-400
                            `
                            : `
                              bg-white/[0.025]
                              text-gray-500
                              group-hover:bg-yellow-500/[0.05]
                              group-hover:text-yellow-400
                            `
                        }
                      `}
                    >
                      <Icon
                        name={item.icon}
                        size={17}
                      />
                    </span>

                    <span className="truncate text-[13px]">
                      {item.label}
                    </span>

                    {isActive && (
                      <span
                        className="
                          ml-auto
                          h-1.5
                          w-1.5
                          shrink-0
                          rounded-full
                          bg-yellow-400
                          shadow-[0_0_8px_rgba(234,179,8,0.9)]
                        "
                      />
                    )}
                  </a>
                );
              })}

              {/* Chargement */}

              {!role && (
                <div
                  className="
                    mx-1
                    mt-3
                    rounded-xl
                    border
                    border-white/[0.05]
                    bg-white/[0.02]
                    p-4
                  "
                >
                  <p className="text-center text-xs text-gray-500">
                    Chargement de votre espace...
                  </p>
                </div>
              )}

            </div>
          </nav>
        </div>

        {/* =====================================================
            DECONNEXION
        ====================================================== */}

        <div
          className="
            relative
            shrink-0
            border-t
            border-white/[0.06]
            bg-black/10
            p-3
          "
        >
          <button
            type="button"
            onClick={handleLogout}
            className="
              group
              flex
              w-full
              items-center
              gap-3
              rounded-xl
              border
              border-red-500/[0.08]
              bg-red-500/[0.025]
              px-3
              py-2.5
              text-left
              text-sm
              text-gray-400
              transition-all
              duration-200

              hover:border-red-500/20
              hover:bg-red-500/[0.08]
              hover:text-red-400
            "
          >
            <span
              className="
                flex
                h-8
                w-8
                shrink-0
                items-center
                justify-center
                rounded-lg
                bg-red-500/[0.04]
                text-red-400/70
                transition
                group-hover:bg-red-500/[0.08]
                group-hover:text-red-400
              "
            >
              <Icon
                name="logout"
                size={17}
              />
            </span>

            <span className="text-[13px]">
              Se déconnecter
            </span>
          </button>

          <p
            className="
              mt-3
              text-center
              text-[7px]
              uppercase
              tracking-[0.18em]
              text-gray-700
            "
          >
            ALPHA • Gestion scolaire
          </p>
        </div>
      </aside>
    </>
  );
}
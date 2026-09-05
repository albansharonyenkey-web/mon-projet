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
      {/* Bouton mobile */}
      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-500/20 bg-[#11131d]/90 text-yellow-400 shadow-lg backdrop-blur-xl lg:hidden"
        aria-label="Ouvrir le menu"
      >
        <span className="text-xl">
          {mobileOpen ? "×" : "☰"}
        </span>
      </button>

      {/* Overlay mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-40
          flex h-screen w-72 shrink-0
          flex-col overflow-hidden
          border-r border-yellow-500/10
          bg-[#0b0d16]
          shadow-[10px_0_60px_rgba(0,0,0,0.35)]
          transition-transform duration-300
          lg:sticky lg:translate-x-0
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Glow haut */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-yellow-500/10 blur-[100px]" />

        <div className="pointer-events-none absolute -right-24 top-40 h-64 w-64 rounded-full bg-red-600/5 blur-[100px]" />

        {/* Logo */}
        <div className="relative border-b border-white/5 px-6 py-7">
          <a
            href="/dashboard"
            className="group flex items-center justify-center"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/alpha-logo.png"
              alt="Logo ALPHA"
              width={190}
              height={190}
              priority
              className="h-auto w-[150px] object-contain drop-shadow-[0_0_25px_rgba(234,179,8,0.22)] transition duration-300 group-hover:scale-105"
            />
          </a>

          {/* Nom ALPHA */}
          <div className="mt-2 text-center">
            <p className="font-serif text-lg font-bold tracking-[0.28em] text-yellow-400">
              ALPHA
            </p>

            <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-gray-500">
              Excellence & réussite
            </p>
          </div>

          {/* Role */}
          {role && (
            <div className="mt-5 flex justify-center">
              <span className="rounded-full border border-yellow-500/20 bg-yellow-500/5 px-4 py-1.5 font-mono text-[10px] font-medium tracking-wider text-yellow-400">
                {role}
              </span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="relative flex min-h-0 flex-1 flex-col">
          <div className="px-5 pb-2 pt-6">
            <p className="px-3 font-mono text-[9px] font-medium uppercase tracking-[0.25em] text-gray-600">
              Navigation
            </p>
          </div>

          <nav
            className="
              flex-1
              overflow-y-auto
              overflow-x-hidden
              px-4
              pb-6
              scrollbar-thin
              scrollbar-track-transparent
              scrollbar-thumb-yellow-500/20
            "
          >
            <div className="flex flex-col gap-1.5">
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
                      group relative flex items-center gap-3
                      overflow-hidden rounded-xl
                      px-4 py-3
                      text-sm
                      transition-all duration-300
                      ${
                        isActive
                          ? "border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 shadow-[0_0_25px_rgba(234,179,8,0.07)]"
                          : "border border-transparent text-gray-400 hover:border-white/5 hover:bg-white/[0.04] hover:text-yellow-300"
                      }
                    `}
                  >
                    {/* Indicateur actif */}
                    {isActive && (
                      <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-yellow-400 shadow-[0_0_12px_rgba(234,179,8,0.8)]" />
                    )}

                    <span
                      className={`
                        flex h-9 w-9 shrink-0 items-center justify-center rounded-lg
                        transition-all duration-300
                        ${
                          isActive
                            ? "bg-yellow-500/10 text-yellow-400"
                            : "bg-white/[0.03] text-gray-500 group-hover:bg-yellow-500/5 group-hover:text-yellow-400"
                        }
                      `}
                    >
                      <Icon name={item.icon} size={18} />
                    </span>

                    <span className="truncate">{item.label}</span>

                    {isActive && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(234,179,8,0.9)]" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Si aucun rôle */}
            {!role && (
              <div className="mx-2 mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <p className="text-center text-xs leading-5 text-gray-500">
                  Chargement de votre espace...
                </p>
              </div>
            )}
          </nav>
        </div>

        {/* Déconnexion */}
        <div className="relative border-t border-white/5 bg-black/10 p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="
              group flex w-full items-center gap-3
              rounded-xl
              border border-red-500/10
              bg-red-500/[0.03]
              px-4 py-3
              text-left text-sm
              text-gray-400
              transition-all duration-300
              hover:border-red-500/20
              hover:bg-red-500/10
              hover:text-red-400
            "
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/5 text-red-400/70 transition group-hover:bg-red-500/10 group-hover:text-red-400">
              <Icon name="logout" size={18} />
            </span>

            <span>Se déconnecter</span>
          </button>

          <p className="mt-4 text-center text-[8px] uppercase tracking-[0.2em] text-gray-700">
            ALPHA • Gestion scolaire
          </p>
        </div>
      </aside>
    </>
  );
}
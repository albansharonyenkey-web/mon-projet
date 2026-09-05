"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  BookOpen,
  ChevronRight,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
} from "lucide-react";

type Role =
  | "DIRECTOR"
  | "SECRETARY"
  | "ACCOUNTANT"
  | "PARENT"
  | "SUPERVISOR";

type NavItem = {
  label: string;
  href: string;
  icon: React.ElementType;
};

const navItemsByRole: Record<Role, NavItem[]> = {
  DIRECTOR: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Élèves",
      href: "/dashboard/students",
      icon: GraduationCap,
    },
    {
      label: "Classes",
      href: "/dashboard/classrooms",
      icon: BookOpen,
    },
    {
      label: "Frais scolaires",
      href: "/dashboard/fees",
      icon: CreditCard,
    },
    {
      label: "Utilisateurs",
      href: "/dashboard/users",
      icon: Users,
    },
  ],

  SECRETARY: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Élèves",
      href: "/dashboard/students",
      icon: GraduationCap,
    },
    {
      label: "Classes",
      href: "/dashboard/classrooms",
      icon: BookOpen,
    },
  ],

  ACCOUNTANT: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Frais scolaires",
      href: "/dashboard/fees",
      icon: CreditCard,
    },
  ],

  PARENT: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Mes enfants",
      href: "/dashboard/students",
      icon: GraduationCap,
    },
  ],

  SUPERVISOR: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
  ],
};

export default function Header() {
  const pathname = usePathname();

  const [role, setRole] = useState<Role>("DIRECTOR");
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

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");

    window.location.href = "/login";
  };

  const navItems = navItemsByRole[role];

  return (
    <>
      {/* MOBILE BUTTON */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-[#F0D98A] bg-[#FFFDF3] text-gray-700 shadow-lg lg:hidden"
        aria-label="Ouvrir le menu"
      >
        <Menu size={21} />
      </button>

      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex w-[255px] flex-col
          border-r border-[#F0D98A]
          bg-[#FFFDF3]
          shadow-[5px_0_30px_rgba(180,140,20,0.08)]
          transition-transform duration-300
          lg:sticky lg:top-0 lg:z-40
          lg:h-screen
          lg:translate-x-0
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* BACKGROUND DECORATION */}
        <div className="pointer-events-none absolute right-[-30px] top-[-30px] h-32 w-32 rounded-full bg-yellow-300/15 blur-3xl" />

        <div className="pointer-events-none absolute bottom-32 left-[-40px] h-28 w-28 rounded-full bg-red-200/10 blur-3xl" />

        {/* LOGO */}
        <div className="relative flex h-[100px] shrink-0 items-center justify-center border-b border-[#F0D98A] px-4">
          {/* CLOSE MOBILE */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600 lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-3">
            {/* LOGO */}
            <div className="relative flex h-13 w-13 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E8CB61] bg-[#FFF8D9] shadow-sm">
              <Image
                src="/alpha-logo.png"
                alt="Logo ALPHA"
                width={54}
                height={54}
                className="h-11 w-11 object-contain"
                priority
              />
            </div>

            {/* BRAND */}
            <div>
              <h1 className="text-[22px] font-black tracking-[0.12em] text-gray-900">
                ALPHA
              </h1>

              <p className="mt-0.5 max-w-[125px] text-[8px] font-bold uppercase leading-3 tracking-[0.13em] text-yellow-700">
                École Pilote et Innovante
              </p>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="flex min-h-0 flex-1 flex-col px-4">
          <div className="px-2 pb-3 pt-6">
            <p className="text-[9px] font-black uppercase tracking-[0.22em] text-gray-400">
              Navigation
            </p>
          </div>

          {/* 
            Navigation entièrement visible.
            Pas de scroll interne sur desktop.
          */}
          <nav className="flex-1">
            <div className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;

                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`
                      group relative flex items-center gap-3
                      rounded-2xl px-3 py-3
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-[#F5C928] text-gray-950 shadow-[0_7px_18px_rgba(234,179,8,0.18)]"
                          : "text-gray-500 hover:bg-[#FFF4C7] hover:text-gray-900"
                      }
                    `}
                  >
                    {/* ACTIVE RED BAR */}
                    {isActive && (
                      <span className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-[#C62828]" />
                    )}

                    {/* ICON */}
                    <span
                      className={`
                        flex h-9 w-9 shrink-0 items-center justify-center rounded-xl
                        transition
                        ${
                          isActive
                            ? "bg-[#FFF9E4] text-[#C62828]"
                            : "bg-[#FFF9E5] text-gray-400 group-hover:bg-yellow-100 group-hover:text-yellow-700"
                        }
                      `}
                    >
                      <Icon size={17} strokeWidth={2} />
                    </span>

                    {/* LABEL */}
                    <span className="flex-1 text-[13px] font-semibold">
                      {item.label}
                    </span>

                    {/* ARROW */}
                    <ChevronRight
                      size={14}
                      className={`
                        transition-all duration-200
                        ${
                          isActive
                            ? "text-[#C62828]"
                            : "text-gray-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }
                      `}
                    />
                  </a>
                );
              })}
            </div>
          </nav>

          {/* BOTTOM MENU */}
          <div className="mt-auto pb-4 pt-4">
            <div className="mb-2 h-px bg-[#F0D98A]/70" />

            {/* SETTINGS */}
            <button
              type="button"
              className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-gray-500 transition hover:bg-[#FFF4C7] hover:text-gray-900"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF8DF] text-gray-400 transition group-hover:bg-yellow-100 group-hover:text-yellow-700">
                <Settings size={16} />
              </span>

              Paramètres
            </button>

            {/* LOGOUT */}
            <button
              type="button"
              onClick={logout}
              className="group mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-red-500 transition hover:bg-red-50"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 transition group-hover:bg-red-100">
                <LogOut size={16} />
              </span>

              Se déconnecter
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
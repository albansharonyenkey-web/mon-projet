"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  BarChart3,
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

const roleLabels: Record<Role, string> = {
  DIRECTOR: "Direction",
  SECRETARY: "Secrétariat",
  ACCOUNTANT: "Comptabilité",
  PARENT: "Parent",
  SUPERVISOR: "Supervision",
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
        className="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-200 bg-white text-gray-700 shadow-lg lg:hidden"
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
          border-r border-yellow-100
          bg-white
          shadow-[4px_0_30px_rgba(180,140,20,0.07)]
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
        {/* DECORATION */}
        <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-yellow-200/30 blur-3xl" />

        <div className="pointer-events-none absolute bottom-20 left-0 h-24 w-24 rounded-full bg-red-100/30 blur-3xl" />

        {/* HEADER / LOGO */}
        <div className="relative flex h-[110px] shrink-0 items-center justify-center border-b border-yellow-100 px-5">
          {/* CLOSE MOBILE */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600 lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-3">
            {/* LOGO */}
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-yellow-200 bg-yellow-50 shadow-sm">
              <Image
                src="/alpha-logo.png"
                alt="Logo ALPHA"
                width={56}
                height={56}
                className="h-12 w-12 object-contain"
                priority
              />
            </div>

            {/* BRAND */}
            <div>
              <h1 className="text-[22px] font-black tracking-[0.12em] text-gray-900">
                ALPHA
              </h1>

              <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-yellow-600">
                École Pilote et Innovante
              </p>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="px-6 pb-2 pt-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-400">
              Navigation
            </p>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 pb-6 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-yellow-200">
            <div className="flex min-h-full flex-col justify-center">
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
                        rounded-2xl px-4 py-3.5
                        transition-all duration-200
                        ${
                          isActive
                            ? "bg-yellow-400 text-gray-950 shadow-[0_8px_22px_rgba(234,179,8,0.20)]"
                            : "text-gray-500 hover:bg-yellow-50 hover:text-gray-900"
                        }
                      `}
                    >
                      {/* ACTIVE INDICATOR */}
                      {isActive && (
                        <span className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-red-600" />
                      )}

                      <span
                        className={`
                          flex h-9 w-9 shrink-0 items-center justify-center rounded-xl
                          transition
                          ${
                            isActive
                              ? "bg-white/70 text-red-600"
                              : "bg-gray-50 text-gray-400 group-hover:bg-yellow-100 group-hover:text-yellow-700"
                          }
                        `}
                      >
                        <Icon size={18} strokeWidth={2} />
                      </span>

                      <span className="flex-1 text-sm font-semibold">
                        {item.label}
                      </span>

                      <ChevronRight
                        size={15}
                        className={`
                          transition-all duration-200
                          ${
                            isActive
                              ? "translate-x-0 text-red-600"
                              : "-translate-x-1 text-gray-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                          }
                        `}
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </nav>
        </div>

        {/* BOTTOM */}
        <div className="shrink-0 border-t border-yellow-100 bg-white px-4 py-4">
          {/* ROLE */}
          <div className="mb-3 flex items-center gap-3 rounded-2xl bg-yellow-50 px-3 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-sm font-black text-gray-900">
              {roleLabels[role].charAt(0)}
            </div>

            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Connecté en tant que
              </p>

              <p className="truncate text-sm font-semibold text-gray-800">
                {roleLabels[role]}
              </p>
            </div>
          </div>

          {/* SETTINGS */}
          <button
            type="button"
            className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-500 transition hover:bg-yellow-50 hover:text-gray-900"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-50 text-gray-400 transition group-hover:bg-yellow-100 group-hover:text-yellow-700">
              <Settings size={17} />
            </span>

            Paramètres
          </button>

          {/* LOGOUT */}
          <button
            type="button"
            onClick={logout}
            className="group mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 transition group-hover:bg-red-100">
              <LogOut size={17} />
            </span>

            Se déconnecter
          </button>

          {/* SCHOOL NAME */}
          <div className="mt-3 border-t border-gray-100 pt-3 text-center">
            <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-gray-400">
              École Pilote et Innovante Alpha
            </p>

            <p className="mt-1 text-[8px] font-medium text-gray-300">
              Depuis 1995 · Lomé, Togo
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
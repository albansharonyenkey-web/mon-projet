"use client";

import { useEffect, useState, type ElementType } from "react";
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
  icon: ElementType;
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
    const savedRole =
      localStorage.getItem("role") ||
      sessionStorage.getItem("role");

    if (
      savedRole &&
      [
        "DIRECTOR",
        "SECRETARY",
        "ACCOUNTANT",
        "PARENT",
        "SUPERVISOR",
      ].includes(savedRole)
    ) {
      setRole(savedRole as Role);
    }
  }, []);

  const navItems = navItemsByRole[role];

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");

    window.location.href = "/login";
  }

  return (
    <>
      {/* BOUTON MOBILE */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-[80] flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8D58A] bg-[#FFFDF3] text-[#9B1C1C] shadow-lg lg:hidden"
      >
        <Menu size={20} />
      </button>

      {/* OVERLAY MOBILE */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed
          left-0
          top-0
          z-[70]
          flex
          h-screen
          w-[245px]
          flex-col
          overflow-y-auto
          border-r
          border-[#E8D58A]
          bg-[#FFFDF3]
          shadow-[10px_0_40px_rgba(120,80,20,0.06)]
          transition-transform
          duration-300
          lg:translate-x-0
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* LOGO */}
        <div className="flex h-[90px] shrink-0 items-center justify-center border-b border-[#F0E1AA]">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12">
              <Image
                src="/alpha-logo.png"
                alt="Logo ALPHA"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>

            <div>
              <p className="text-[18px] font-black tracking-[0.12em] text-[#C62828]">
                ALPHA
              </p>

              <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-gray-500">
                École Pilote et Innovante
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="absolute right-3 top-3 rounded-lg p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-700 lg:hidden"
          >
            <X size={17} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-3 py-4">
          <p className="mb-3 px-3 text-[9px] font-black uppercase tracking-[0.18em] text-gray-400">
            Navigation
          </p>

          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;

              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" &&
                  pathname.startsWith(item.href));

              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    window.location.href = item.href;
                  }}
                  className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    active
                      ? "bg-[#FFF0B8] text-[#9B1C1C]"
                      : "text-gray-600 hover:bg-[#FFF6D8] hover:text-[#9B1C1C]"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      active
                        ? "bg-[#C62828] text-white"
                        : "bg-[#FCE4E4] text-[#C62828] group-hover:bg-[#C62828] group-hover:text-white"
                    }`}
                  >
                    <Icon size={17} />
                  </span>

                  <span className="flex-1 text-[12px] font-semibold">
                    {item.label}
                  </span>

                  <ChevronRight
                    size={14}
                    className={
                      active
                        ? "text-[#C62828]"
                        : "text-gray-300"
                    }
                  />
                </button>
              );
            })}
          </div>
        </nav>

        {/* BAS SIDEBAR */}
        <div className="shrink-0 border-t border-[#F0E1AA] px-3 py-3">
          <button
            type="button"
            onClick={() => {
              window.location.href =
                "/dashboard/settings";
            }}
            className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-gray-600 hover:bg-[#FFF6D8] hover:text-[#9B1C1C]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FCE4E4] text-[#C62828] group-hover:bg-[#C62828] group-hover:text-white">
              <Settings size={17} />
            </span>

            <span className="text-[12px] font-semibold">
              Paramètres
            </span>
          </button>

          <button
            type="button"
            onClick={logout}
            className="group mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-gray-600 hover:bg-red-50 hover:text-red-700"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FCE4E4] text-[#C62828] group-hover:bg-[#C62828] group-hover:text-white">
              <LogOut size={17} />
            </span>

            <span className="text-[12px] font-semibold">
              Se déconnecter
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
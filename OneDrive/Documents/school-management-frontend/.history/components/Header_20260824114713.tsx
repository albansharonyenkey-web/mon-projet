"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { Icon, IconName } from "./Icon";

const navItemsByRole: Record<string, { label: string; href: string; icon: IconName }[]> = {
  DIRECTOR: [
    { label: "Vue d'ensemble", href: "/dashboard", icon: "dashboard" },
    { label: "Élèves", href: "/dashboard/students", icon: "students" },
    { label: "Classes", href: "/dashboard/classrooms", icon: "classes" },
    { label: "Frais", href: "/dashboard/fees", icon: "fees" },
    { label: "Utilisateurs", href: "/dashboard/users", icon: "users" },
  ],
  SECRETARY: [
    { label: "Vue d'ensemble", href: "/dashboard", icon: "dashboard" },
    { label: "Élèves", href: "/dashboard/students", icon: "students" },
    { label: "Classes", href: "/dashboard/classrooms", icon: "classes" },
  ],
  ACCOUNTANT: [
    { label: "Vue d'ensemble", href: "/dashboard", icon: "dashboard" },
    { label: "Frais", href: "/dashboard/fees", icon: "fees" },
  ],
  PARENT: [
    { label: "Vue d'ensemble", href: "/dashboard", icon: "dashboard" },
    { label: "Mes enfants", href: "/dashboard/students", icon: "students" },
  ],
  SUPERVISOR: [{ label: "Vue d'ensemble", href: "/dashboard", icon: "dashboard" }],
};

export default function Header() {
  const pathname = usePathname();
  const role = typeof window !== "undefined" ? localStorage.getItem("role") : null;
  const navItems = role ? navItemsByRole[role] ?? [] : [];

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  }

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-white/10 bg-surface">
      <div className="px-6 py-6">
        <a href="/dashboard" className="block">
          <Image
            src="/alpha-logo.png"
            alt="Logo École Connect"
            width={140}
            height={40}
            priority
            className="h-10 w-auto object-contain"
          />
        </a>
        {role && (
          <span className="mt-3 block w-fit rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-muted">
            {role}
          </span>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                isActive
                  ? "bg-accent-cyan/10 text-accent-cyan"
                  : "text-muted hover:bg-white/5 hover:text-foreground"
              }`}
            >
              <Icon name={item.icon} size={18} />
              {item.label}
            </a>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-3 py-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-muted transition hover:bg-white/5 hover:text-foreground"
        >
          <Icon name="logout" size={18} />
          Se déconnecter
        </button>
      </div>
    </aside>
  );
}
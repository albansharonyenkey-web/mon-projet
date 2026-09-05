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
  }a
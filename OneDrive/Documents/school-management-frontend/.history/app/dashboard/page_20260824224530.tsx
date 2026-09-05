"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Icon } from "@/components/Icon";

type Student = { id: number };
type Classroom = { id: number };
type Fee = { id: number; studentFullName: string; description: string; amount: number };
type QuickAction = { label: string; href: string; roles: string[] };

export default function DashboardPage() {
  const [role, setRole] = useState<string | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [overdueFees, setOverdueFees] = useState<Fee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole);
    loadData(storedRole);
  }, []);

  async function loadData(currentRole: string | null) {
    try {
      const studentsData = await apiFetch("/api/students");
      setStudents(Array.isArray(studentsData) ? studentsData : []);
      if (currentRole === "DIRECTOR" || currentRole === "SECRETARY") {
        const classroomsData = await apiFetch("/api/classrooms");
        setClassrooms(Array.isArray(classroomsData) ? classroomsData : []);
      }
      if (currentRole === "DIRECTOR" || currentRole === "ACCOUNTANT") {
        const overdueData = await apiFetch("/api/fees/overdue");
        setOverdueFees(Array.isArray(overdueData) ? overdueData : []);
      }
    } catch (err) {
      console.error("Erreur de chargement du dashboard", err);
    } finally {
      setLoading(false);
    }
  }
  const quickActions: QuickAction[] = [
    { label: "Ajouter un élève", href: "/dashboard/students", roles: ["DIRECTOR", "SECRETARY"] },
    { label: "Créer une classe", href: "/dashboard/classrooms", roles: ["DIRECTOR"] },
    { label: "Enregistrer un frais", href: "/dashboard/fees", roles: ["DIRECTOR", "ACCOUNTANT"] },
  ];

  const visibleActions = quickActions.filter((action) => (role ? action.roles.includes(role) : false));
  const totalOverdue = overdueFees.reduce((total, fee) => total + Number(fee.amount || 0), 0);

  const roleLabel: Record<string, string> = {
    DIRECTOR: "Directeur",
    SECRETARY: "Secrétaire",
    ACCOUNTANT: "Comptable",
    PARENT: "Parent",
    SUPERVISOR: "Superviseur",
  };

  const currentRoleLabel = role && roleLabel[role] ? roleLabel[role] : "Utilisateur";

  function formatAmount(amount: number) {
    return new Intl.NumberFormat("fr-FR").format(amount);
  }

  function renderQuickAction(action: QuickAction) {
    return (
      <a key={action.href} href={action.href} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent-cyan/40">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent-cyan">
          <span className="text-lg">+</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground
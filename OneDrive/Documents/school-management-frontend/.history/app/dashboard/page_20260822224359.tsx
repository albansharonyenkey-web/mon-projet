"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  getToken,
  getRole,
} from "@/lib/auth";
import { logout } from "@/lib/auth";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.replace("/login");
      return;
    }

    console.log("Utilisateur connecté");
    console.log("Token :", token);
    console.log("Role :", getRole());
  }, [router]);

  return (
    <main className="min-h-screen bg-background p-10 text-foreground">
      <h1 className="text-3xl font-bold">
        Bienvenue sur ALPHA
      </h1>

      <p className="mt-3 text-muted">
        Votre espace de gestion scolaire.
      </p>
    </main>
  );
}
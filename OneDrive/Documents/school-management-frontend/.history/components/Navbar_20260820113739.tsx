"use client"; // Indique que c'est un composant interactif côté client (nécessaire pour localStorage et useRouter)

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);

  // Au chargement du composant, on lit les infos stockées lors du login
  useEffect(() => {
    const email = localStorage.getItem("user_email");
    const role = localStorage.getItem("user_role");
    const token = localStorage.getItem("token");

    // Si pas de token, on redirige vers la page de connexion
    if (!token) {
      router.push("/login");
      return;
    }

    setUserEmail(email);
    setUserRole(role);
  }, [router]);

  // Fonction de déconnexion
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_email");
    localStorage.removeItem("user_role");
    router.push("/login");
  };

  return (
    <header className="border-b border-white/10 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo / Nom de l'app */}
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center font-display font-bold text-background shadow-lg shadow-accent-cyan/20">
            ÉC
          </div>
          <span className="font-display font-bold text-lg text-foreground tracking-wide">
            École <span className="text-accent-cyan">Connect</span>
          </span>
        </Link>

        {/* Navigation links (si besoin d'autres liens plus tard) */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-muted">
          <Link href="/dashboard" className="hover:text-foreground transition-colors">
            Tableau de bord
          </Link>
          {/* On pourra ajouter d'autres liens ici selon les rôles */}
        </nav>

        {/* Profil utilisateur & Déconnexion */}
        <div className="flex items-center gap-4">
          {userEmail && (
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-mono text-foreground">{userEmail}</span>
              {userRole && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 uppercase">
                  {userRole}
                </span>
              )}
            </div>
          )}

          <button
            onClick={handleLogout}
            className="text-xs font-mono px-3.5 py-2 rounded-xl bg-white/5 hover:bg-red-500/10 text-muted hover:text-red-400 border border-white/10 hover:border-red-500/20 transition-all duration-200 cursor-pointer"
          >
            Déconnexion
          </button>
        </div>

      </div>
    </header>
  );
}
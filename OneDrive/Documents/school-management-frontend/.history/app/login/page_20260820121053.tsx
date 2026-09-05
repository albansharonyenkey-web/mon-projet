"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8081/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Email ou mot de passe incorrect");
      }

      const data = await response.json();

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      window.location.href = "/dashboard";
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-background px-6 py-12">
      
      {/* Effet lumineux en arrière-plan */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent-cyan/10 blur-[120px]" />

      {/* Conteneur principal */}
      <div className="relative z-10 grid w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-surface md:grid-cols-2">

        {/* Colonne formulaire */}
        <div className="p-8 sm:p-10">
          
          <h1 className="font-display text-2xl font-semibold text-foreground">
            Connexion
          </h1>

          <p className="mt-1 text-sm text-muted">
            Accédez à votre espace de gestion scolaire
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-4"
          >
            
            {/* Email */}
            <div>
              <label className="mb-1.5 block font-mono text-xs text-muted">
                EMAIL
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-background px-4 py-2.5 text-foreground outline-none focus:border-accent-cyan"
                placeholder="vous@ecole.tg"
              />
            </div>

            {/* Mot de passe */}
            <div>
              <label className="mb-1.5 block font-mono text-xs text-muted">
                MOT DE PASSE
              </label>

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-background px-4 py-2.5 text-foreground outline-none focus:border-accent-cyan"
                placeholder="••••••••"
              />
            </div>

            {/* Message d'erreur */}
            {error && (
              <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">
                {error}
              </p>
            )}

            {/* Bouton */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-full bg-accent-cyan py-2.5 font-medium text-background transition hover:bg-accent-cyan/90 disabled:opacity-50"
            >
              {loading ? "Connexion..." : "Se connecter"}
            </button>

          </form>
        </div>

        {/* Colonne décorative — cachée sur mobile */}
        <div className="relative hidden flex-col justify-between bg-gradient-to-br from-accent-violet/20 via-surface to-accent-cyan/10 p-10 md:flex">
          
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">
              School Management
            </p>

            <h2 className="mt-4 font-display text-3xl font-semibold text-foreground">
              Gérez votre établissement simplement.
            </h2>

            <p className="mt-4 text-sm leading-6 text-muted">
              Une plateforme moderne pour gérer les étudiants,
              les classes, les paiements et les informations
              scolaires.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <p className="text-xs text-muted">
              Plateforme de gestion scolaire
            </p>

            <p className="mt-1 text-sm font-medium text-foreground">
              Connectez-vous pour continuer
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
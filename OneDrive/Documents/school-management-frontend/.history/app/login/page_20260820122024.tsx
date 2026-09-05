```tsx
"use client";

import { useState } from "react";

type Mode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const loginClasses =
    mode === "login"
      ? "translate-x-0 opacity-100"
      : "-translate-x-10 opacity-0 pointer-events-none";

  const registerClasses =
    mode === "register"
      ? "translate-x-0 opacity-100"
      : "translate-x-10 opacity-0 pointer-events-none";

  function changeMode(newMode: Mode) {
    setError("");
    setSuccess("");
    setMode(newMode);
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8081/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: loginEmail,
            password: loginPassword,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Email ou mot de passe incorrect.");
      }

      const data = await response.json();

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      window.location.href = "/dashboard";
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (registerPassword !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    if (registerPassword.length < 6) {
      setError(
        "Le mot de passe doit contenir au moins 6 caractères."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8081/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: registerName,
            email: registerEmail,
            password: registerPassword,
          }),
        }
      );

      if (!response.ok) {
        const message = await response.text();

        throw new Error(
          message || "Impossible de créer le compte."
        );
      }

      setSuccess(
        "Compte créé avec succès. Vous pouvez maintenant vous connecter."
      );

      setRegisterName("");
      setRegisterEmail("");
      setRegisterPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        setMode("login");
        setSuccess("");
      }, 1800);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-8">

      {/* Glow cyan */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent-cyan/10 blur-[120px]" />

      {/* Glow violet */}
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-accent-violet/10 blur-[120px]" />

      {/* Container principal */}
      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-2xl md:grid-cols-2">

        {/* ================================================= */}
        {/* FORMULAIRES */}
        {/* ================================================= */}

        <div className="relative min-h-[650px] overflow-hidden">

          {/* ================= LOGIN ================= */}

          <div
            className={
              "absolute inset-0 flex flex-col justify-center p-7 sm:p-10 lg:p-12 transition-all duration-500 ease-out " +
              loginClasses
            }
          >
            <div className="mx-auto w-full max-w-md">

              <div className="mb-8">

                <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent-cyan">
                  SCHOOL MANAGEMENT
                </p>

                <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                  Bienvenue
                </h1>

                <p className="mt-2 text-sm leading-6 text-muted">
                  Connectez-vous à votre espace de gestion scolaire.
                </p>

              </div>

              <form
                onSubmit={handleLogin}
                className="flex flex-col gap-5"
              >

                {/* Email */}
                <div>
                  <label className="mb-2 block font-mono text-[11px] tracking-wider text-muted">
                    EMAIL
                  </label>

                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) =>
                      setLoginEmail(e.target.value)
                    }
                    placeholder="vous@ecole.tg"
                    className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted/50 focus:-translate-y-0.5 focus:border-accent-cyan focus:ring-4 focus:ring-accent-cyan/10"
                  />
                </div>

                {/* Mot de passe */}
                <div>

                  <div className="mb-2 flex items-center justify-between">

                    <label className="font-mono text-[11px] tracking-wider text-muted">
                      MOT DE PASSE
                    </label>

                    <button
                      type="button"
                      className="text-[11px] text-muted transition hover:text-accent-cyan"
                    >
                      Mot de passe oublié ?
                    </button>

                  </div>

                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) =>
                      setLoginPassword(e.target.value)
                    }
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted/50 focus:-translate-y-0.5 focus:border-accent-cyan focus:ring-4 focus:ring-accent-cyan/10"
                  />

                </div>

                {/* Erreur */}
                {error && (
                  <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                {/* Bouton */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-1 w-full rounded-xl bg-accent-cyan py-3 font-medium text-background shadow-lg shadow-accent-cyan/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-accent-cyan/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading
                    ? "Connexion..."
                    : "Se connecter"}
                </button>

              </form>

              <div className="mt-8 text-center text-sm text-muted">

                Vous n'avez pas encore de compte ?{" "}

                <button
                  type="button"
                  onClick={() => changeMode("register")}
                  className="font-medium text-accent-cyan transition hover:translate-x-1"
                >
                  Créer un compte
                </button>

              </div>

            </div>
          </div>

          {/* ================= INSCRIPTION ================= */}

          <div
            className={
              "absolute inset-0 flex flex-col justify-center p-7 sm:p-10 lg:p-12 transition-all duration-500 ease-out " +
              registerClasses
            }
          >
            <div className="mx-auto w-full max-w-md">

              <div className="mb-6">

                <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent-violet">
                  NOUVEAU COMPTE
                </p>

                <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                  Inscription
                </h1>

                <p className="mt-2 text-sm leading-6 text-muted">
                  Créez votre compte pour accéder à la plateforme.
                </p>

              </div>

              <form
                onSubmit={handleRegister}
                className="flex flex-col gap-4"
              >

                {/* Nom */}
                <div>

                  <label className="mb-2 block font-mono text-[11px] tracking-wider text-muted">
                    NOM COMPLET
                  </label>

                  <input
                    type="text"
                    required
                    value={registerName}
                    onChange={(e) =>
                      setRegisterName(e.target.value)
                    }
                    placeholder="Alban YENKEY"
                    className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted/50 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
                  />

                </div>

                {/* Email */}
                <div>

                  <label className="mb-2 block font-mono text-[11px] tracking-wider text-muted">
                    EMAIL
                  </label>

                  <input
                    type="email"
                    required
                    value={registerEmail}
                    onChange={(e) =>
                      setRegisterEmail(e.target.value)
                    }
                    placeholder="vous@ecole.tg"
                    className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted/50 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
                  />

                </div>

                {/* Password */}
                <div>

                  <label className="mb-2 block font-mono text-[11px] tracking-wider text-muted">
                    MOT DE PASSE
                  </label>

                  <input
                    type="password"
                    required
                    value={registerPassword}
                    onChange={(e) =>
                      setRegisterPassword(e.target.value)
                    }
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted/50 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
                  />

                </div>

                {/* Confirmation */}
                <div>

                  <label className="mb-2 block font-mono text-[11px] tracking-wider text-muted">
                    CONFIRMER LE MOT DE PASSE
                  </label>

                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted/50 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
                  />

                </div>

                {/* Erreur */}
                {error && (
                  <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                {/* Succès */}
                {success && (
                  <div className="rounded-xl border border-accent-cyan/20 bg-accent-cyan/10 px-4 py-3 text-sm text-accent-cyan">
                    {success}
                  </div>
                )}

                {/* Bouton */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-1 w-full rounded-xl bg-accent-violet py-3 font-medium text-white shadow-lg shadow-accent-violet/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-accent-violet/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading
                    ? "Création du compte..."
                    : "Créer mon compte"}
                </button>

              </form>

              <div className="mt-6 text-center text-sm text-muted">

                Vous avez déjà un compte ?{" "}

                <button
                  type="button"
                  onClick={() => changeMode("login")}
                  className="font-medium text-accent-cyan transition hover:translate-x-1"
                >
                  Se connecter
                </button>

              </div>

            </div>
          </div>

        </div>

        {/* ================================================= */}
        {/* PANNEAU DROIT */}
        {/* ================================================= */}

        <div className="relative hidden min-h-[650px] overflow-hidden md:block">

          {/* Fond */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/20 via-surface to-accent-cyan/10" />

          {/* Glow cyan */}
          <div
            className={
              mode === "login"
                ? "absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-cyan/20 blur-3xl transition-all duration-700"
                : "absolute right-20 -top-10 h-72 w-72 rounded-full bg-accent-violet/20 blur-3xl transition-all duration-700"
            }
          />

          {/* Glow violet */}
          <div
            className={
              mode === "login"
                ? "absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-violet/20 blur-3xl transition-all duration-700"
                : "absolute -bottom-10 left-20 h-72 w-72 rounded-full bg-accent-cyan/20 blur-3xl transition-all duration-700"
            }
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-10 lg:p-12">

            {/* Partie supérieure */}
            <div>

              {/* Logo */}
              <div className="mb-10 flex items-center gap-3">

                <div className="h-3 w-3 animate-pulse rounded-full bg-accent-cyan shadow-[0_0_20px_rgba(34,211,238,0.7)]" />

                <span className="font-mono text-xs tracking-[0.3em] text-muted">
                  SCHOOL MANAGEMENT
                </span>

              </div>

              {/* Ligne */}
              <div className="mb-8 h-px w-24 bg-accent-cyan" />

              {/* Titre */}
              <div
                key={mode}
                className="animate-[fadeIn_0.5s_ease-out]"
              >

                <h2 className="max-w-md font-display text-4xl font-semibold leading-tight text-foreground lg:text-5xl">

                  {mode === "login"
                    ? "Votre école. Votre espace. Votre contrôle."
                    : "Construisez votre espace scolaire."}

                </h2>

                <p className="mt-6 max-w-md text-sm leading-7 text-muted">

                  {mode === "login"
                    ? "Une plateforme moderne pour gérer les étudiants, les classes, les paiements et les informations scolaires depuis un seul endroit."
                    : "Créez votre compte et profitez d'une plateforme pensée pour simplifier la gestion quotidienne de votre établissement."}

                </p>

              </div>

              {/* Cartes */}
              <div className="mt-10 space-y-3">

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Gestion centralisée
                      </p>

                      <p className="mt-1 text-xs text-muted">
                        Toutes vos données au même endroit
                      </p>
                    </div>

                    <div className="h-2 w-2 rounded-full bg-accent-cyan" />

                  </div>

                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Sécurité
                      </p>

                      <p className="mt-1 text-xs text-muted">
                        Authentification sécurisée
                      </p>
                    </div>

                    <div className="h-2 w-2 rounded-full bg-accent-violet" />

                  </div>

                </div>

              </div>

            </div>

            {/* Footer */}
            <div>

              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted/60">
                SCHOOL MANAGEMENT SYSTEM
              </p>

              <p className="mt-2 text-xs text-muted/50">
                Gestion scolaire nouvelle génération
              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}
```

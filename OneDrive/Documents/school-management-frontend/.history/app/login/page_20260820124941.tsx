
"use client";
import Image from "next/image";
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

  function changeMode(newMode: Mode) {
    setError("");
    setSuccess("");
    setMode(newMode);
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");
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

  const loginFormPosition =
    mode === "login"
      ? "translate-x-0 opacity-100 z-20"
      : "-translate-x-full opacity-0 z-0 pointer-events-none";

  const registerFormPosition =
    mode === "register"
      ? "translate-x-0 opacity-100 z-20"
      : "translate-x-full opacity-0 z-0 pointer-events-none";

  const loginInfoPosition =
    mode === "login"
      ? "translate-x-0 opacity-100 z-20"
      : "-translate-x-full opacity-0 z-0 pointer-events-none";

  const registerInfoPosition =
    mode === "register"
      ? "translate-x-0 opacity-100 z-20"
      : "translate-x-full opacity-0 z-0 pointer-events-none";

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">

      {/* ===================================================== */}
      {/* BACKGROUND GLOW                                      */}
      {/* ===================================================== */}

      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-accent-cyan/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent-violet/10 blur-[130px]" />

      <div className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">

        {/* =================================================== */}
        {/* AUTH CONTAINER                                     */}
        {/* =================================================== */}

        <div className="relative grid min-h-[650px] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-surface/90 shadow-2xl backdrop-blur-xl md:grid-cols-2">

          {/* ================================================= */}
          {/* CONNEXION — FORMULAIRE GAUCHE                    */}
          {/* ================================================= */}

          <section
            className={
              "absolute inset-y-0 left-0 w-full p-7 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-1/2 md:p-10 lg:p-12 " +
              loginFormPosition
            }
          >
            <div className="flex h-full items-center">

              <div className="w-full">

                <div className="mb-8">

                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">
                    ALPHA
                  </p>

                  <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                    Bienvenue
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    Connectez-vous à votre application de suivi de vos enfants
                  </p>

                </div>

                <form
                  onSubmit={handleLogin}
                  className="flex flex-col gap-5"
                >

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
                      className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted/40 focus:-translate-y-0.5 focus:border-accent-cyan focus:ring-4 focus:ring-accent-cyan/10"
                    />

                  </div>

                  <div>

                    <div className="mb-2 flex items-center justify-between">

                      <label className="font-mono text-[11px] tracking-wider text-muted">
                        MOT DE PASSE
                      </label>

                      <button
                        type="button"
                        className="text-[11px] text-muted transition-colors hover:text-accent-cyan"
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
                      className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted/40 focus:-translate-y-0.5 focus:border-accent-cyan focus:ring-4 focus:ring-accent-cyan/10"
                    />

                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-1 w-full rounded-xl bg-accent-cyan py-3 font-medium text-background shadow-lg shadow-accent-cyan/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-accent-cyan/25 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading
                      ? "Connexion..."
                      : "Se connecter"}
                  </button>

                </form>

                <p className="mt-8 text-center text-sm text-muted">

                  Vous n'avez pas encore de compte ?{" "}

                  <button
                    type="button"
                    onClick={() => changeMode("register")}
                    className="font-medium text-accent-cyan transition-all duration-200 hover:translate-x-1 hover:text-accent-cyan/80"
                  >
                    Créer un compte
                  </button>

                </p>

              </div>

            </div>
          </section>

          {/* ================================================= */}
          {/* INSCRIPTION — FORMULAIRE DROITE                  */}
          {/* ================================================= */}

          <section
            className={
              "absolute inset-y-0 right-0 w-full p-7 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-1/2 md:p-10 lg:p-12 " +
              registerFormPosition
            }
          >
            <div className="flex h-full items-center">

              <div className="w-full">

                <div className="mb-6">

                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent-violet">
                    ALPHA
                  </p>

                  <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                    Inscription
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    Créez votre compte et rejoignez ALPHA.
                  </p>

                </div>

                <form
                  onSubmit={handleRegister}
                  className="flex flex-col gap-4"
                >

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
                      className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted/40 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
                    />

                  </div>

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
                      className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted/40 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
                    />

                  </div>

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
                      className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted/40 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
                    />

                  </div>

                  <div>

                    <label className="mb-2 block font-mono text-[11px] tracking-wider text-muted">
                      CONFIRMATION
                    </label>

                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(e.target.value)
                      }
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted/40 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
                    />

                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                      {error}
                    </div>
                  )}

                  {success && (
                    <div className="rounded-xl border border-accent-cyan/20 bg-accent-cyan/10 px-4 py-3 text-sm text-accent-cyan">
                      {success}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-1 w-full rounded-xl bg-accent-violet py-3 font-medium text-white shadow-lg shadow-accent-violet/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-accent-violet/25 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading
                      ? "Création du compte..."
                      : "Créer mon compte"}
                  </button>

                </form>

                <p className="mt-6 text-center text-sm text-muted">

                  Vous avez déjà un compte ?{" "}

                  <button
                    type="button"
                    onClick={() => changeMode("login")}
                    className="font-medium text-accent-cyan transition-all duration-200 hover:translate-x-1"
                  >
                    Se connecter
                  </button>

                </p>

              </div>

            </div>
          </section>

          {/* ================================================= */}
          {/* PRESENTATION ALPHA — DROITE POUR LOGIN            */}
          {/* ================================================= */}

          <section
            className={
              "absolute inset-y-0 right-0 hidden w-1/2 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:block " +
              loginInfoPosition
            }
          >

            <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-accent-violet/20 via-surface to-accent-cyan/10 p-10 lg:p-12">

              {/* Glow */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-cyan/20 blur-3xl" />

              <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-violet/20 blur-3xl" />

              <div className="relative z-10">

                {/* Logo */}
                <div className="mb-10">

                  <div className="text-5xl font-black tracking-[0.15em] text-foreground drop-shadow-[0_0_25px_rgba(34,211,238,0.25)]">
                    ALPHA
                  </div>

                  <div className="mt-3 h-px w-20 bg-accent-cyan" />

                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                    Gestion scolaire nouvelle génération
                  </p>

                </div>

                <h2 className="max-w-md font-display text-4xl font-semibold leading-tight text-foreground lg:text-5xl">
                  Gérez votre établissement autrement.
                </h2>

                <p className="mt-6 max-w-md text-sm leading-7 text-muted">
                  ALPHA centralise les étudiants, les classes,
                  les paiements et les informations scolaires
                  dans une interface moderne, simple et sécurisée.
                </p>

                <div className="mt-10 space-y-3">

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">

                    <p className="text-sm font-medium text-foreground">
                      Gestion centralisée
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      Toutes vos informations au même endroit.
                    </p>

                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">

                    <p className="text-sm font-medium text-foreground">
                      Simple et rapide
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      Une interface conçue pour faciliter votre quotidien.
                    </p>

                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">

                    <p className="text-sm font-medium text-foreground">
                      Sécurisé
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      Vos données protégées par une authentification sécurisée.
                    </p>

                  </div>

                </div>

              </div>

              <div className="relative z-10">

                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted/50">
                  ALPHA
                </p>

                <p className="mt-2 text-xs text-muted/40">
                  Gestion scolaire nouvelle génération
                </p>

              </div>

            </div>

          </section>

          {/* ================================================= */}
          {/* PRESENTATION ALPHA — GAUCHE POUR REGISTER         */}
          {/* ================================================= */}

          <section
            className={
              "absolute inset-y-0 left-0 hidden w-1/2 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:block " +
              registerInfoPosition
            }
          >

            <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-accent-cyan/10 via-surface to-accent-violet/20 p-10 lg:p-12">

              {/* Glow */}
              <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent-violet/20 blur-3xl" />

              <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent-cyan/20 blur-3xl" />

              <div className="relative z-10">

                <div className="mb-10">

                  <div className="text-5xl font-black tracking-[0.15em] text-foreground drop-shadow-[0_0_25px_rgba(139,92,246,0.25)]">
                    ALPHA
                  </div>

                  <div className="mt-3 h-px w-20 bg-accent-violet" />

                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                    Gestion scolaire nouvelle génération
                  </p>

                </div>

                <h2 className="max-w-md font-display text-4xl font-semibold leading-tight text-foreground lg:text-5xl">
                  Votre établissement mérite mieux.
                </h2>

                <p className="mt-6 max-w-md text-sm leading-7 text-muted">
                  Créez votre compte ALPHA et découvrez une
                  nouvelle manière de gérer votre établissement,
                  vos étudiants et vos données scolaires.
                </p>

                <div className="mt-10">

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">

                    <div className="mb-4 flex items-center gap-3">

                      <div className="h-2.5 w-2.5 rounded-full bg-accent-cyan shadow-[0_0_15px_rgba(34,211,238,0.7)]" />

                      <p className="text-sm font-medium text-foreground">
                        Commencez avec ALPHA
                      </p>

                    </div>

                    <p className="text-xs leading-6 text-muted">
                      Une plateforme pensée pour rendre la
                      gestion scolaire plus claire, plus rapide
                      et plus efficace.
                    </p>

                  </div>

                </div>

              </div>

              <div className="relative z-10">

                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted/50">
                  ALPHA
                </p>

                <p className="mt-2 text-xs text-muted/40">
                  Gestion scolaire nouvelle génération
                </p>

              </div>

            </div>

          </section>

        </div>

      </div>
    </main>
  );
}


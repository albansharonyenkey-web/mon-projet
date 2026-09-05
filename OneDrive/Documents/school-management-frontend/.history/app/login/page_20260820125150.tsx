"use client";

import Image from "next/image";
import { useState } from "react";

type Mode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [name, setName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function switchMode(newMode: Mode) {
    setError("");
    setSuccess("");
    setMode(newMode);
  }

  async function handleLogin(
    e: React.FormEvent<HTMLFormElement>
  ) {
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
            email,
            password,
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
            name,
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

      setName("");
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

  const isLogin = mode === "login";

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">

      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-accent-cyan/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent-violet/10 blur-[130px]" />

      <div className="flex min-h-screen items-center justify-center px-4 py-8">

        {/* ================= CONTAINER ================= */}

        <div className="relative min-h-[650px] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-surface/90 shadow-2xl backdrop-blur-xl">

          {/* ================================================= */}
          {/* DESKTOP — FORMULAIRE CONNEXION                   */}
          {/* ================================================= */}

          <div
            className={
              "absolute left-0 top-0 hidden h-full w-1/2 p-8 transition-all duration-700 ease-out md:flex lg:p-12 " +
              (isLogin
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0 pointer-events-none")
            }
          >
            <LoginForm
              email={email}
              password={password}
              setEmail={setEmail}
              setPassword={setPassword}
              error={error}
              loading={loading}
              onSubmit={handleLogin}
              onRegister={() => switchMode("register")}
            />
          </div>

          {/* ================================================= */}
          {/* DESKTOP — PRESENTATION LOGIN                     */}
          {/* ================================================= */}

          <div
            className={
              "absolute right-0 top-0 hidden h-full w-1/2 transition-all duration-700 ease-out md:block " +
              (isLogin
                ? "translate-x-0 opacity-100"
                : "-translate-x-full opacity-0 pointer-events-none")
            }
          >
            <AlphaPresentation />
          </div>

          {/* ================================================= */}
          {/* DESKTOP — PRESENTATION REGISTER                  */}
          {/* ================================================= */}

          <div
            className={
              "absolute left-0 top-0 hidden h-full w-1/2 transition-all duration-700 ease-out md:block " +
              (!isLogin
                ? "translate-x-0 opacity-100"
                : "-translate-x-full opacity-0 pointer-events-none")
            }
          >
            <AlphaPresentation />
          </div>

          {/* ================================================= */}
          {/* DESKTOP — FORMULAIRE INSCRIPTION                 */}
          {/* ================================================= */}

          <div
            className={
              "absolute right-0 top-0 hidden h-full w-1/2 p-8 transition-all duration-700 ease-out md:flex lg:p-12 " +
              (!isLogin
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0 pointer-events-none")
            }
          >
            <RegisterForm
              name={name}
              email={registerEmail}
              password={registerPassword}
              confirmPassword={confirmPassword}
              setName={setName}
              setEmail={setRegisterEmail}
              setPassword={setRegisterPassword}
              setConfirmPassword={setConfirmPassword}
              error={error}
              success={success}
              loading={loading}
              onSubmit={handleRegister}
              onLogin={() => switchMode("login")}
            />
          </div>

          {/* ================================================= */}
          {/* MOBILE                                            */}
          {/* ================================================= */}

          <div className="relative min-h-[650px] md:hidden">

            <div
              className={
                "absolute inset-0 p-6 transition-all duration-500 " +
                (isLogin
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-full opacity-0 pointer-events-none")
              }
            >
              <LoginForm
                email={email}
                password={password}
                setEmail={setEmail}
                setPassword={setPassword}
                error={error}
                loading={loading}
                onSubmit={handleLogin}
                onRegister={() => switchMode("register")}
              />
            </div>

            <div
              className={
                "absolute inset-0 p-6 transition-all duration-500 " +
                (!isLogin
                  ? "translate-x-0 opacity-100"
                  : "translate-x-full opacity-0 pointer-events-none")
              }
            >
              <RegisterForm
                name={name}
                email={registerEmail}
                password={registerPassword}
                confirmPassword={confirmPassword}
                setName={setName}
                setEmail={setRegisterEmail}
                setPassword={setRegisterPassword}
                setConfirmPassword={setConfirmPassword}
                error={error}
                success={success}
                loading={loading}
                onSubmit={handleRegister}
                onLogin={() => switchMode("login")}
              />
            </div>

          </div>

        </div>

      </div>

    </main>
  );
}


/* ========================================================= */
/* LOGIN FORM                                                */
/* ========================================================= */

function LoginForm({
  email,
  password,
  setEmail,
  setPassword,
  error,
  loading,
  onSubmit,
  onRegister,
}: {
  email: string;
  password: string;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  error: string;
  loading: boolean;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onRegister: () => void;
}) {
  return (
    <div className="flex h-full w-full items-center">
      <div className="w-full">

        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">
          ALPHA
        </p>

        <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
          Bienvenue
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          Connectez-vous à votre espace ALPHA.
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-8 flex flex-col gap-5"
        >

          <div>
            <label className="mb-2 block font-mono text-[11px] text-muted">
              EMAIL
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@ecole.tg"
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent-cyan focus:ring-4 focus:ring-accent-cyan/10"
            />
          </div>

          <div>
            <label className="mb-2 block font-mono text-[11px] text-muted">
              MOT DE PASSE
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent-cyan focus:ring-4 focus:ring-accent-cyan/10"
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
            className="w-full rounded-xl bg-accent-cyan py-3 font-medium text-background transition hover:-translate-y-1 disabled:opacity-50"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>

        </form>

        <div className="mt-8 text-center text-sm text-muted">
          Vous n'avez pas encore de compte ?{" "}

          <button
            type="button"
            onClick={onRegister}
            className="font-medium text-accent-cyan hover:underline"
          >
            Créer un compte
          </button>
        </div>

      </div>
    </div>
  );
}


/* ========================================================= */
/* REGISTER FORM                                             */
/* ========================================================= */

function RegisterForm({
  name,
  email,
  password,
  confirmPassword,
  setName,
  setEmail,
  setPassword,
  setConfirmPassword,
  error,
  success,
  loading,
  onSubmit,
  onLogin,
}: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;
  error: string;
  success: string;
  loading: boolean;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onLogin: () => void;
}) {
  return (
    <div className="flex h-full w-full items-center">
      <div className="w-full">

        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent-violet">
          ALPHA
        </p>

        <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
          Inscription
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          Créez votre compte ALPHA.
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-7 flex flex-col gap-4"
        >

          <div>
            <label className="mb-2 block font-mono text-[11px] text-muted">
              NOM COMPLET
            </label>

            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nom complet"
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
            />
          </div>

          <div>
            <label className="mb-2 block font-mono text-[11px] text-muted">
              EMAIL
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@ecole.tg"
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
            />
          </div>

          <div>
            <label className="mb-2 block font-mono text-[11px] text-muted">
              MOT DE PASSE
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
            />
          </div>

          <div>
            <label className="mb-2 block font-mono text-[11px] text-muted">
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
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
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
            className="w-full rounded-xl bg-accent-violet py-3 font-medium text-white transition hover:-translate-y-1 disabled:opacity-50"
          >
            {loading
              ? "Création..."
              : "Créer mon compte"}
          </button>

        </form>

        <div className="mt-6 text-center text-sm text-muted">
          Vous avez déjà un compte ?{" "}

          <button
            type="button"
            onClick={onLogin}
            className="font-medium text-accent-cyan hover:underline"
          >
            Se connecter
          </button>
        </div>

      </div>
    </div>
  );
}


/* ========================================================= */
/* ALPHA PRESENTATION                                        */
/* ========================================================= */

function AlphaPresentation() {
  return (
    <div className="relative flex h-full flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-accent-violet/20 via-surface to-accent-cyan/10 p-8 lg:p-12">

      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-cyan/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-violet/20 blur-3xl" />

      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center">

        {/* LOGO */}

        <div className="mb-6 w-full max-w-[220px]">
          <Image
            src="/alpha-logo.png"
            alt="Logo ALPHA"
            width={512}
            height={512}
            priority
            className="h-auto w-full object-contain drop-shadow-[0_0_30px_rgba(34,211,238,0.2)]"
          />
        </div>

        {/* TITRE */}

        <h2 className="text-center font-display text-3xl font-bold tracking-[0.18em] text-foreground lg:text-4xl">
          ALPHA
        </h2>

        <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-accent-cyan">
          Gestion scolaire nouvelle génération
        </p>

        {/* DESCRIPTION */}

        <p className="mt-6 max-w-md text-center text-sm leading-6 text-muted">
          Une plateforme moderne pour gérer les étudiants,
          les classes, les enseignants, les paiements et
          les informations scolaires depuis un seul endroit.
        </p>

        {/* FEATURES */}

        <div className="mt-8 grid w-full max-w-md gap-3">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10">

            <p className="text-sm font-medium text-foreground">
              Gestion centralisée
            </p>

            <p className="mt-1 text-xs text-muted">
              Toutes vos informations scolaires au même endroit.
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10">

            <p className="text-sm font-medium text-foreground">
              Suivi en temps réel
            </p>

            <p className="mt-1 text-xs text-muted">
              Gardez le contrôle grâce aux données et statistiques.
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10">

            <p className="text-sm font-medium text-foreground">
              Sécurité renforcée
            </p>

            <p className="mt-1 text-xs text-muted">
              Vos données sont protégées par une authentification sécurisée.
            </p>

          </div>

        </div>

      </div>

      <div className="relative z-10 mt-6 text-center">

        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-cyan">
          L'excellence et la réussite de vos enfants
        </p>

        <p className="mt-2 text-[10px] text-muted/50">
          ALPHA — Gestion scolaire nouvelle génération
        </p>

      </div>

    </div>
  );
}
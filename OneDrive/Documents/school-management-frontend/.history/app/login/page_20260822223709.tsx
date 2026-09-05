"use client";

"use client";

import Image from "next/image";
import { useState } from "react";
import { saveAuth } from "@/lib/auth";

type Mode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [rememberMe, setRememberMe] = useState(false);
const [error, setError] = useState("");
const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";

  function changeMode(newMode: Mode) {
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
      throw new Error(
        "Email ou mot de passe incorrect."
      );
    }

    const data = await response.json();

    if (!data.token) {
      throw new Error(
        "Le serveur n'a pas retourné de token."
      );
    }

    /*
     * IMPORTANT
     *
     * Si rememberMe = true
     * → localStorage
     *
     * Si rememberMe = false
     * → sessionStorage
     */
    saveAuth(
      data.token,
      data.role ?? "",
      rememberMe
    );

    // Redirection vers le dashboard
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

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">

      {/* GLOW CYAN */}

      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-accent-cyan/10 blur-[130px]" />

      {/* GLOW VIOLET */}

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent-violet/10 blur-[130px]" />

      <div className="flex min-h-screen items-center justify-center px-4 py-8">

        <div className="relative min-h-[650px] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-surface/90 shadow-2xl backdrop-blur-xl">

          {/* ================================================= */}
          {/* VERSION DESKTOP                                  */}
          {/* ================================================= */}

          <div className="hidden h-[650px] md:block">

            {/* ================= LOGIN ================= */}

            <div
              className={
                "absolute left-0 top-0 h-full w-1/2 p-10 lg:p-12 transition-all duration-700 ease-out " +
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
                onRegister={() => changeMode("register")}
              />
            </div>

            {/* ================= ALPHA LOGIN ================= */}

            <div
              className={
                "absolute right-0 top-0 h-full w-1/2 transition-all duration-700 ease-out " +
                (isLogin
                  ? "translate-x-0 opacity-100"
                  : "translate-x-full opacity-0 pointer-events-none")
              }
            >
              <AlphaPanel />
            </div>

            {/* ================= ALPHA REGISTER ================= */}

            <div
              className={
                "absolute left-0 top-0 h-full w-1/2 transition-all duration-700 ease-out " +
                (!isLogin
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-full opacity-0 pointer-events-none")
              }
            >
              <AlphaPanel />
            </div>

            {/* ================= REGISTER ================= */}

            <div
              className={
                "absolute right-0 top-0 h-full w-1/2 p-10 lg:p-12 transition-all duration-700 ease-out " +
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
                onLogin={() => changeMode("login")}
              />
            </div>

          </div>

          {/* ================================================= */}
          {/* VERSION MOBILE                                   */}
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
                onRegister={() => changeMode("register")}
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
                onLogin={() => changeMode("login")}
              />
            </div>

          </div>

        </div>
      </div>
    </main>
  );
}


/* ========================================================= */
/* FORMULAIRE CONNEXION                                     */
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
    <div className="flex h-full items-center">

      <div className="w-full">

        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">
          ALPHA
        </p>

        <h1 className="font-display text-3xl font-semibold text-foreground lg:text-4xl">
          Bienvenue
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          Connectez-vous à votre espace de gestion scolaire.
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
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition duration-300 focus:-translate-y-0.5 focus:border-accent-cyan focus:ring-4 focus:ring-accent-cyan/10"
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
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition duration-300 focus:-translate-y-0.5 focus:border-accent-cyan focus:ring-4 focus:ring-accent-cyan/10"
            />

          </div>

          <div className="flex items-center justify-between">

  <label
    htmlFor="remember-me"
    className="flex cursor-pointer items-center gap-3 text-sm text-muted"
  >

    <input
      id="remember-me"
      type="checkbox"
      checked={rememberMe}
      onChange={(e) =>
        setRememberMe(e.target.checked)
      }
      className="h-4 w-4 cursor-pointer rounded border-white/20 bg-background accent-accent-cyan"
    />

    <span>
      Se souvenir de moi
    </span>

  </label>

  <span className="text-xs text-muted/50">
    Connexion automatique
  </span>

</div>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-accent-cyan py-3 font-medium text-background shadow-lg shadow-accent-cyan/10 transition duration-300 hover:-translate-y-1 disabled:opacity-50"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>

        </form>

        <p className="mt-8 text-center text-sm text-muted">

          Vous n'avez pas encore de compte ?{" "}

          <button
            type="button"
            onClick={onRegister}
            className="font-medium text-accent-cyan transition hover:underline"
          >
            Créer un compte
          </button>

        </p>

      </div>
    </div>
  );
}


/* ========================================================= */
/* FORMULAIRE INSCRIPTION                                   */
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
    <div className="flex h-full items-center">

      <div className="w-full">

        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent-violet">
          ALPHA
        </p>

        <h1 className="font-display text-3xl font-semibold text-foreground lg:text-4xl">
          Inscription
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          Créez votre compte et rejoignez ALPHA.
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
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition duration-300 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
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
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition duration-300 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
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
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition duration-300 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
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
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition duration-300 focus:-translate-y-0.5 focus:border-accent-violet focus:ring-4 focus:ring-accent-violet/10"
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
            className="w-full rounded-xl bg-accent-violet py-3 font-medium text-white shadow-lg shadow-accent-violet/10 transition duration-300 hover:-translate-y-1 disabled:opacity-50"
          >
            {loading ? "Création..." : "Créer mon compte"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-muted">

          Vous avez déjà un compte ?{" "}

          <button
            type="button"
            onClick={onLogin}
            className="font-medium text-accent-cyan transition hover:underline"
          >
            Se connecter
          </button>

        </p>

      </div>
    </div>
  );
}


/* ========================================================= */
/* PANNEAU ALPHA                                             */
/* ========================================================= */

function AlphaPanel() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-accent-violet/20 via-surface to-accent-cyan/10 p-10">

      {/* GLOW */}

      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-accent-cyan/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent-violet/20 blur-3xl" />

      <div className="relative z-10 flex w-full flex-col items-center">

        {/* ================================================= */}
        {/* TON LOGO                                          */}
        {/* ================================================= */}

        <div className="relative mb-6 h-[230px] w-[230px]">

          <Image
            src="/alpha-logo.png"
            alt="Logo ALPHA"
            fill
            priority
            sizes="230px"
            className="object-contain drop-shadow-[0_0_35px_rgba(34,211,238,0.18)]"
          />

        </div>

        {/* ================================================= */}
        {/* NOM                                               */}
        {/* ================================================= */}

        <h2 className="text-center font-display text-4xl font-black tracking-[0.18em] text-foreground">
          ALPHA
        </h2>

        <div className="mt-3 h-px w-20 bg-accent-cyan" />

        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
          Gestion scolaire nouvelle génération
        </p>

        {/* ================================================= */}
        {/* DESCRIPTION                                       */}
        {/* ================================================= */}

        <p className="mt-6 max-w-md text-center text-sm leading-7 text-muted">
          Une plateforme moderne pour gérer les étudiants,
          les classes, les enseignants, les paiements et
          toutes les informations scolaires depuis un seul endroit.
        </p>

        {/* ================================================= */}
        {/* FEATURES                                          */}
        {/* ================================================= */}

        <div className="mt-8 grid w-full max-w-md gap-3">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10">

            <p className="text-sm font-medium text-foreground">
              Gestion centralisée
            </p>

            <p className="mt-1 text-xs leading-5 text-muted">
              Toutes vos informations scolaires au même endroit.
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10">

            <p className="text-sm font-medium text-foreground">
              Suivi en temps réel
            </p>

            <p className="mt-1 text-xs leading-5 text-muted">
              Gardez le contrôle grâce aux données et statistiques.
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10">

            <p className="text-sm font-medium text-foreground">
              Sécurité renforcée
            </p>

            <p className="mt-1 text-xs leading-5 text-muted">
              Vos données sont protégées par une authentification sécurisée.
            </p>

          </div>

        </div>

        {/* ================================================= */}
        {/* SLOGAN                                            */}
        {/* ================================================= */}

        <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-accent-cyan">
          L'excellence et la réussite de vos enfants
        </p>

      </div>

    </div>
  );
}
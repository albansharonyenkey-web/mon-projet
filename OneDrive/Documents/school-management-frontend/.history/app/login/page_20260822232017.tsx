"use client";

import Image from "next/image";
import { useState } from "react";

type Mode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function changeMode(newMode: Mode) {
    setMode(newMode);
    setError("");
    setSuccess("");
  }

  function saveSession(
    token: string,
    role: string,
    remember: boolean
  ) {
    if (remember) {
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      sessionStorage.removeItem("token");
      sessionStorage.removeItem("role");
    } else {
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("role", role);

      localStorage.removeItem("token");
      localStorage.removeItem("role");
    }
  }

  async function handleLogin(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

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
            email,
            password,
          }),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            "Email ou mot de passe incorrect."
        );
      }

      if (!data?.token) {
        throw new Error(
          "Le serveur n'a pas retourné de token."
        );
      }

      saveSession(
        data.token,
        data.role ?? "",
        rememberMe
      );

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
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (password.length < 6) {
      setError(
        "Le mot de passe doit contenir au moins 6 caractères."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        "Les mots de passe ne correspondent pas."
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
            email,
            password,
          }),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            "Impossible de créer le compte."
        );
      }

      if (data?.token) {
        saveSession(
          data.token,
          data.role ?? "",
          rememberMe
        );

        window.location.href = "/dashboard";
        return;
      }

      setSuccess(
        "Compte créé avec succès. Vous pouvez maintenant vous connecter."
      );

      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        changeMode("login");
      }, 1200);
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
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">

      {/* GLOW CYAN */}

      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-accent-cyan/10 blur-[140px]" />

      {/* GLOW VIOLET */}

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent-violet/10 blur-[140px]" />

      {/* CONTENU */}

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8">

        <div className="w-full max-w-5xl">

          {/* CARD */}

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface/80 shadow-2xl backdrop-blur-xl">

            {/* NAVIGATION MOBILE */}

            <div className="flex border-b border-white/10 md:hidden">

              <button
                type="button"
                onClick={() => changeMode("login")}
                className={`flex-1 py-4 text-sm transition ${
                  mode === "login"
                    ? "bg-accent-cyan/10 text-accent-cyan"
                    : "text-muted"
                }`}
              >
                Connexion
              </button>

              <button
                type="button"
                onClick={() => changeMode("register")}
                className={`flex-1 py-4 text-sm transition ${
                  mode === "register"
                    ? "bg-accent-cyan/10 text-accent-cyan"
                    : "text-muted"
                }`}
              >
                Inscription
              </button>

            </div>

            {/* ESPACE PRINCIPAL */}

            <div className="relative min-h-[680px]">

              {/* ================================ */}
              {/* PRESENTATION ALPHA               */}
              {/* ================================ */}

              <section
                className={`
                  absolute inset-y-0 hidden w-1/2
                  flex-col justify-center
                  bg-gradient-to-br
                  from-accent-violet/20
                  via-surface
                  to-accent-cyan/10
                  p-8 transition-all duration-700
                  ease-in-out md:flex
                  ${
                    mode === "login"
                      ? "right-0"
                      : "left-0"
                  }
                `}
              >

                <div className="mx-auto flex w-full max-w-md flex-col items-center text-center">

                  {/* LOGO */}

                  <div className="relative mb-7 h-[190px] w-[190px]">

                    <Image
                      src="/alpha-logo.png"
                      alt="Logo ALPHA"
                      fill
                      priority
                      sizes="190px"
                      className="object-contain"
                    />

                  </div>

                  {/* NOM */}

                  <h2 className="font-display text-5xl font-black tracking-[0.18em]">
                    ALPHA
                  </h2>

                  <div className="mt-4 h-px w-20 bg-accent-cyan shadow-[0_0_15px_rgba(34,211,238,0.7)]" />

                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-accent-cyan">
                    Gestion scolaire nouvelle génération
                  </p>

                  <p className="mt-6 text-sm leading-7 text-muted">
                    Une plateforme moderne pour centraliser
                    la gestion de votre établissement scolaire,
                    vos étudiants, vos enseignants, vos classes
                    et vos paiements.
                  </p>

                  {/* CARTE 1 */}

                  <div className="mt-8 w-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left backdrop-blur-md">

                    <h3 className="font-medium">
                      Gestion centralisée
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-muted">
                      Toutes vos informations scolaires
                      accessibles depuis un seul espace.
                    </p>

                  </div>

                  {/* CARTE 2 */}

                  <div className="mt-3 w-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left backdrop-blur-md">

                    <h3 className="font-medium">
                      Une administration plus simple
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-muted">
                      Suivez vos étudiants, vos classes,
                      vos enseignants et vos paiements.
                    </p>

                  </div>

                </div>

              </section>

              {/* ================================ */}
              {/* FORMULAIRE                       */}
              {/* ================================ */}

              <section
                className={`
                  absolute inset-y-0 w-full
                  flex flex-col justify-center
                  p-7 transition-all duration-700
                  ease-in-out sm:p-10 md:w-1/2
                  ${
                    mode === "login"
                      ? "left-0"
                      : "left-0 md:left-1/2"
                  }
                `}
              >

                <div className="mx-auto w-full max-w-md">

                  {/* TITRE */}

                  <div className="mb-8">

                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent-cyan">
                      ALPHA
                    </p>

                    <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                      {mode === "login"
                        ? "Connexion"
                        : "Créer un compte"}
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-muted">
                      {mode === "login"
                        ? "Accédez à votre espace de gestion scolaire."
                        : "Rejoignez ALPHA et commencez à gérer votre établissement."}
                    </p>

                  </div>

                  {/* ERREUR */}

                  {error && (
                    <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                      {error}
                    </div>
                  )}

                  {/* SUCCÈS */}

                  {success && (
                    <div className="mb-5 rounded-xl border border-accent-cyan/20 bg-accent-cyan/10 px-4 py-3 text-sm text-accent-cyan">
                      {success}
                    </div>
                  )}

                  {/* ================================ */}
                  {/* CONNEXION                         */}
                  {/* ================================ */}

                  {mode === "login" ? (
                    <form
                      onSubmit={handleLogin}
                      className="flex flex-col gap-5"
                    >

                      {/* EMAIL */}

                      <div>

                        <label
                          htmlFor="login-email"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Email
                        </label>

                        <input
                          id="login-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(event) =>
                            setEmail(event.target.value)
                          }
                          placeholder="vous@ecole.tg"
                          className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm outline-none transition focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/10"
                        />

                      </div>

                      {/* MOT DE PASSE */}

                      <div>

                        <label
                          htmlFor="login-password"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Mot de passe
                        </label>

                        <input
                          id="login-password"
                          type="password"
                          required
                          autoComplete="current-password"
                          value={password}
                          onChange={(event) =>
                            setPassword(event.target.value)
                          }
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm outline-none transition focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/10"
                        />

                      </div>

                      {/* SE SOUVENIR */}

                      <label className="flex cursor-pointer items-center gap-3 text-sm text-muted">

                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(event) =>
                            setRememberMe(
                              event.target.checked
                            )
                          }
                          className="h-4 w-4 accent-accent-cyan"
                        />

                        Se souvenir de moi

                      </label>

                      {/* BOUTON */}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-full bg-accent-cyan py-3.5 text-sm font-semibold text-background shadow-lg shadow-accent-cyan/20 transition hover:-translate-y-0.5 hover:bg-accent-cyan/90 disabled:opacity-50"
                      >
                        {loading
                          ? "Connexion..."
                          : "Se connecter"}
                      </button>

                      {/* CHANGEMENT */}

                      <div className="mt-3 text-center">

                        <p className="text-sm text-muted">
                          Vous n'avez pas encore de compte ?
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            changeMode("register")
                          }
                          className="mt-2 text-sm font-medium text-accent-cyan hover:underline"
                        >
                          Créer un compte
                        </button>

                      </div>

                    </form>
                  ) : (

                    /* ================================ */
                    /* INSCRIPTION                       */
                    /* ================================ */

                    <form
                      onSubmit={handleRegister}
                      className="flex flex-col gap-4"
                    >

                      {/* NOM */}

                      <div>

                        <label
                          htmlFor="register-name"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Nom complet
                        </label>

                        <input
                          id="register-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(event) =>
                            setName(event.target.value)
                          }
                          placeholder="Votre nom complet"
                          className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm outline-none transition focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/10"
                        />

                      </div>

                      {/* EMAIL */}

                      <div>

                        <label
                          htmlFor="register-email"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Email
                        </label>

                        <input
                          id="register-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(event) =>
                            setEmail(event.target.value)
                          }
                          placeholder="vous@ecole.tg"
                          className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm outline-none transition focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/10"
                        />

                      </div>

                      {/* MOT DE PASSE */}

                      <div>

                        <label
                          htmlFor="register-password"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Mot de passe
                        </label>

                        <input
                          id="register-password"
                          type="password"
                          required
                          autoComplete="new-password"
                          value={password}
                          onChange={(event) =>
                            setPassword(event.target.value)
                          }
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm outline-none transition focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/10"
                        />

                      </div>

                      {/* CONFIRMATION */}

                      <div>

                        <label
                          htmlFor="register-confirm"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted"
                        >
                          Confirmer le mot de passe
                        </label>

                        <input
                          id="register-confirm"
                          type="password"
                          required
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(event) =>
                            setConfirmPassword(
                              event.target.value
                            )
                          }
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-white/10 bg-background/70 px-4 py-3 text-sm outline-none transition focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/10"
                        />

                      </div>

                      {/* SE SOUVENIR */}

                      <label className="mt-1 flex cursor-pointer items-center gap-3 text-sm text-muted">

                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(event) =>
                            setRememberMe(
                              event.target.checked
                            )
                          }
                          className="h-4 w-4 accent-accent-cyan"
                        />

                        Se souvenir de moi

                      </label>

                      {/* BOUTON */}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-full bg-accent-cyan py-3.5 text-sm font-semibold text-background shadow-lg shadow-accent-cyan/20 transition hover:-translate-y-0.5 hover:bg-accent-cyan/90 disabled:opacity-50"
                      >
                        {loading
                          ? "Création du compte..."
                          : "Créer mon compte"}
                      </button>

                      {/* CHANGEMENT */}

                      <div className="mt-2 text-center">

                        <p className="text-sm text-muted">
                          Vous avez déjà un compte ?
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            changeMode("login")
                          }
                          className="mt-2 text-sm font-medium text-accent-cyan hover:underline"
                        >
                          Se connecter
                        </button>

                      </div>

                    </form>
                  )}

                </div>

              </section>

            </div>

          </div>

          {/* FOOTER */}

          <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted/40">
            ALPHA — Gestion scolaire nouvelle génération
          </p>

        </div>

      </div>

    </main>
  );
}
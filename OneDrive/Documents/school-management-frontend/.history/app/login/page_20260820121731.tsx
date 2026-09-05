```tsx
"use client";

import { useState } from "react";

type Mode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");

  // Connexion
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Inscription
  const [registerName, setRegisterName] = useState("");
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

  async function handleLogin(e: React.FormEvent) {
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

  async function handleRegister(e: React.FormEvent) {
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
    <>
      <style jsx>{`
        .auth-container {
          animation: containerAppear 0.7s ease-out;
        }

        .form-panel {
          transition:
            opacity 0.45s ease,
            transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .form-visible {
          opacity: 1;
          transform: translateX(0) scale(1);
        }

        .form-hidden-left {
          opacity: 0;
          transform: translateX(-35px) scale(0.97);
          pointer-events: none;
        }

        .form-hidden-right {
          opacity: 0;
          transform: translateX(35px) scale(0.97);
          pointer-events: none;
        }

        .decorative-panel {
          transition:
            transform 0.75s cubic-bezier(0.22, 1, 0.36, 1),
            background 0.6s ease;
        }

        .decor-login {
          transform: translateX(0);
        }

        .decor-register {
          transform: translateX(-100%);
        }

        .orb {
          animation: floatOrb 7s ease-in-out infinite;
        }

        .orb-delay {
          animation-delay: -3s;
        }

        .pulse-line {
          animation: pulseLine 3s ease-in-out infinite;
        }

        .input-field {
          transition:
            border-color 0.25s ease,
            box-shadow 0.25s ease,
            transform 0.2s ease;
        }

        .input-field:focus {
          transform: translateY(-1px);
          box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.08);
        }

        .submit-button {
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            opacity 0.25s ease;
        }

        .submit-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(34, 211, 238, 0.18);
        }

        .submit-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .switch-button {
          transition:
            color 0.2s ease,
            transform 0.2s ease;
        }

        .switch-button:hover {
          transform: translateX(2px);
        }

        @keyframes containerAppear {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes floatOrb {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }

          50% {
            transform: translate(25px, -20px) scale(1.08);
          }
        }

        @keyframes pulseLine {
          0%,
          100% {
            opacity: 0.25;
            transform: scaleX(0.85);
          }

          50% {
            opacity: 0.8;
            transform: scaleX(1);
          }
        }

        @media (max-width: 768px) {
          .auth-container {
            min-height: auto;
          }
        }
      `}</style>

      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-8 sm:px-6">

        {/* Glow principal */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent-cyan/10 blur-[120px]" />

        {/* Petit glow violet */}
        <div className="pointer-events-none absolute bottom-[-200px] left-[-100px] h-[400px] w-[400px] rounded-full bg-accent-violet/10 blur-[120px]" />

        {/* Container */}
        <div
          className="
            auth-container
            relative
            z-10
            grid
            w-full
            max-w-5xl
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-surface/95
            shadow-2xl
            backdrop-blur-xl
            md:grid-cols-2
          "
        >

          {/* ================================================== */}
          {/* FORMULAIRE                                         */}
          {/* ================================================== */}

          <div className="relative min-h-[620px] overflow-hidden">

            {/* ================= CONNEXION ================= */}

            <div
              className={`
                form-panel
                absolute
                inset-0
                flex
                flex-col
                justify-center
                p-7
                sm:p-10
                lg:p-12
                ${
                  mode === "login"
                    ? "form-visible"
                    : "form-hidden-left"
                }
              `}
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
                    Connectez-vous à votre espace de gestion
                    scolaire.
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
                      className="
                        input-field
                        w-full
                        rounded-xl
                        border
                        border-white/10
                        bg-background/70
                        px-4
                        py-3
                        text-sm
                        text-foreground
                        outline-none
                        placeholder:text-muted/50
                        focus:border-accent-cyan
                      "
                    />
                  </div>

                  {/* Password */}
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
                      className="
                        input-field
                        w-full
                        rounded-xl
                        border
                        border-white/10
                        bg-background/70
                        px-4
                        py-3
                        text-sm
                        text-foreground
                        outline-none
                        placeholder:text-muted/50
                        focus:border-accent-cyan
                      "
                    />
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                      {error}
                    </div>
                  )}

                  {/* Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="
                      submit-button
                      mt-1
                      w-full
                      rounded-xl
                      bg-accent-cyan
                      py-3
                      font-medium
                      text-background
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                    "
                  >
                    {loading
                      ? "Connexion..."
                      : "Se connecter"}
                  </button>
                </form>

                {/* Switch */}
                <div className="mt-8 text-center text-sm text-muted">
                  Vous n'avez pas encore de compte ?{" "}
                  <button
                    type="button"
                    onClick={() => switchMode("register")}
                    className="switch-button font-medium text-accent-cyan"
                  >
                    Créer un compte
                  </button>
                </div>

              </div>
            </div>

            {/* ================= INSCRIPTION ================= */}

            <div
              className={`
                form-panel
                absolute
                inset-0
                flex
                flex-col
                justify-center
                p-7
                sm:p-10
                lg:p-12
                ${
                  mode === "register"
                    ? "form-visible"
                    : "form-hidden-right"
                }
              `}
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
                    Créez votre compte pour accéder à la
                    plateforme.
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
                      className="
                        input-field
                        w-full
                        rounded-xl
                        border
                        border-white/10
                        bg-background/70
                        px-4
                        py-3
                        text-sm
                        text-foreground
                        outline-none
                        placeholder:text-muted/50
                        focus:border-accent-violet
                      "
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
                      className="
                        input-field
                        w-full
                        rounded-xl
                        border
                        border-white/10
                        bg-background/70
                        px-4
                        py-3
                        text-sm
                        text-foreground
                        outline-none
                        placeholder:text-muted/50
                        focus:border-accent-violet
                      "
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
                      className="
                        input-field
                        w-full
                        rounded-xl
                        border
                        border-white/10
                        bg-background/70
                        px-4
                        py-3
                        text-sm
                        text-foreground
                        outline-none
                        placeholder:text-muted/50
                        focus:border-accent-violet
                      "
                    />
                  </div>

                  {/* Confirm */}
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
                      className="
                        input-field
                        w-full
                        rounded-xl
                        border
                        border-white/10
                        bg-background/70
                        px-4
                        py-3
                        text-sm
                        text-foreground
                        outline-none
                        placeholder:text-muted/50
                        focus:border-accent-violet
                      "
                    />
                  </div>

                  {/* Messages */}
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

                  {/* Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="
                      submit-button
                      mt-1
                      w-full
                      rounded-xl
                      bg-accent-violet
                      py-3
                      font-medium
                      text-white
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                    "
                  >
                    {loading
                      ? "Création du compte..."
                      : "Créer mon compte"}
                  </button>
                </form>

                {/* Switch */}
                <div className="mt-6 text-center text-sm text-muted">
                  Vous avez déjà un compte ?{" "}
                  <button
                    type="button"
                    onClick={() => switchMode("login")}
                    className="switch-button font-medium text-accent-cyan"
                  >
                    Se connecter
                  </button>
                </div>

              </div>
            </div>

          </div>

          {/* ================================================== */}
          {/* PANNEAU DROIT ANIMÉ                                */}
          {/* ================================================== */}

          <div className="relative hidden overflow-hidden md:block">

            <div
              className={`
                decorative-panel
                absolute
                inset-0
                flex
                flex-col
                justify-between
                p-10
                lg:p-12
                ${
                  mode === "login"
                    ? "decor-login"
                    : "decor-register"
                }
              `}
            >

              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/20 via-surface to-accent-cyan/10" />

              {/* Orb cyan */}
              <div className="orb absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-cyan/20 blur-3xl" />

              {/* Orb violet */}
              <div className="orb orb-delay absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-violet/20 blur-3xl" />

              {/* Content */}
              <div className="relative z-10">

                <div className="mb-12">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-accent-cyan shadow-[0_0_20px_rgba(34,211,238,0.7)]" />

                    <span className="font-mono text-xs tracking-[0.3em] text-muted">
                      SCHOOL MANAGEMENT
                    </span>
                  </div>

                  <div className="pulse-line mb-8 h-px w-24 bg-accent-cyan" />

                  <h2 className="max-w-md font-display text-4xl font-semibold leading-tight text-foreground lg:text-5xl">
                    {mode === "login"
                      ? "Votre école. Votre espace. Votre contrôle."
                      : "Construisez votre espace scolaire."}
                  </h2>

                  <p className="mt-6 max-w-md text-sm leading-7 text-muted">
                    {mode === "login"
                      ? "Une plateforme moderne pour gérer les étudiants, les classes, les paiements et les informations scolaires depuis un seul endroit."
                      : "Rejoignez une plateforme pensée pour simplifier la gestion quotidienne de votre établissement."}
                  </p>
                </div>

                {/* Feature cards */}
                <div className="space-y-3">

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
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

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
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
              <div className="relative z-10">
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
      </div>
    </>
  );
}
```

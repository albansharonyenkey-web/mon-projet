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
    <main className="relative min-h-screen overflow-hidden bg-[#050914] text-white">

      {/* ===================================================== */}
      {/* BACKGROUND ALPHA                                      */}
      {/* ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Halo OR - haut gauche */}

        <div
          className="
            absolute
            -left-48
            -top-48
            h-[650px]
            w-[650px]
            rounded-full
            bg-[#D4AF37]/10
            blur-[170px]
          "
        />

        {/* Halo OR - bas droite */}

        <div
          className="
            absolute
            -bottom-48
            -right-48
            h-[650px]
            w-[650px]
            rounded-full
            bg-[#F5D76E]/8
            blur-[170px]
          "
        />

        {/* Halo rouge très discret */}

        <div
          className="
            absolute
            right-1/4
            top-1/3
            h-[350px]
            w-[350px]
            rounded-full
            bg-red-700/5
            blur-[140px]
          "
        />

        {/* Halo doré central */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[400px]
            w-[400px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#D4AF37]/5
            blur-[140px]
          "
        />

      </div>

      {/* ===================================================== */}
      {/* LIGNES DECORATIVES                                    */}
      {/* ===================================================== */}

      <div className="pointer-events-none absolute inset-0 opacity-[0.035]">

        <div
          className="
            absolute
            left-0
            top-1/4
            h-px
            w-full
            bg-[#D4AF37]
          "
        />

        <div
          className="
            absolute
            left-0
            top-3/4
            h-px
            w-full
            bg-[#D4AF37]
          "
        />

      </div>

      {/* ===================================================== */}
      {/* CONTENU                                               */}
      {/* ===================================================== */}

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">

        <div className="w-full max-w-5xl">

          {/* ================================================= */}
          {/* CARD PRINCIPALE                                    */}
          {/* ================================================= */}

          <div
            className="
              relative
              overflow-hidden
              rounded-[2rem]
              border
              border-[#D4AF37]/20
              bg-[#0b1020]/90
              shadow-[0_25px_100px_rgba(0,0,0,0.5)]
              backdrop-blur-2xl
            "
          >

            {/* ================================================= */}
            {/* NAVIGATION MOBILE                                */}
            {/* ================================================= */}

            <div className="flex border-b border-white/10 md:hidden">

              <button
                type="button"
                onClick={() => changeMode("login")}
                className={`
                  flex-1
                  py-4
                  text-sm
                  font-medium
                  transition
                  duration-300
                  ${
                    mode === "login"
                      ? "bg-[#D4AF37]/10 text-[#F5D76E]"
                      : "text-gray-400"
                  }
                `}
              >
                Connexion
              </button>

              <button
                type="button"
                onClick={() => changeMode("register")}
                className={`
                  flex-1
                  py-4
                  text-sm
                  font-medium
                  transition
                  duration-300
                  ${
                    mode === "register"
                      ? "bg-[#D4AF37]/10 text-[#F5D76E]"
                      : "text-gray-400"
                  }
                `}
              >
                Inscription
              </button>

            </div>

            {/* ================================================= */}
            {/* ESPACE PRINCIPAL                                  */}
            {/* ================================================= */}

            <div className="relative min-h-[680px]">

              {/* ================================================= */}
              {/* PRESENTATION ALPHA                               */}
              {/* ================================================= */}

              <section
                className={`
                  absolute
                  inset-y-0
                  hidden
                  w-1/2
                  flex-col
                  justify-center
                  border-[#D4AF37]/10
                  bg-gradient-to-br
                  from-[#D4AF37]/10
                  via-[#0b1020]
                  to-[#101525]
                  p-8
                  transition-all
                  duration-700
                  ease-in-out
                  md:flex
                  ${
                    mode === "login"
                      ? "right-0 border-l"
                      : "left-0 border-r"
                  }
                `}
              >

                <div className="mx-auto flex w-full max-w-md flex-col items-center text-center">

                  {/* ================================================= */}
                  {/* HALO DU LOGO                                     */}
                  {/* ================================================= */}

                  <div className="relative mb-7 h-[190px] w-[190px]">

                    {/* Glow principal */}

                    <div
                      className="
                        absolute
                        inset-[-45px]
                        rounded-full
                        bg-[#D4AF37]/10
                        blur-[60px]
                      "
                    />

                    {/* Glow secondaire */}

                    <div
                      className="
                        absolute
                        inset-[-20px]
                        rounded-full
                        bg-[#F5D76E]/5
                        blur-[35px]
                      "
                    />

                    {/* Logo */}

                    <Image
                      src="/alpha-logo.png"
                      alt="Logo ALPHA"
                      fill
                      priority
                      sizes="190px"
                      className="
                        relative
                        object-contain
                        drop-shadow-[0_0_30px_rgba(212,175,55,0.4)]
                      "
                    />

                  </div>

                  {/* ================================================= */}
                  {/* ALPHA                                             */}
                  {/* ================================================= */}

                  <h2
                    className="
                      font-display
                      text-5xl
                      font-black
                      tracking-[0.18em]
                      text-white
                    "
                  >
                    ALPHA
                  </h2>

                  {/* Ligne dorée */}

                  <div
                    className="
                      mt-4
                      h-px
                      w-24
                      bg-[#D4AF37]
                      shadow-[0_0_18px_rgba(212,175,55,0.8)]
                    "
                  />

                  {/* Slogan */}

                  <p
                    className="
                      mt-5
                      font-mono
                      text-[10px]
                      uppercase
                      tracking-[0.25em]
                      text-[#D4AF37]
                    "
                  >
                    Gestion scolaire nouvelle génération
                  </p>

                  {/* Description */}

                  <p
                    className="
                      mt-6
                      text-sm
                      leading-7
                      text-gray-400
                    "
                  >
                    Une plateforme moderne pour centraliser
                    la gestion de votre établissement scolaire,
                    vos étudiants, vos enseignants, vos classes
                    et vos paiements.
                  </p>

                  {/* ================================================= */}
                  {/* CARTE 1                                           */}
                  {/* ================================================= */}

                  <div
                    className="
                      mt-8
                      w-full
                      rounded-2xl
                      border
                      border-[#D4AF37]/15
                      bg-white/[0.035]
                      p-5
                      text-left
                      backdrop-blur-md
                      transition
                      duration-300
                      hover:border-[#D4AF37]/30
                      hover:bg-[#D4AF37]/5
                    "
                  >

                    <h3 className="font-medium text-white">
                      Gestion centralisée
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      Toutes vos informations scolaires
                      accessibles depuis un seul espace.
                    </p>

                  </div>

                  {/* ================================================= */}
                  {/* CARTE 2                                           */}
                  {/* ================================================= */}

                  <div
                    className="
                      mt-3
                      w-full
                      rounded-2xl
                      border
                      border-[#D4AF37]/15
                      bg-white/[0.035]
                      p-5
                      text-left
                      backdrop-blur-md
                      transition
                      duration-300
                      hover:border-[#D4AF37]/30
                      hover:bg-[#D4AF37]/5
                    "
                  >

                    <h3 className="font-medium text-white">
                      Une administration plus simple
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      Suivez vos étudiants, vos classes,
                      vos enseignants et vos paiements.
                    </p>

                  </div>

                </div>

              </section>

              {/* ================================================= */}
              {/* FORMULAIRE                                       */}
              {/* ================================================= */}

              <section
                className={`
                  absolute
                  inset-y-0
                  left-0
                  w-full
                  flex-col
                  justify-center
                  p-7
                  transition-all
                  duration-700
                  ease-in-out
                  sm:p-10
                  md:w-1/2
                  ${
                    mode === "login"
                      ? "md:left-0"
                      : "md:left-1/2"
                  }
                `}
              >

                <div className="mx-auto w-full max-w-md">

                  {/* ================================================= */}
                  {/* TITRE                                             */}
                  {/* ================================================= */}

                  <div className="mb-8">

                    <p
                      className="
                        font-mono
                        text-[11px]
                        uppercase
                        tracking-[0.25em]
                        text-[#D4AF37]
                      "
                    >
                      ALPHA
                    </p>

                    <h1
                      className="
                        mt-3
                        font-display
                        text-3xl
                        font-bold
                        text-white
                        sm:text-4xl
                      "
                    >
                      {mode === "login"
                        ? "Connexion"
                        : "Créer un compte"}
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {mode === "login"
                        ? "Accédez à votre espace de gestion scolaire."
                        : "Rejoignez ALPHA et commencez à gérer votre établissement."}
                    </p>

                  </div>

                  {/* ================================================= */}
                  {/* ERREUR                                            */}
                  {/* ================================================= */}

                  {error && (
                    <div
                      className="
                        mb-5
                        rounded-xl
                        border
                        border-red-500/20
                        bg-red-500/10
                        px-4
                        py-3
                        text-sm
                        text-red-400
                      "
                    >
                      {error}
                    </div>
                  )}

                  {/* ================================================= */}
                  {/* SUCCÈS                                            */}
                  {/* ================================================= */}

                  {success && (
                    <div
                      className="
                        mb-5
                        rounded-xl
                        border
                        border-[#D4AF37]/20
                        bg-[#D4AF37]/10
                        px-4
                        py-3
                        text-sm
                        text-[#F5D76E]
                      "
                    >
                      {success}
                    </div>
                  )}

                  {/* ================================================= */}
                  {/* CONNEXION                                         */}
                  {/* ================================================= */}

                  {mode === "login" ? (

                    <form
                      onSubmit={handleLogin}
                      className="flex flex-col gap-5"
                    >

                      {/* EMAIL */}

                      <div>

                        <label
                          htmlFor="login-email"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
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
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* MOT DE PASSE */}

                      <div>

                        <label
                          htmlFor="login-password"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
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
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* SE SOUVENIR */}

                      <label
                        className="
                          flex
                          cursor-pointer
                          items-center
                          gap-3
                          text-sm
                          text-gray-400
                        "
                      >

                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(event) =>
                            setRememberMe(
                              event.target.checked
                            )
                          }
                          className="
                            h-4
                            w-4
                            accent-[#D4AF37]
                          "
                        />

                        Se souvenir de moi

                      </label>

                      {/* BOUTON */}

                      <button
                        type="submit"
                        disabled={loading}
                        className="
                          mt-1
                          w-full
                          rounded-full
                          bg-[#D4AF37]
                          py-3.5
                          text-sm
                          font-semibold
                          text-[#050914]
                          shadow-lg
                          shadow-[#D4AF37]/20
                          transition
                          duration-300
                          hover:-translate-y-0.5
                          hover:bg-[#F5D76E]
                          hover:shadow-[#D4AF37]/40
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                        "
                      >
                        {loading
                          ? "Connexion..."
                          : "Se connecter"}
                      </button>

                      {/* CHANGEMENT */}

                      <div className="mt-3 text-center">

                        <p className="text-sm text-gray-500">
                          Vous n'avez pas encore de compte ?
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            changeMode("register")
                          }
                          className="
                            mt-2
                            text-sm
                            font-medium
                            text-[#D4AF37]
                            transition
                            hover:text-[#F5D76E]
                            hover:underline
                          "
                        >
                          Créer un compte
                        </button>

                      </div>

                    </form>

                  ) : (

                    /* ================================================= */
                    /* INSCRIPTION                                       */
                    /* ================================================= */

                    <form
                      onSubmit={handleRegister}
                      className="flex flex-col gap-4"
                    >

                      {/* NOM */}

                      <div>

                        <label
                          htmlFor="register-name"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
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
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* EMAIL */}

                      <div>

                        <label
                          htmlFor="register-email"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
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
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* MOT DE PASSE */}

                      <div>

                        <label
                          htmlFor="register-password"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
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
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* CONFIRMATION */}

                      <div>

                        <label
                          htmlFor="register-confirm"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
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
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* SE SOUVENIR */}

                      <label
                        className="
                          mt-1
                          flex
                          cursor-pointer
                          items-center
                          gap-3
                          text-sm
                          text-gray-400
                        "
                      >

                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(event) =>
                            setRememberMe(
                              event.target.checked
                            )
                          }
                          className="
                            h-4
                            w-4
                            accent-[#D4AF37]
                          "
                        />

                        Se souvenir de moi

                      </label>

                      {/* BOUTON */}

                      <button
                        type="submit"
                        disabled={loading}
                        className="
                          mt-1
                          w-full
                          rounded-full
                          bg-[#D4AF37]
                          py-3.5
                          text-sm
                          font-semibold
                          text-[#050914]
                          shadow-lg
                          shadow-[#D4AF37]/20
                          transition
                          duration-300
                          hover:-translate-y-0.5
                          hover:bg-[#F5D76E]
                          hover:shadow-[#D4AF37]/40
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                        "
                      >
                        {loading
                          ? "Création du compte..."
                          : "Créer mon compte"}
                      </button>

                      {/* CHANGEMENT */}

                      <div className="mt-2 text-center">

                        <p className="text-sm text-gray-500">
                          Vous avez déjà un compte ?
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            changeMode("login")
                          }
                          className="
                            mt-2
                            text-sm
                            font-medium
                            text-[#D4AF37]
                            transition
                            hover:text-[#F5D76E]
                            hover:underline
                          "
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

          {/* ================================================= */}
          {/* FOOTER                                            */}
          {/* ================================================= */}

          <p
            className="
              mt-5
              text-center
              font-mono
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-gray-600
            "
          >
            ALPHA — Gestion scolaire nouvelle génération
          </p>

        </div>

      </div>

    </main>
  );
}
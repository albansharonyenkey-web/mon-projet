"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";

type AuthMode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>("login");

  // Connexion
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Inscription
  const [name, setName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // États
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Charger l'email sauvegardé
  useEffect(() => {
    const savedEmail = localStorage.getItem("savedEmail");
    const remembered = localStorage.getItem("rememberMe");

    if (remembered === "true" && savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  function changeMode(newMode: AuthMode) {
    setMode(newMode);
    setError("");
    setSuccess("");
  }

  // =========================
  // CONNEXION
  // =========================

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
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

      if (!response.ok) {
        throw new Error("Email ou mot de passe incorrect.");
      }

      const data = await response.json();

      if (!data.token) {
        throw new Error("Le serveur n'a pas retourné de token.");
      }

      localStorage.setItem("token", data.token);

      if (data.role) {
        localStorage.setItem("role", data.role);
      }

      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
        localStorage.setItem("savedEmail", email);
      } else {
        localStorage.removeItem("rememberMe");
        localStorage.removeItem("savedEmail");
      }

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

  // =========================
  // INSCRIPTION
  // =========================

  async function handleRegister(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (registerPassword.length < 6) {
      setError(
        "Le mot de passe doit contenir au moins 6 caractères."
      );
      return;
    }

    if (registerPassword !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setRegisterLoading(true);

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
        let message = "Impossible de créer le compte.";

        try {
          const data = await response.json();

          if (data.message) {
            message = data.message;
          }
        } catch {
          // Réponse non JSON
        }

        throw new Error(message);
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
      }, 1500);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setRegisterLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050914] text-white">

      {/* ============================= */}
      {/* BACKGROUND */}
      {/* ============================= */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <div
          className="
            absolute
            -left-60
            -top-60
            h-[650px]
            w-[650px]
            rounded-full
            bg-[#D4AF37]/10
            blur-[170px]
          "
        />

        <div
          className="
            absolute
            -bottom-60
            -right-60
            h-[650px]
            w-[650px]
            rounded-full
            bg-[#D4AF37]/8
            blur-[170px]
          "
        />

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
            bg-[#F5D76E]/5
            blur-[140px]
          "
        />

      </div>

      {/* ============================= */}
      {/* HEADER */}
      {/* ============================= */}

      <header className="relative z-20 px-5 py-5 sm:px-8">

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            items-center
            justify-between
          "
        >

          <button
            type="button"
            onClick={() => changeMode("login")}
            className="
              group
              relative
              flex
              items-center
            "
          >

            <span
              className="
                absolute
                -inset-4
                rounded-full
                bg-[#D4AF37]/10
                opacity-0
                blur-xl
                transition
                duration-500
                group-hover:opacity-100
              "
            />

            <span
              className="
                relative
                font-serif
                text-3xl
                font-black
                italic
                tracking-[0.12em]
                text-[#F5D76E]
                drop-shadow-[0_0_12px_rgba(212,175,55,0.35)]
                transition
                duration-300
                group-hover:scale-105
              "
            >
              ALPHA
            </span>

          </button>

          <div
            className="
              hidden
              rounded-full
              border
              border-white/10
              bg-white/[0.03]
              p-1
              backdrop-blur-xl
              sm:flex
            "
          >

            <button
              type="button"
              onClick={() => changeMode("login")}
              className={`
                rounded-full
                px-5
                py-2
                text-xs
                font-medium
                transition
                duration-300
                ${
                  mode === "login"
                    ? "bg-[#D4AF37] text-[#050914]"
                    : "text-gray-400 hover:text-white"
                }
              `}
            >
              Connexion
            </button>

            <button
              type="button"
              onClick={() => changeMode("register")}
              className={`
                rounded-full
                px-5
                py-2
                text-xs
                font-medium
                transition
                duration-300
                ${
                  mode === "register"
                    ? "bg-[#D4AF37] text-[#050914]"
                    : "text-gray-400 hover:text-white"
                }
              `}
            >
              Inscription
            </button>

          </div>

        </div>

      </header>

      {/* ============================= */}
      {/* CONTENU PRINCIPAL */}
      {/* ============================= */}

      <section
        className="
          relative
          z-10
          flex
          min-h-[calc(100vh-90px)]
          items-center
          justify-center
          px-4
          pb-10
          pt-4
          sm:px-8
        "
      >

        <div
          className="
            relative
            mx-auto
            w-full
            max-w-6xl
            overflow-hidden
            rounded-[2rem]
            border
            border-white/10
            bg-white/[0.025]
            shadow-[0_30px_100px_rgba(0,0,0,0.5)]
            backdrop-blur-2xl
          "
        >

          <div className="relative min-h-[680px] w-full">

            {/* ======================================= */}
            {/* PAGE CONNEXION */}
            {/* ======================================= */}

            <div
              className={`
                absolute
                inset-0
                grid
                min-h-[680px]
                w-full
                transition-all
                duration-700
                ease-[cubic-bezier(0.22,1,0.36,1)]
                lg:grid-cols-2
                ${
                  mode === "login"
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-full opacity-0 pointer-events-none"
                }
              `}
            >

              {/* FORMULAIRE */}

              <div
                className="
                  flex
                  min-h-[680px]
                  items-center
                  justify-center
                  p-6
                  sm:p-10
                  lg:p-14
                "
              >

                <div className="w-full max-w-md">

                  <div className="mb-7">

                    <p
                      className="
                        text-[10px]
                        uppercase
                        tracking-[0.3em]
                        text-[#D4AF37]
                      "
                    >
                      Bienvenue sur ALPHA
                    </p>

                    <h1
                      className="
                        mt-3
                        text-3xl
                        font-bold
                        text-white
                        sm:text-4xl
                      "
                    >
                      Se connecter
                    </h1>

                    <p
                      className="
                        mt-2
                        text-sm
                        leading-6
                        text-gray-400
                      "
                    >
                      Accédez à votre espace de gestion scolaire.
                    </p>

                  </div>

                  <form
                    onSubmit={handleLogin}
                    className="space-y-5"
                  >

                    <div>

                      <label
                        className="
                          mb-2
                          block
                          text-[10px]
                          uppercase
                          tracking-wider
                          text-gray-400
                        "
                      >
                        EMAIL
                      </label>

                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(event) =>
                          setEmail(event.target.value)
                        }
                        placeholder="vous@ecole.tg"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-white/10
                          bg-[#050914]/80
                          px-4
                          text-sm
                          text-white
                          outline-none
                          transition
                          placeholder:text-gray-600
                          focus:border-[#D4AF37]/60
                          focus:ring-1
                          focus:ring-[#D4AF37]/20
                        "
                      />

                    </div>

                    <div>

                      <label
                        className="
                          mb-2
                          block
                          text-[10px]
                          uppercase
                          tracking-wider
                          text-gray-400
                        "
                      >
                        MOT DE PASSE
                      </label>

                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(event) =>
                          setPassword(event.target.value)
                        }
                        placeholder="••••••••"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-white/10
                          bg-[#050914]/80
                          px-4
                          text-sm
                          text-white
                          outline-none
                          transition
                          placeholder:text-gray-600
                          focus:border-[#D4AF37]/60
                          focus:ring-1
                          focus:ring-[#D4AF37]/20
                        "
                      />

                    </div>

                    <label
                      className="
                        flex
                        cursor-pointer
                        items-center
                        gap-3
                        text-xs
                        text-gray-400
                      "
                    >

                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(event) =>
                          setRememberMe(event.target.checked)
                        }
                        className="
                          h-4
                          w-4
                          accent-[#D4AF37]
                        "
                      />

                      Se souvenir de moi

                    </label>

                    {error && mode === "login" && (
                      <div
                        className="
                          rounded-xl
                          border
                          border-red-500/20
                          bg-red-500/10
                          px-4
                          py-3
                          text-xs
                          text-red-400
                        "
                      >
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="
                        h-12
                        w-full
                        rounded-full
                        bg-[#D4AF37]
                        text-sm
                        font-semibold
                        text-[#050914]
                        shadow-lg
                        shadow-[#D4AF37]/20
                        transition
                        duration-300
                        hover:-translate-y-0.5
                        hover:bg-[#F5D76E]
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                      "
                    >
                      {loading
                        ? "Connexion..."
                        : "Se connecter"}
                    </button>

                  </form>

                  <div className="mt-6 text-center">

                    <p className="text-xs text-gray-500">
                      Vous n'avez pas encore de compte ?
                    </p>

                    <button
                      type="button"
                      onClick={() => changeMode("register")}
                      className="
                        mt-1
                        text-sm
                        font-medium
                        text-[#D4AF37]
                        hover:text-[#F5D76E]
                      "
                    >
                      Créer un compte
                    </button>

                  </div>

                </div>

              </div>

              {/* PRESENTATION */}

              <div
                className="
                  hidden
                  min-h-[680px]
                  items-center
                  justify-center
                  border-l
                  border-white/5
                  bg-gradient-to-br
                  from-[#D4AF37]/10
                  via-transparent
                  to-[#D4AF37]/5
                  p-10
                  lg:flex
                "
              >
                <AlphaPresentation />
              </div>

            </div>

            {/* ======================================= */}
            {/* PAGE INSCRIPTION */}
            {/* ======================================= */}

            <div
              className={`
                absolute
                inset-0
                grid
                min-h-[680px]
                w-full
                transition-all
                duration-700
                ease-[cubic-bezier(0.22,1,0.36,1)]
                lg:grid-cols-2
                ${
                  mode === "register"
                    ? "translate-x-0 opacity-100"
                    : "translate-x-full opacity-0 pointer-events-none"
                }
              `}
            >

              {/* PRESENTATION GAUCHE */}

              <div
                className="
                  hidden
                  min-h-[680px]
                  items-center
                  justify-center
                  border-r
                  border-white/5
                  bg-gradient-to-br
                  from-[#D4AF37]/10
                  via-transparent
                  to-[#D4AF37]/5
                  p-10
                  lg:flex
                "
              >
                <AlphaPresentation />
              </div>

              {/* FORMULAIRE DROITE */}

              <div
                className="
                  flex
                  min-h-[680px]
                  items-center
                  justify-center
                  overflow-hidden
                  p-4
                  sm:p-7
                  lg:p-10
                "
              >

                <div
                  className="
                    relative
                    w-full
                    max-w-md
                    overflow-hidden
                    rounded-3xl
                    border
                    border-[#D4AF37]/20
                    bg-white/[0.035]
                    p-5
                    shadow-[0_20px_70px_rgba(0,0,0,0.35)]
                    backdrop-blur-xl
                    sm:p-7
                    lg:p-8
                  "
                >

                  <div
                    className="
                      pointer-events-none
                      absolute
                      -right-24
                      -top-24
                      h-48
                      w-48
                      rounded-full
                      bg-[#D4AF37]/10
                      blur-[80px]
                    "
                  />

                  <div
                    className="
                      pointer-events-none
                      absolute
                      -bottom-24
                      -left-24
                      h-48
                      w-48
                      rounded-full
                      bg-[#D4AF37]/5
                      blur-[80px]
                    "
                  />

                  <div className="relative z-10 w-full">

                    <div className="text-center">

                      <p
                        className="
                          text-[10px]
                          uppercase
                          tracking-[0.3em]
                          text-[#D4AF37]
                        "
                      >
                        Bienvenue chez ALPHA
                      </p>

                      <h2
                        className="
                          mt-2
                          text-2xl
                          font-bold
                          text-white
                          sm:text-3xl
                        "
                      >
                        Créer un compte
                      </h2>

                      <p
                        className="
                          mx-auto
                          mt-2
                          max-w-sm
                          text-xs
                          leading-5
                          text-gray-400
                        "
                      >
                        Rejoignez ALPHA et découvrez
                        une nouvelle façon de gérer
                        votre établissement scolaire.
                      </p>

                    </div>

                    <form
                      onSubmit={handleRegister}
                      className="mt-5 space-y-3"
                    >

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            uppercase
                            tracking-wider
                            text-gray-400
                          "
                        >
                          NOM COMPLET
                        </label>

                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(event) =>
                            setName(event.target.value)
                          }
                          placeholder="Votre nom complet"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/80
                            px-4
                            text-sm
                            text-white
                            outline-none
                            transition
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]/60
                            focus:ring-1
                            focus:ring-[#D4AF37]/20
                          "
                        />

                      </div>

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            uppercase
                            tracking-wider
                            text-gray-400
                          "
                        >
                          EMAIL
                        </label>

                        <input
                          type="email"
                          required
                          value={registerEmail}
                          onChange={(event) =>
                            setRegisterEmail(event.target.value)
                          }
                          placeholder="vous@ecole.tg"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/80
                            px-4
                            text-sm
                            text-white
                            outline-none
                            transition
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]/60
                            focus:ring-1
                            focus:ring-[#D4AF37]/20
                          "
                        />

                      </div>

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            uppercase
                            tracking-wider
                            text-gray-400
                          "
                        >
                          MOT DE PASSE
                        </label>

                        <input
                          type="password"
                          required
                          value={registerPassword}
                          onChange={(event) =>
                            setRegisterPassword(event.target.value)
                          }
                          placeholder="••••••••"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/80
                            px-4
                            text-sm
                            text-white
                            outline-none
                            transition
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]/60
                            focus:ring-1
                            focus:ring-[#D4AF37]/20
                          "
                        />

                      </div>

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            uppercase
                            tracking-wider
                            text-gray-400
                          "
                        >
                          CONFIRMER LE MOT DE PASSE
                        </label>

                        <input
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(event) =>
                            setConfirmPassword(event.target.value)
                          }
                          placeholder="••••••••"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/80
                            px-4
                            text-sm
                            text-white
                            outline-none
                            transition
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]/60
                            focus:ring-1
                            focus:ring-[#D4AF37]/20
                          "
                        />

                      </div>

                      <label
                        className="
                          flex
                          cursor-pointer
                          items-center
                          justify-center
                          gap-2
                          pt-1
                          text-xs
                          text-gray-400
                        "
                      >

                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(event) =>
                            setRememberMe(event.target.checked)
                          }
                          className="
                            h-4
                            w-4
                            accent-[#D4AF37]
                          "
                        />

                        Se souvenir de moi

                      </label>

                      {error && mode === "register" && (
                        <div
                          className="
                            rounded-xl
                            border
                            border-red-500/20
                            bg-red-500/10
                            px-3
                            py-2
                            text-center
                            text-xs
                            text-red-400
                          "
                        >
                          {error}
                        </div>
                      )}

                      {success && (
                        <div
                          className="
                            rounded-xl
                            border
                            border-[#D4AF37]/20
                            bg-[#D4AF37]/10
                            px-3
                            py-2
                            text-center
                            text-xs
                            text-[#F5D76E]
                          "
                        >
                          {success}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={registerLoading}
                        className="
                          h-11
                          w-full
                          rounded-full
                          bg-[#D4AF37]
                          text-sm
                          font-semibold
                          text-[#050914]
                          shadow-lg
                          shadow-[#D4AF37]/20
                          transition
                          duration-300
                          hover:-translate-y-0.5
                          hover:bg-[#F5D76E]
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                        "
                      >
                        {registerLoading
                          ? "Création du compte..."
                          : "Créer mon compte"}
                      </button>

                    </form>

                    <div className="mt-4 text-center">

                      <p className="text-xs text-gray-500">
                        Vous avez déjà un compte ?
                      </p>

                      <button
                        type="button"
                        onClick={() => changeMode("login")}
                        className="
                          mt-1
                          text-sm
                          font-medium
                          text-[#D4AF37]
                          transition
                          hover:text-[#F5D76E]
                        "
                      >
                        Se connecter
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ============================= */}
      {/* FOOTER */}
      {/* ============================= */}

      <footer className="relative z-10 px-6 pb-5 text-center">

        <p
          className="
            text-[9px]
            uppercase
            tracking-[0.25em]
            text-gray-600
          "
        >
          ALPHA
        </p>

        <p className="mt-1 text-[10px] text-gray-600">
          L'EXCELLENCE ET LA RÉUSSITE DE VOS ENFANTS
        </p>

      </footer>

    </main>
  );
}


/* ========================================================= */
/* PRÉSENTATION ALPHA                                        */
/* ========================================================= */

function AlphaPresentation() {
  return (
    <div
      className="
        flex
        w-full
        max-w-md
        flex-col
        items-center
        text-center
      "
    >

      {/* LOGO */}

      <div
        className="
          relative
          h-40
          w-40
          sm:h-48
          sm:w-48
        "
      >

        <div
          className="
            absolute
            -inset-8
            rounded-full
            bg-[#D4AF37]/10
            blur-[60px]
          "
        />

        <Image
          src="/alpha-logo.png"
          alt="Logo ALPHA"
          fill
          priority
          sizes="192px"
          className="
            object-contain
            drop-shadow-[0_0_35px_rgba(212,175,55,0.45)]
          "
        />

      </div>

      {/* ALPHA */}

      <p
        className="
          mt-6
          font-serif
          text-2xl
          font-black
          italic
          tracking-[0.18em]
          text-[#F5D76E]
          drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]
        "
      >
        ALPHA
      </p>

      {/* TITRE */}

      <h2
        className="
          mt-3
          text-4xl
          font-black
          leading-tight
          text-white
          sm:text-5xl
        "
      >
        L'école
        <br />
        <span
          className="
            bg-gradient-to-r
            from-[#D4AF37]
            via-[#F5D76E]
            to-[#D4AF37]
            bg-clip-text
            text-transparent
          "
        >
          autrement.
        </span>
      </h2>

      {/* SOUS-TITRE */}

      <p
        className="
          mt-5
          text-xs
          font-semibold
          uppercase
          leading-6
          tracking-[0.16em]
          text-[#F5D76E]
        "
      >
        L'EXCELLENCE ET LA RÉUSSITE
        <br />
        DE VOS ENFANTS
      </p>

      {/* SÉPARATEUR */}

      <div
        className="
          mt-5
          h-px
          w-20
          bg-[#D4AF37]
          shadow-[0_0_15px_rgba(212,175,55,0.7)]
        "
      />

      {/* DESCRIPTION */}

      <p
        className="
          mt-5
          max-w-sm
          text-sm
          leading-7
          text-gray-400
        "
      >
        Une plateforme moderne pensée pour
        accompagner les établissements scolaires
        dans leur transformation numérique.
      </p>

    </div>
  );
}
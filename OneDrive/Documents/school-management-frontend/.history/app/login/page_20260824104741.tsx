"use client";

import Image from "next/image";
import { useState } from "react";

type AuthMode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>("login");

  // ==============================
  // CONNEXION
  // ==============================

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ==============================
  // INSCRIPTION
  // ==============================

  const [name, setName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // ==============================
  // ÉTAT GÉNÉRAL
  // ==============================

  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);

  // ==============================
  // CHANGEMENT DE MODE
  // ==============================

  function changeMode(newMode: AuthMode) {
    setError("");
    setSuccess("");
    setMode(newMode);
  }

  // ==============================
  // CONNEXION
  // ==============================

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

  // ==============================
  // INSCRIPTION
  // ==============================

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

    setRegisterLoading(true);

    try {
      /*
       * ADAPTE CETTE URL SI TON BACKEND
       * UTILISE UNE AUTRE ROUTE POUR L'INSCRIPTION.
       */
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
          // Réponse sans JSON
        }

        throw new Error(message);
      }

      setSuccess(
        "Votre compte a été créé avec succès. Vous pouvez maintenant vous connecter."
      );

      setName("");
      setRegisterEmail("");
      setRegisterPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        setMode("login");
      }, 1200);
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
    <main className="relative min-h-screen overflow-hidden bg-[#050914] text-white">

      {/* ===================================================== */}
      {/* BACKGROUND                                            */}
      {/* ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div
          className="
            absolute
            -left-56
            -top-56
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
            -bottom-56
            -right-56
            h-[650px]
            w-[650px]
            rounded-full
            bg-[#F5D76E]/8
            blur-[170px]
          "
        />

        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[450px]
            w-[450px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#D4AF37]/5
            blur-[150px]
          "
        />

      </div>

      {/* ===================================================== */}
      {/* HEADER                                                */}
      {/* ===================================================== */}

      <header className="relative z-30 px-6 py-6 sm:px-10">

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            items-center
            justify-between
          "
        >

          {/* WORDMARK */}

          <button
            type="button"
            onClick={() => setMode("login")}
            className="
              group
              relative
              flex
              items-center
              gap-3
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
                text-2xl
                font-black
                italic
                tracking-[0.12em]
                text-[#F5D76E]
                drop-shadow-[0_0_10px_rgba(212,175,55,0.25)]
                transition-all
                duration-300
                group-hover:scale-105
                group-hover:text-[#FFE9A3]
                sm:text-3xl
              "
            >
              ALPHA
            </span>

            <span
              className="
                hidden
                h-px
                w-8
                bg-gradient-to-r
                from-[#D4AF37]
                to-transparent
                sm:block
              "
            />

            <span
              className="
                hidden
                text-[8px]
                uppercase
                tracking-[0.22em]
                text-gray-500
                sm:block
              "
            >
              School
            </span>

          </button>

          {/* MODE */}

          <div
            className="
              hidden
              rounded-full
              border
              border-white/10
              bg-white/[0.025]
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
              Créer un compte
            </button>

          </div>

        </div>

      </header>

      {/* ===================================================== */}
      {/* AUTHENTIFICATION                                      */}
      {/* ===================================================== */}

      <section
        className="
          relative
          z-10
          flex
          min-h-[calc(100vh-100px)]
          items-center
          justify-center
          px-5
          pb-12
          pt-4
          sm:px-8
        "
      >

        <div
          className="
            relative
            mx-auto
            flex
            w-full
            max-w-6xl
            items-center
            justify-center
            overflow-hidden
            rounded-[2rem]
            border
            border-white/10
            bg-white/[0.025]
            shadow-[0_30px_100px_rgba(0,0,0,0.45)]
            backdrop-blur-2xl
          "
        >

          {/* ================================================= */}
          {/* CONTENEUR ANIMÉ                                   */}
          {/* ================================================= */}

          <div className="relative min-h-[680px] w-full overflow-hidden">

            {/* ================================================= */}
            {/* CONNEXION                                         */}
            {/* ================================================= */}

            <section
              className={`
                absolute
                inset-0
                grid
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

              {/* FORMULAIRE CONNEXION */}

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
                        font-mono
                        text-[10px]
                        uppercase
                        tracking-[0.25em]
                        text-[#D4AF37]
                      "
                    >
                      Bienvenue sur ALPHA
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
                      Se connecter
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      Accédez à votre espace de gestion scolaire.
                    </p>

                  </div>

                  <form
                    onSubmit={handleLogin}
                    className="space-y-5"
                  >

                    {/* EMAIL */}

                    <div>

                      <label
                        className="
                          mb-2
                          block
                          text-[10px]
                          font-medium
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
                        onChange={(e) =>
                          setEmail(e.target.value)
                        }
                        placeholder="vous@ecole.tg"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-white/10
                          bg-[#050914]/70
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

                    {/* PASSWORD */}

                    <div>

                      <label
                        className="
                          mb-2
                          block
                          text-[10px]
                          font-medium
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
                        onChange={(e) =>
                          setPassword(e.target.value)
                        }
                        placeholder="••••••••"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-white/10
                          bg-[#050914]/70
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

                    {/* REMEMBER */}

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
                        onChange={(e) =>
                          setRememberMe(e.target.checked)
                        }
                        className="
                          h-4
                          w-4
                          rounded
                          border-white/20
                          bg-[#050914]
                          accent-[#D4AF37]
                        "
                      />

                      Se souvenir de moi

                    </label>

                    {/* ERROR */}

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

                    {/* BUTTON */}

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
                        transition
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
                  p-12
                  lg:flex
                "
              >

                <Presentation />

              </div>

            </section>

            {/* ================================================= */}
            {/* INSCRIPTION                                       */}
            {/* ================================================= */}

            <section
              className={`
                absolute
                inset-0
                grid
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

              {/* PRESENTATION À GAUCHE */}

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
                  p-12
                  lg:flex
                "
              >

                <Presentation />

              </div>

              {/* ================================================= */}
              {/* FORMULAIRE INSCRIPTION                            */}
              {/* ================================================= */}

              <div
                className="
                  flex
                  min-h-[680px]
                  items-center
                  justify-center
                  overflow-hidden
                  p-5
                  sm:p-8
                  lg:p-10
                  xl:p-12
                "
              >

                <div
                  className="
                    relative
                    flex
                    w-full
                    max-w-md
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-3xl
                    border
                    border-[#D4AF37]/20
                    bg-white/[0.035]
                    p-5
                    shadow-[0_20px_70px_rgba(0,0,0,0.3)]
                    backdrop-blur-xl
                    sm:p-7
                    lg:p-8
                  "
                >

                  {/* Glow */}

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

                  {/* CONTENU */}

                  <div className="relative z-10 w-full">

                    <div className="text-center">

                      <p
                        className="
                          font-mono
                          text-[10px]
                          uppercase
                          tracking-[0.25em]
                          text-[#D4AF37]
                        "
                      >
                        Bienvenue chez ALPHA
                      </p>

                      <h2
                        className="
                          mt-2
                          font-display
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

                    {/* FORMULAIRE */}

                    <form
                      onSubmit={handleRegister}
                      className="mt-5 space-y-3"
                    >

                      {/* NOM */}

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            font-medium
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
                          onChange={(e) =>
                            setName(e.target.value)
                          }
                          placeholder="Votre nom complet"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/70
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

                      {/* EMAIL */}

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            font-medium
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
                          onChange={(e) =>
                            setRegisterEmail(e.target.value)
                          }
                          placeholder="vous@ecole.tg"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/70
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

                      {/* PASSWORD */}

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            font-medium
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
                          onChange={(e) =>
                            setRegisterPassword(e.target.value)
                          }
                          placeholder="••••••••"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/70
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

                      {/* CONFIRMATION */}

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            font-medium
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
                          onChange={(e) =>
                            setConfirmPassword(e.target.value)
                          }
                          placeholder="••••••••"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/70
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

                      {/* REMEMBER */}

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
                          onChange={(e) =>
                            setRememberMe(e.target.checked)
                          }
                          className="
                            h-4
                            w-4
                            rounded
                            border-white/20
                            bg-[#050914]
                            accent-[#D4AF37]
                          "
                        />

                        <span>
                          Se souvenir de moi
                        </span>

                      </label>

                      {/* ERROR */}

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

                      {/* SUCCESS */}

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

                      {/* BUTTON */}

                      <button
                        type="submit"
                        disabled={registerLoading}
                        className="
                          mt-1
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
                          hover:shadow-[#D4AF37]/40
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                        "
                      >
                        {registerLoading
                          ? "Création du compte..."
                          : "Créer mon compte"}
                      </button>

                    </form>

                    {/* RETOUR CONNEXION */}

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

            </section>

          </div>

        </div>

      </section>

      {/* ===================================================== */}
      {/* FOOTER                                                */}
      {/* ===================================================== */}

      <footer
        className="
          relative
          z-10
          border-t
          border-white/5
          px-6
          py-4
        "
      >

        <div className="text-center">

          <p
            className="
              text-[9px]
              uppercase
              tracking-[0.2em]
              text-gray-600
            "
          >
            ALPHA
          </p>

          <p className="mt-1 text-[10px] text-gray-600">
            L'excellence et la réussite de vos enfants
          </p>

        </div>

      </footer>

    </main>
  );
}


/* ========================================================= */
/* PRESENTATION ALPHA                                        */
/* ========================================================= */

function Presentation() {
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
            inset-[-35px]
            rounded-full
            bg-[#D4AF37]/10
            blur-[55px]
          "
        />

        <Image
          src="/alpha-logo.png"
          alt="Logo ALPHA"
          fill
          sizes="192px"
          className="
            object-contain
            drop-shadow-[0_0_35px_rgba(212,175,55,0.45)]
          "
        />

      </div>

      {/* TITRE */}

      <p
        className="
          mt-7
          font-mono
          text-[10px]
          uppercase
          tracking-[0.3em]
          text-[#D4AF37]
        "
      >
        ALPHA
      </p>

      <h2
        className="
          mt-3
          font-display
          text-4xl
          font-black
          leading-tight
          text-white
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
          font-medium
          uppercase
          tracking-[0.14em]
          text-[#F5D76E]
        "
      >
        L'EXCELLENCE ET LA RÉUSSITE
        <br />
        DE VOS ENFANTS
      </p>

      {/* LIGNE */}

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
          text-sm
          leading-7
          text-gray-400
        "
      >
        Une plateforme pensée pour accompagner
        les établissements scolaires dans leur
        transformation numérique.
      </p>

    </div>
  );
}
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  function discoverPlatform() {
    router.push("/login?mode=register");
  }

  function goToLogin() {
    router.push("/login");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050914] text-white">

      {/* ===================================================== */}
      {/* BACKGROUND ALPHA                                      */}
      {/* ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Halo doré haut gauche */}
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

        {/* Halo doré bas droite */}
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

        {/* Petite touche rouge */}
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

        {/* Glow central */}
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[500px]
            w-[500px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#D4AF37]/5
            blur-[150px]
          "
        />

      </div>

      {/* ===================================================== */}
      {/* NAVBAR                                                */}
      {/* ===================================================== */}

      <header className="relative z-20 px-6 py-6 sm:px-10">

        <div className="mx-auto flex max-w-7xl items-center justify-between">

          {/* Logo texte */}

          <button
            type="button"
            onClick={() => router.push("/")}
            className="
              flex
              items-center
              gap-3
              transition
              duration-300
              hover:opacity-80
            "
          >

            <span
              className="
                font-display
                text-xl
                font-black
                tracking-[0.18em]
                text-white
              "
            >
              ALPHA
            </span>

            <span
              className="
                hidden
                h-5
                w-px
                bg-[#D4AF37]/50
                sm:block
              "
            />

            <span
              className="
                hidden
                text-[10px]
                uppercase
                tracking-[0.2em]
                text-gray-500
                sm:block
              "
            >
              Gestion scolaire
            </span>

          </button>

          {/* Connexion */}

          <button
            type="button"
            onClick={goToLogin}
            className="
              rounded-full
              border
              border-[#D4AF37]/25
              bg-white/[0.03]
              px-5
              py-2.5
              text-sm
              font-medium
              text-gray-300
              backdrop-blur-md
              transition
              duration-300
              hover:border-[#D4AF37]/50
              hover:bg-[#D4AF37]/10
              hover:text-[#F5D76E]
            "
          >
            Se connecter
          </button>

        </div>

      </header>

      {/* ===================================================== */}
      {/* HERO                                                  */}
      {/* ===================================================== */}

      <section
        className="
          relative
          z-10
          flex
          min-h-[calc(100vh-90px)]
          items-center
          justify-center
          px-6
          pb-16
          pt-8
        "
      >

        <div
          className="
            mx-auto
            grid
            w-full
            max-w-6xl
            items-center
            gap-12
            lg:grid-cols-2
          "
        >

          {/* ================================================= */}
          {/* PRESENTATION                                      */}
          {/* ================================================= */}

          <div
            className="
              text-center
              lg:text-left
            "
          >

            {/* Petit label */}

            <div
              className="
                mb-6
                inline-flex
                items-center
                gap-3
                rounded-full
                border
                border-[#D4AF37]/20
                bg-[#D4AF37]/5
                px-4
                py-2
                backdrop-blur-md
              "
            >

              <span
                className="
                  h-1.5
                  w-1.5
                  rounded-full
                  bg-[#D4AF37]
                  shadow-[0_0_12px_rgba(212,175,55,0.8)]
                "
              />

              <span
                className="
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-[0.2em]
                  text-[#D4AF37]
                "
              >
                Bienvenue sur ALPHA
              </span>

            </div>

            {/* Titre */}

            <h1
              className="
                font-display
                text-5xl
                font-black
                leading-[1.05]
                tracking-tight
                text-white
                sm:text-6xl
                lg:text-7xl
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
            </h1>

            {/* Description */}

            <p
              className="
                mx-auto
                mt-7
                max-w-xl
                text-base
                leading-8
                text-gray-400
                sm:text-lg
                lg:mx-0
              "
            >
              ALPHA est une plateforme moderne conçue pour
              simplifier la gestion de votre établissement
              scolaire et réunir toutes vos informations
              au même endroit.
            </p>

            {/* ================================================= */}
            {/* BOUTONS                                           */}
            {/* ================================================= */}

            <div
              className="
                mt-9
                flex
                flex-col
                gap-3
                sm:flex-row
                lg:justify-start
              "
            >

              {/* Découvrir */}

              <button
                type="button"
                onClick={discoverPlatform}
                className="
                  rounded-full
                  bg-[#D4AF37]
                  px-8
                  py-3.5
                  text-sm
                  font-semibold
                  text-[#050914]
                  shadow-lg
                  shadow-[#D4AF37]/20
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#F5D76E]
                  hover:shadow-[#D4AF37]/40
                "
              >
                Découvrir la plateforme
              </button>

              {/* Connexion */}

              <button
                type="button"
                onClick={goToLogin}
                className="
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.03]
                  px-8
                  py-3.5
                  text-sm
                  font-medium
                  text-gray-300
                  backdrop-blur-md
                  transition
                  duration-300
                  hover:border-[#D4AF37]/30
                  hover:bg-[#D4AF37]/5
                  hover:text-[#F5D76E]
                "
              >
                J'ai déjà un compte
              </button>

            </div>

            {/* Petite information */}

            <p
              className="
                mt-5
                text-xs
                text-gray-600
              "
            >
              Une expérience pensée pour les établissements
              scolaires modernes.
            </p>

          </div>

          {/* ================================================= */}
          {/* LOGO / CARD ALPHA                                 */}
          {/* ================================================= */}

          <div className="flex justify-center lg:justify-end">

            <div
              className="
                relative
                w-full
                max-w-[460px]
                overflow-hidden
                rounded-[2rem]
                border
                border-[#D4AF37]/20
                bg-white/[0.035]
                p-8
                shadow-[0_30px_100px_rgba(0,0,0,0.45)]
                backdrop-blur-2xl
                sm:p-10
              "
            >

              {/* Glow interne */}

              <div
                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-1/2
                  h-[300px]
                  w-[300px]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-[#D4AF37]/10
                  blur-[90px]
                "
              />

              {/* Logo */}

              <div
                className="
                  relative
                  mx-auto
                  h-[250px]
                  w-[250px]
                  sm:h-[290px]
                  sm:w-[290px]
                "
              >

                <div
                  className="
                    absolute
                    inset-[-45px]
                    rounded-full
                    bg-[#D4AF37]/10
                    blur-[60px]
                  "
                />

                <Image
                  src="/alpha-logo.png"
                  alt="Logo de l'école ALPHA"
                  fill
                  priority
                  sizes="290px"
                  className="
                    relative
                    object-contain
                    drop-shadow-[0_0_35px_rgba(212,175,55,0.4)]
                  "
                />

              </div>

              {/* Ligne */}

              <div
                className="
                  relative
                  mx-auto
                  mt-3
                  h-px
                  w-24
                  bg-[#D4AF37]
                  shadow-[0_0_15px_rgba(212,175,55,0.8)]
                "
              />

              {/* Titre */}

              <h2
                className="
                  relative
                  mt-5
                  text-center
                  font-display
                  text-3xl
                  font-black
                  tracking-[0.2em]
                  text-white
                "
              >
                ALPHA
              </h2>

              {/* Slogan */}

              <p
                className="
                  relative
                  mt-3
                  text-center
                  font-mono
                  text-[9px]
                  uppercase
                  tracking-[0.22em]
                  text-[#D4AF37]
                "
              >
                Gestion scolaire nouvelle génération
              </p>

              {/* ================================================= */}
              {/* MINI FEATURES                                    */}
              {/* ================================================= */}

              <div
                className="
                  relative
                  mt-8
                  grid
                  grid-cols-2
                  gap-3
                "
              >

                <div
                  className="
                    rounded-xl
                    border
                    border-[#D4AF37]/10
                    bg-white/[0.025]
                    p-4
                    transition
                    duration-300
                    hover:border-[#D4AF37]/30
                    hover:bg-[#D4AF37]/5
                  "
                >

                  <p className="text-sm font-medium text-white">
                    Étudiants
                  </p>

                  <p className="mt-1 text-[11px] text-gray-500">
                    Suivi centralisé
                  </p>

                </div>

                <div
                  className="
                    rounded-xl
                    border
                    border-[#D4AF37]/10
                    bg-white/[0.025]
                    p-4
                    transition
                    duration-300
                    hover:border-[#D4AF37]/30
                    hover:bg-[#D4AF37]/5
                  "
                >

                  <p className="text-sm font-medium text-white">
                    Enseignants
                  </p>

                  <p className="mt-1 text-[11px] text-gray-500">
                    Gestion simplifiée
                  </p>

                </div>

                <div
                  className="
                    rounded-xl
                    border
                    border-[#D4AF37]/10
                    bg-white/[0.025]
                    p-4
                    transition
                    duration-300
                    hover:border-[#D4AF37]/30
                    hover:bg-[#D4AF37]/5
                  "
                >

                  <p className="text-sm font-medium text-white">
                    Classes
                  </p>

                  <p className="mt-1 text-[11px] text-gray-500">
                    Organisation efficace
                  </p>

                </div>

                <div
                  className="
                    rounded-xl
                    border
                    border-[#D4AF37]/10
                    bg-white/[0.025]
                    p-4
                    transition
                    duration-300
                    hover:border-[#D4AF37]/30
                    hover:bg-[#D4AF37]/5
                  "
                >

                  <p className="text-sm font-medium text-white">
                    Paiements
                  </p>

                  <p className="mt-1 text-[11px] text-gray-500">
                    Suivi sécurisé
                  </p>

                </div>

              </div>

            </div>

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
          py-5
        "
      >

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            items-center
            justify-between
            gap-3
            sm:flex-row
          "
        >

          <p
            className="
              font-mono
              text-[9px]
              uppercase
              tracking-[0.18em]
              text-gray-600
            "
          >
            ALPHA
          </p>

          <p
            className="
              text-[10px]
              text-gray-600
            "
          >
            Gestion scolaire nouvelle génération
          </p>

        </div>

      </footer>

    </main>
  );
}
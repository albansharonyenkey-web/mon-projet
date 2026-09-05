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

      {/* ================================================= */}
      {/* BACKGROUND                                        */}
      {/* ================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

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
            blur-[140px]
          "
        />

      </div>

      {/* ================================================= */}
      {/* NAVBAR                                            */}
      {/* ================================================= */}

      <header className="relative z-20 px-6 py-6 sm:px-10">

        <div className="mx-auto flex max-w-7xl items-center justify-between">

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

      {/* ================================================= */}
      {/* HERO                                               */}
      {/* ================================================= */}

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
          {/* PARTIE GAUCHE                                     */}
          {/* ================================================= */}

          <div className="text-center lg:text-left">

            {/* ================================================= */}
            {/* LOGO + SOUS TITRE                                 */}
            {/* ================================================= */}

            <div
              className="
                mb-8
                flex
                flex-col
                items-center
                lg:items-start
              "
            >

              {/* LOGO */}

              <div
                className="
                  relative
                  h-[115px]
                  w-[115px]
                  sm:h-[135px]
                  sm:w-[135px]
                "
              >

                {/* Glow */}

                <div
                  className="
                    absolute
                    inset-[-25px]
                    rounded-full
                    bg-[#D4AF37]/10
                    blur-[40px]
                  "
                />

                <Image
                  src="/alpha-logo.png"
                  alt="Logo ALPHA"
                  fill
                  priority
                  sizes="135px"
                  className="
                    relative
                    object-contain
                    drop-shadow-[0_0_30px_rgba(212,175,55,0.4)]
                  "
                />

              </div>

              {/* SOUS-TITRE */}

              <div className="mt-4">

                <p
                  className="
                    font-mono
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    text-[#D4AF37]
                  "
                >
                  Gestion scolaire nouvelle génération
                </p>

                <div
                  className="
                    mx-auto
                    mt-3
                    h-px
                    w-20
                    bg-[#D4AF37]
                    shadow-[0_0_15px_rgba(212,175,55,0.8)]
                    lg:mx-0
                  "
                />

              </div>

            </div>

            {/* ================================================= */}
            {/* TITRE                                             */}
            {/* ================================================= */}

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

            {/* ================================================= */}
            {/* DESCRIPTION                                       */}
            {/* ================================================= */}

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
          {/* PARTIE DROITE                                      */}
          {/* ================================================= */}

          <div className="flex justify-center lg:justify-end">

            <div
              className="
                relative
                flex
                min-h-[520px]
                w-full
                max-w-[460px]
                items-center
                justify-center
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

              {/* Glow principal */}

              <div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[360px]
                  w-[360px]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-[#D4AF37]/10
                  blur-[100px]
                "
              />

              {/* Cercle décoratif */}

              <div
                className="
                  absolute
                  h-[330px]
                  w-[330px]
                  rounded-full
                  border
                  border-[#D4AF37]/10
                "
              />

              <div
                className="
                  absolute
                  h-[260px]
                  w-[260px]
                  rounded-full
                  border
                  border-[#D4AF37]/10
                "
              />

              {/* LOGO CENTRAL */}

              <div
                className="
                  relative
                  h-[250px]
                  w-[250px]
                  sm:h-[290px]
                  sm:w-[290px]
                "
              >

                <Image
                  src="/alpha-logo.png"
                  alt="Logo ALPHA"
                  fill
                  priority
                  sizes="290px"
                  className="
                    object-contain
                    drop-shadow-[0_0_45px_rgba(212,175,55,0.5)]
                  "
                />

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* FOOTER                                             */}
      {/* ================================================= */}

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

          <p className="text-[10px] text-gray-600">
            Gestion scolaire nouvelle génération
          </p>

        </div>

      </footer>

    </main>
  );
}
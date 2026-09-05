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

        {/* Glow doré gauche */}

        <div
          className="
            absolute
            -left-64
            -top-64
            h-[700px]
            w-[700px]
            rounded-full
            bg-[#D4AF37]/10
            blur-[180px]
          "
        />

        {/* Glow doré droite */}

        <div
          className="
            absolute
            -bottom-64
            -right-64
            h-[700px]
            w-[700px]
            rounded-full
            bg-[#F5D76E]/8
            blur-[180px]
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
            blur-[160px]
          "
        />

        {/* Petite lumière décorative */}

        <div
          className="
            absolute
            left-[15%]
            top-[35%]
            h-2
            w-2
            rounded-full
            bg-[#D4AF37]/60
            shadow-[0_0_20px_rgba(212,175,55,0.8)]
          "
        />

        <div
          className="
            absolute
            right-[18%]
            top-[28%]
            h-1.5
            w-1.5
            rounded-full
            bg-[#F5D76E]/50
            shadow-[0_0_15px_rgba(245,215,110,0.7)]
          "
        />

      </div>

      {/* ================================================= */}
      {/* NAVBAR                                            */}
      {/* ================================================= */}

      <header className="relative z-20 px-6 py-6 sm:px-10">

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            items-center
            justify-between
          "
        >

          {/* ================================================= */}
          {/* WORDMARK ALPHA                                    */}
          {/* ================================================= */}

          <button
            type="button"
            onClick={() => router.push("/")}
            className="
              group
              relative
              flex
              items-center
              gap-3
              transition-all
              duration-300
            "
          >

            {/* Glow du logo */}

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

            {/* ALPHA stylisé */}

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
                group-hover:drop-shadow-[0_0_18px_rgba(212,175,55,0.65)]
                sm:text-3xl
              "
            >
              ALPHA
            </span>

            {/* Trait décoratif */}

            <span
              className="
                relative
                hidden
                h-px
                w-8
                bg-gradient-to-r
                from-[#D4AF37]
                to-transparent
                sm:block
              "
            />

            {/* Mini texte */}

            <span
              className="
                relative
                hidden
                text-[8px]
                font-medium
                uppercase
                tracking-[0.22em]
                text-gray-500
                sm:block
              "
            >
              School
            </span>

          </button>

          {/* ================================================= */}
          {/* BOUTON CONNEXION                                  */}
          {/* ================================================= */}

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
      {/* CONTENU PRINCIPAL                                 */}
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
          pb-20
          pt-6
        "
      >

        <div
          className="
            mx-auto
            flex
            w-full
            max-w-4xl
            flex-col
            items-center
            text-center
          "
        >

          {/* ================================================= */}
          {/* GRAND LOGO CENTRAL                                */}
          {/* ================================================= */}

          <div
            className="
              relative
              h-[190px]
              w-[190px]
              sm:h-[230px]
              sm:w-[230px]
              md:h-[270px]
              md:w-[270px]
              lg:h-[300px]
              lg:w-[300px]
            "
          >

            {/* Glow derrière le logo */}

            <div
              className="
                absolute
                inset-[-60px]
                rounded-full
                bg-[#D4AF37]/10
                blur-[70px]
              "
            />

            {/* Cercle lumineux */}

            <div
              className="
                absolute
                inset-[-15px]
                rounded-full
                border
                border-[#D4AF37]/10
              "
            />

            {/* Deuxième cercle */}

            <div
              className="
                absolute
                inset-[-30px]
                rounded-full
                border
                border-[#D4AF37]/5
              "
            />

            <Image
              src="/alpha-logo.png"
              alt="Logo ALPHA"
              fill
              priority
              sizes="300px"
              className="
                relative
                object-contain
                drop-shadow-[0_0_45px_rgba(212,175,55,0.5)]
              "
            />

          </div>

          {/* ================================================= */}
          {/* SOUS-TITRE                                         */}
          {/* ================================================= */}

          <div className="mt-5">

            <p
              className="
                font-mono
                text-[10px]
                uppercase
                tracking-[0.3em]
                text-[#D4AF37]
                sm:text-xs
              "
            >
              Gestion scolaire nouvelle génération
            </p>

            <div
              className="
                mx-auto
                mt-4
                h-px
                w-24
                bg-[#D4AF37]
                shadow-[0_0_18px_rgba(212,175,55,0.8)]
              "
            />

          </div>

          {/* ================================================= */}
          {/* TITRE                                               */}
          {/* ================================================= */}

          <h1
            className="
              mt-9
              font-display
              text-5xl
              font-black
              leading-[1.05]
              tracking-tight
              text-white
              sm:text-6xl
              md:text-7xl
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
          {/* DESCRIPTION                                         */}
          {/* ================================================= */}

          <p
            className="
              mt-7
              max-w-2xl
              text-base
              leading-8
              text-gray-400
              sm:text-lg
            "
          >
            ALPHA est une plateforme moderne conçue pour
            simplifier la gestion de votre établissement
            scolaire et réunir toutes vos informations
            au même endroit.
          </p>

          {/* ================================================= */}
          {/* BOUTONS                                             */}
          {/* ================================================= */}

          <div
            className="
              mt-9
              flex
              w-full
              max-w-md
              flex-col
              gap-3
              sm:flex-row
            "
          >

            {/* Découvrir */}

            <button
              type="button"
              onClick={discoverPlatform}
              className="
                flex-1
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

            {/* Compte existant */}

            <button
              type="button"
              onClick={goToLogin}
              className="
                flex-1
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

          {/* ================================================= */}
          {/* PETIT TEXTE                                        */}
          {/* ================================================= */}

          <p
            className="
              mt-6
              text-xs
              text-gray-600
            "
          >
            Une expérience pensée pour les établissements
            scolaires modernes.
          </p>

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
            justify-center
            gap-2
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
           L'EXCELLENCE ET LA REUSSITE DE VOS ENFANTS
          </p>

        </div>

      </footer>

    </main>
  );
}
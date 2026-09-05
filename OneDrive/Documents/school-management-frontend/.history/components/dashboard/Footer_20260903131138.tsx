"use client";

import {
  ArrowRight,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden rounded-t-[35px] bg-[#8F1D1D] text-white shadow-[0_-20px_60px_rgba(120,30,20,0.10)]">

      {/* ========================================================= */}
      {/* LOGO EN ARRIÈRE-PLAN                                    */}
      {/* ========================================================= */}

      <div
        className="
          pointer-events-none
          absolute
          right-[-80px]
          top-[-80px]
          h-[320px]
          w-[320px]
          opacity-[0.035]
        "
      >
        <Image
          src="/alpha-logo.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* ========================================================= */}
      {/* BANDE JAUNE                                             */}
      {/* ========================================================= */}

      <div className="relative bg-[#F5C928] px-6 py-6 text-gray-950 sm:px-10">
        <div className="mx-auto flex max-w-[1350px] flex-col items-center justify-between gap-5 md:flex-row">

          {/* GAUCHE */}

          <div className="flex items-center gap-4">

            <div
              className="
                flex
                h-12
                w-12
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-[#8F1D1D]
                text-yellow-300
              "
            >
              <Globe size={23} />
            </div>

            <div>
              <p
                className="
                  text-[9px]
                  font-black
                  uppercase
                  tracking-[0.2em]
                  text-red-800
                "
              >
                École Pilote et Innovante
              </p>

              <h2 className="mt-1 text-lg font-black sm:text-xl">
                Construisons ensemble l'avenir de nos élèves
              </h2>
            </div>

          </div>

          {/* BOUTON */}

          <a
            href="https://ecolealpha.com"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              inline-flex
              shrink-0
              items-center
              gap-3
              rounded-xl
              bg-[#8F1D1D]
              px-5
              py-3
              text-xs
              font-bold
              text-white
              shadow-lg
              transition
              hover:bg-[#721616]
            "
          >
            Découvrir L'École Alpha

            <ArrowRight
              size={15}
              className="
                transition-transform
                group-hover:translate-x-1
              "
            />
          </a>

        </div>
      </div>

      {/* ========================================================= */}
      {/* CONTENU PRINCIPAL                                       */}
      {/* ========================================================= */}

      <div className="relative px-6 py-10 sm:px-10 lg:px-12">

        <div
          className="
            mx-auto
            grid
            max-w-[1350px]
            gap-10
            md:grid-cols-2
            lg:grid-cols-[1.4fr_1fr_1fr]
          "
        >

          {/* =================================================== */}
          {/* COLONNE ALPHA                                      */}
          {/* =================================================== */}

          <div>

            <div className="flex items-center gap-3">

              <div
                className="
                  relative
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-xl
                  border
                  border-yellow-400/30
                  bg-yellow-400/10
                "
              >
                <Image
                  src="/alpha-logo.png"
                  alt="Logo ALPHA"
                  width={42}
                  height={42}
                  className="h-9 w-9 object-contain"
                />
              </div>

              <div>

                <h3
                  className="
                    text-xl
                    font-black
                    tracking-[0.08em]
                    text-yellow-300
                  "
                >
                  ALPHA
                </h3>

                <p
                  className="
                    text-[8px]
                    font-bold
                    uppercase
                    tracking-[0.14em]
                    text-white/50
                  "
                >
                  École Pilote et Innovante
                </p>

              </div>

            </div>

            <p
              className="
                mt-5
                max-w-sm
                text-sm
                leading-6
                text-white/60
              "
            >
              Un établissement d'excellence qui accompagne les élèves
              dans leur parcours scolaire, développe leur curiosité
              et prépare les talents de demain.
            </p>

            {/* ================================================= */}
            {/* RÉSEAUX SOCIAUX                                  */}
            {/* ================================================= */}

            <div className="mt-6 flex items-center gap-2">

              {/* Facebook */}

              <a
                href="https://www.facebook.com/100085568650023/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-white/10
                  bg-white/5
                  text-xs
                  font-black
                  text-white/60
                  transition
                  hover:border-yellow-400/40
                  hover:bg-yellow-400
                  hover:text-gray-950
                "
              >
                f
              </a>

              {/* Instagram */}

              <a
                href="https://www.instagram.com/ecolealpha_officiel/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-white/10
                  bg-white/5
                  text-[10px]
                  font-black
                  text-white/60
                  transition
                  hover:border-yellow-400/40
                  hover:bg-yellow-400
                  hover:text-gray-950
                "
              >
                IG
              </a>

              {/* Site web */}

              <a
                href="https://ecolealpha.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Site web"
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-white/10
                  bg-white/5
                  text-white/60
                  transition
                  hover:border-yellow-400/40
                  hover:bg-yellow-400
                  hover:text-gray-950
                "
              >
                <Globe size={16} />
              </a>

              {/* Email */}

              <a
                href="mailto:contact@ecolealpha.com"
                aria-label="Email"
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-white/10
                  bg-white/5
                  text-white/60
                  transition
                  hover:border-yellow-400/40
                  hover:bg-yellow-400
                  hover:text-gray-950
                "
              >
                <Mail size={16} />
              </a>

            </div>

          </div>

          {/* =================================================== */}
          {/* NAVIGATION                                         */}
          {/* =================================================== */}

          <div>

            <p
              className="
                text-[9px]
                font-black
                uppercase
                tracking-[0.2em]
                text-yellow-300
              "
            >
              Navigation
            </p>

            <div className="mt-5 space-y-3">

              <a
                href="/dashboard"
                className="
                  block
                  text-sm
                  text-white/60
                  transition
                  hover:text-yellow-300
                "
              >
                Accueil
              </a>

              <a
                href="/dashboard/students"
                className="
                  block
                  text-sm
                  text-white/60
                  transition
                  hover:text-yellow-300
                "
              >
                Élèves
              </a>

              <a
                href="/dashboard/classrooms"
                className="
                  block
                  text-sm
                  text-white/60
                  transition
                  hover:text-yellow-300
                "
              >
                Classes
              </a>

              <a
                href="/dashboard/fees"
                className="
                  block
                  text-sm
                  text-white/60
                  transition
                  hover:text-yellow-300
                "
              >
                Frais scolaires
              </a>

              <a
                href="/dashboard/users"
                className="
                  block
                  text-sm
                  text-white/60
                  transition
                  hover:text-yellow-300
                "
              >
                Utilisateurs
              </a>

            </div>

          </div>

          {/* =================================================== */}
          {/* INFORMATIONS                                       */}
          {/* =================================================== */}

          <div>

            <p
              className="
                text-[9px]
                font-black
                uppercase
                tracking-[0.2em]
                text-yellow-300
              "
            >
              Informations
            </p>

            <div className="mt-5 space-y-4">

              {/* ADRESSE */}

              <div className="flex gap-3">

                <div
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-yellow-400/10
                    text-yellow-300
                  "
                >
                  <MapPin size={15} />
                </div>

                <p
                  className="
                    text-xs
                    leading-5
                    text-white/60
                  "
                >
                  Tokoin Hôpital
                  <br />
                  Avenue de la Victoire
                  <br />
                  Lomé, Togo
                </p>

              </div>

              {/* TÉLÉPHONE */}

              <div className="flex gap-3">

                <div
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-yellow-400/10
                    text-yellow-300
                  "
                >
                  <Phone size={15} />
                </div>

                <div
                  className="
                    text-xs
                    leading-5
                    text-white/60
                  "
                >
                  <p>+228 22 22 24 68</p>
                  <p>+228 99 11 11 11</p>
                  <p>+228 92 11 11 11</p>
                </div>

              </div>

              {/* EMAIL */}

              <div className="flex gap-3">

                <div
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-yellow-400/10
                    text-yellow-300
                  "
                >
                  <Mail size={15} />
                </div>

                <p
                  className="
                    break-all
                    text-xs
                    text-white/60
                  "
                >
                  contact@ecolealpha.com
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ===================================================== */}
        {/* SÉPARATION                                           */}
        {/* ===================================================== */}

        <div
          className="
            mx-auto
            mt-10
            max-w-[1350px]
            border-t
            border-white/10
          "
        />

        {/* ===================================================== */}
        {/* COPYRIGHT                                             */}
        {/* ===================================================== */}

        <div
          className="
            mx-auto
            flex
            max-w-[1350px]
            flex-col
            justify-between
            gap-3
            pt-6
            text-[10px]
            text-white/35
            sm:flex-row
            sm:items-center
          "
        >

          <p>
            © 2026 École Pilote et Innovante Alpha.
            Tous droits réservés.
          </p>

          <div className="flex items-center gap-3">

            <span>
              Excellence
            </span>

            <span className="h-1 w-1 rounded-full bg-yellow-400" />

            <span>
              Innovation
            </span>

            <span className="h-1 w-1 rounded-full bg-yellow-400" />

            <span>
              Ouverture internationale
            </span>

          </div>

        </div>

      </div>

      {/* ========================================================= */}
      {/* PETITE BANDE BASSE                                      */}
      {/* ========================================================= */}

      <div className="h-2 bg-[#721616]" />

    </footer>
  );
}
"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Target,
  Users,
} from "lucide-react";

import Footer from "@/components/dashboard/Footer";

const slides = [
  {
    image: "/school/photo-1.jpg",
    title: "Bienvenue à L'École Alpha",
    subtitle:
      "Un établissement d'excellence tourné vers l'innovation, l'ouverture internationale et la réussite de chaque élève.",
  },
  {
    image: "/school/photo-2.jpg",
    title: "L'excellence au service de l'éducation",
    subtitle:
      "De la crèche au lycée, Alpha accompagne les élèves dans leur parcours académique et personnel.",
  },
  {
    image: "/school/photo-3.jpg",
    title: "Une ouverture sur le monde",
    subtitle:
      "Une pédagogie qui développe la curiosité, les connaissances et la sensibilité dans un monde interconnecté.",
  },
  {
    image: "/school/photo-4.jpg",
    title: "Préparer les talents de demain",
    subtitle:
      "Une communauté éducative engagée dans l'innovation et la préparation aux parcours internationaux.",
  },
];

export default function DashboardPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setImageError(false);

    setCurrentSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setImageError(false);

    setCurrentSlide(
      (current) => (current - 1 + slides.length) % slides.length,
    );
  };

  const goToSlide = (index: number) => {
    setImageError(false);
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  return (
    <div className="relative min-h-full overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
      {/* ========================================================= */}
      {/* ARRIÈRE-PLAN                                             */}
      {/* ========================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Motif logo ALPHA */}
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage: 'url("/alpha-logo.png")',
            backgroundSize: "300px",
            backgroundRepeat: "repeat",
          }}
        />

        {/* Grand halo jaune */}
        <div
          className="
            absolute
            right-[-120px]
            top-[300px]
            h-[420px]
            w-[420px]
            rounded-full
            bg-yellow-200/25
            blur-[120px]
          "
        />

        {/* Halo rouge */}
        <div
          className="
            absolute
            left-[-150px]
            top-[650px]
            h-[350px]
            w-[350px]
            rounded-full
            bg-red-100/20
            blur-[100px]
          "
        />
      </div>

      {/* ========================================================= */}
      {/* CONTENU PRINCIPAL                                        */}
      {/* ========================================================= */}

      <div className="relative mx-auto max-w-[1500px]">
        {/* ===================================================== */}
        {/* INTRODUCTION                                          */}
        {/* ===================================================== */}

        <section className="mb-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              {/* Badge */}
              <div
                className="
                  mb-3
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-yellow-200
                  bg-yellow-50
                  px-3
                  py-1.5
                "
              >
                <span className="h-2 w-2 rounded-full bg-red-600" />

                <span
                  className="
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.18em]
                    text-yellow-700
                  "
                >
                  Depuis 1995 · Lomé, Togo
                </span>
              </div>

              {/* Titre */}
              <h1
                className="
                  max-w-3xl
                  text-3xl
                  font-black
                  tracking-tight
                  text-gray-900
                  sm:text-4xl
                  lg:text-5xl
                "
              >
                Bienvenue à{" "}
                <span className="text-red-600">
                  L'École Alpha
                </span>
              </h1>

              {/* Description */}
              <p
                className="
                  mt-3
                  max-w-2xl
                  text-sm
                  leading-6
                  text-gray-500
                  sm:text-base
                "
              >
                École Pilote et Innovante Alpha — un établissement
                d'enseignement privé d'excellence, de la crèche au lycée.
              </p>
            </div>

            {/* Identité */}
            <div
              className="
                hidden
                rounded-2xl
                border
                border-yellow-100
                bg-white/80
                px-5
                py-4
                shadow-sm
                lg:block
              "
            >
              <p
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-gray-400
                "
              >
                Notre identité
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                Excellence · Innovation · Ouverture
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* CARROUSEL                                            */}
        {/* ===================================================== */}

        <section
          className="
            relative
            mb-8
            overflow-hidden
            rounded-[28px]
            border
            border-yellow-100
            bg-gray-900
            shadow-[0_25px_70px_rgba(80,60,10,0.12)]
          "
        >
          <div className="relative h-[380px] sm:h-[430px] lg:h-[500px]">
            {/* IMAGE */}
            {!imageError ? (
              <img
                key={slide.image}
                src={slide.image}
                alt={slide.title}
                onError={() => setImageError(true)}
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                  transition-all
                  duration-1000
                "
              />
            ) : (
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-yellow-600
                  via-yellow-500
                  to-red-700
                "
              />
            )}

            {/* Overlay sombre */}
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-r
                from-black/75
                via-black/45
                to-black/15
              "
            />

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/65
                via-transparent
                to-transparent
              "
            />

            {/* CONTENU HERO */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-2xl px-7 sm:px-10 lg:px-14">
                {/* Badge */}
                <div
                  className="
                    mb-5
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-white/20
                    bg-white/10
                    px-3
                    py-1.5
                    backdrop-blur-md
                  "
                >
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />

                  <span
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.2em]
                      text-white
                    "
                  >
                    École Pilote et Innovante Alpha
                  </span>
                </div>

                {/* Titre */}
                <h2
                  className="
                    text-3xl
                    font-black
                    leading-tight
                    text-white
                    sm:text-4xl
                    lg:text-5xl
                  "
                >
                  {slide.title}
                </h2>

                {/* Description */}
                <p
                  className="
                    mt-5
                    max-w-xl
                    text-sm
                    leading-7
                    text-white/75
                    sm:text-base
                  "
                >
                  {slide.subtitle}
                </p>

                {/* Bouton */}
                <button
                  type="button"
                  className="
                    mt-7
                    inline-flex
                    items-center
                    gap-3
                    rounded-xl
                    bg-yellow-400
                    px-5
                    py-3
                    text-sm
                    font-bold
                    text-gray-950
                    shadow-lg
                    transition
                    hover:bg-yellow-300
                  "
                >
                  Découvrir notre école
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>

            {/* BOUTON PRÉCÉDENT */}
            <button
              type="button"
              onClick={previousSlide}
              className="
                absolute
                left-4
                top-1/2
                flex
                h-10
                w-10
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                border
                border-white/20
                bg-black/20
                text-white
                backdrop-blur-md
                transition
                hover:bg-white
                hover:text-gray-900
              "
              aria-label="Photo précédente"
            >
              <ChevronLeft size={19} />
            </button>

            {/* BOUTON SUIVANT */}
            <button
              type="button"
              onClick={nextSlide}
              className="
                absolute
                right-4
                top-1/2
                flex
                h-10
                w-10
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                border
                border-white/20
                bg-black/20
                text-white
                backdrop-blur-md
                transition
                hover:bg-white
                hover:text-gray-900
              "
              aria-label="Photo suivante"
            >
              <ChevronRight size={19} />
            </button>

            {/* INDICATEURS */}
            <div
              className="
                absolute
                bottom-6
                left-1/2
                flex
                -translate-x-1/2
                gap-2
              "
            >
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToSlide(index)}
                  className={`
                    h-1.5
                    rounded-full
                    transition-all

                    ${
                      index === currentSlide
                        ? "w-8 bg-yellow-400"
                        : "w-2 bg-white/40"
                    }
                  `}
                  aria-label={`Afficher la photo ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* HISTOIRE + FORMATION                                  */}
        {/* ===================================================== */}

        <section className="grid gap-5 lg:grid-cols-3">
          {/* HISTOIRE */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
              backdrop-blur-sm
              lg:col-span-2
            "
          >
            <div
              className="
                absolute
                -right-16
                -top-16
                opacity-[0.035]
              "
            >
              <Building2 size={210} />
            </div>

            <div className="relative">
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-yellow-100
                    text-yellow-700
                  "
                >
                  <Building2 size={20} />
                </div>

                <div>
                  <p
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-yellow-600
                    "
                  >
                    Notre histoire
                  </p>

                  <h2 className="text-xl font-black text-gray-900">
                    L'École Alpha
                  </h2>
                </div>
              </div>

              <p
                className="
                  text-sm
                  leading-7
                  text-gray-600
                "
              >
                Fondée en{" "}
                <strong className="text-gray-900">
                  1995
                </strong>{" "}
                par l'Association École et Développement sous la direction de
                son directeur fondateur Carlos Dalmeida, l'École Pilote et
                Innovante Alpha est née d'une volonté de proposer une approche
                éducative innovante intégrant notamment le programme français.
              </p>

              <p
                className="
                  mt-4
                  text-sm
                  leading-7
                  text-gray-600
                "
              >
                Au fil des années, l'établissement s'est développé pour
                devenir un important complexe scolaire privé de Lomé, en
                développant continuellement ses infrastructures et son offre
                pédagogique.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span
                  className="
                    rounded-full
                    bg-yellow-50
                    px-3
                    py-1.5
                    text-xs
                    font-semibold
                    text-yellow-700
                  "
                >
                  Depuis 1995
                </span>

                <span
                  className="
                    rounded-full
                    bg-red-50
                    px-3
                    py-1.5
                    text-xs
                    font-semibold
                    text-red-700
                  "
                >
                  Excellence
                </span>

                <span
                  className="
                    rounded-full
                    bg-gray-100
                    px-3
                    py-1.5
                    text-xs
                    font-semibold
                    text-gray-600
                  "
                >
                  Innovation
                </span>
              </div>
            </div>
          </div>

          {/* FORMATION */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-yellow-100
              bg-yellow-400
              p-6
              shadow-sm
            "
          >
            <div
              className="
                absolute
                -bottom-8
                -right-8
                text-yellow-300/50
              "
            >
              <GraduationCap size={150} />
            </div>

            <div className="relative">
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-white/70
                  text-gray-900
                "
              >
                <GraduationCap size={21} />
              </div>

              <h2
                className="
                  mt-5
                  text-xl
                  font-black
                  text-gray-950
                "
              >
                De la crèche au lycée
              </h2>

              <p
                className="
                  mt-3
                  text-sm
                  leading-6
                  text-gray-800/75
                "
              >
                Alpha accompagne ses élèves à travers les différentes étapes
                de leur parcours scolaire, du préscolaire à l'enseignement
                secondaire.
              </p>

              <div className="mt-6 space-y-2">
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    text-xs
                    font-semibold
                    text-gray-900
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                  Enseignement général
                </div>

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    text-xs
                    font-semibold
                    text-gray-900
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                  Filière technologique STMG
                </div>

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    text-xs
                    font-semibold
                    text-gray-900
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                  Programme du Baccalauréat International
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* MISSION + VALEURS                                     */}
        {/* ===================================================== */}

        <section className="mt-5 grid gap-5 md:grid-cols-2">
          {/* MISSION */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                absolute
                -right-10
                -top-10
                opacity-[0.035]
              "
            >
              <Target size={170} />
            </div>

            <div className="relative">
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-red-50
                    text-red-600
                  "
                >
                  <Target size={20} />
                </div>

                <div>
                  <p
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-red-600
                    "
                  >
                    Notre mission
                  </p>

                  <h2 className="text-xl font-black text-gray-900">
                    Former les citoyens de demain
                  </h2>
                </div>
              </div>

              <p
                className="
                  mt-5
                  text-sm
                  leading-7
                  text-gray-600
                "
              >
                Développer la curiosité intellectuelle, les connaissances et
                la sensibilité des élèves afin de leur permettre de s'insérer
                avec succès dans un monde interconnecté.
              </p>

              <p
                className="
                  mt-4
                  text-sm
                  leading-7
                  text-gray-600
                "
              >
                L'école prépare également ses élèves aux examens internationaux
                et favorise les passerelles permettant de poursuivre des études
                supérieures à l'étranger, notamment en France.
              </p>
            </div>
          </div>

          {/* VALEURS */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                absolute
                -right-10
                -top-10
                opacity-[0.035]
              "
            >
              <Award size={170} />
            </div>

            <div className="relative">
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-yellow-50
                    text-yellow-600
                  "
                >
                  <Award size={20} />
                </div>

                <div>
                  <p
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-yellow-600
                    "
                  >
                    Nos valeurs
                  </p>

                  <h2 className="text-xl font-black text-gray-900">
                    Une culture d'excellence
                  </h2>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  "Excellence",
                  "Qualité",
                  "Innovation pédagogique",
                  "Respect interculturel",
                  "Rigueur",
                  "Ouverture internationale",
                ].map((value) => (
                  <div
                    key={value}
                    className="
                      rounded-xl
                      border
                      border-gray-100
                      bg-gray-50
                      px-3
                      py-3
                      text-xs
                      font-semibold
                      text-gray-700
                    "
                  >
                    {value}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* OUVERTURE INTERNATIONALE                              */}
        {/* ===================================================== */}

        <section
          className="
            mt-5
            overflow-hidden
            rounded-3xl
            border
            border-yellow-100
            bg-gray-950
            p-7
            text-white
            shadow-sm
            sm:p-9
          "
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-yellow-400
                    text-gray-950
                  "
                >
                  <Globe2 size={21} />
                </div>

                <div>
                  <p
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-yellow-400
                    "
                  >
                    Ouverture internationale
                  </p>

                  <h2 className="text-2xl font-black">
                    Une école tournée vers le monde
                  </h2>
                </div>
              </div>

              <p
                className="
                  mt-5
                  max-w-3xl
                  text-sm
                  leading-7
                  text-white/60
                "
              >
                L'École Alpha s'est distinguée en devenant une École du monde
                de l'IB, officiellement homologuée pour dispenser le programme
                du Baccalauréat International.
              </p>
            </div>

            <div
              className="
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-5
                py-4
              "
            >
              <BookOpen
                size={22}
                className="text-yellow-400"
              />

              <div>
                <p className="text-xs font-bold text-white">
                  Baccalauréat International
                </p>

                <p className="mt-1 text-[10px] text-white/40">
                  Programme international
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* CONTACT                                              */}
        {/* ===================================================== */}

        <section className="mt-5 grid gap-5 lg:grid-cols-3">
          {/* ADRESSE */}
          <div
            className="
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-yellow-50
                text-yellow-600
              "
            >
              <MapPin size={20} />
            </div>

            <h3
              className="
                mt-5
                text-lg
                font-black
                text-gray-900
              "
            >
              Nous trouver
            </h3>

            <p
              className="
                mt-3
                text-sm
                leading-6
                text-gray-500
              "
            >
              Tokoin Hôpital
              <br />
              Avenue de la Victoire
              <br />
              Lomé, Togo
            </p>

            <p
              className="
                mt-4
                text-xs
                font-semibold
                text-gray-400
              "
            >
              Autres extensions : Agoè et projet Alpha Sud à Baguida
            </p>
          </div>

          {/* TÉLÉPHONE */}
          <div
            className="
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-red-50
                text-red-600
              "
            >
              <Phone size={20} />
            </div>

            <h3
              className="
                mt-5
                text-lg
                font-black
                text-gray-900
              "
            >
              Téléphone
            </h3>

            <div
              className="
                mt-3
                space-y-2
                text-sm
                text-gray-500
              "
            >
              <p>+228 22 22 24 68</p>
              <p>+228 99 11 11 11</p>
              <p>+228 92 11 11 11</p>
            </div>

            <p
              className="
                mt-4
                text-xs
                font-semibold
                text-gray-400
              "
            >
              WhatsApp : +228 99 11 11 11
            </p>
          </div>

          {/* CONTACT */}
          <div
            className="
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-yellow-50
                text-yellow-600
              "
            >
              <Mail size={20} />
            </div>

            <h3
              className="
                mt-5
                text-lg
                font-black
                text-gray-900
              "
            >
              Nous contacter
            </h3>

            <p
              className="
                mt-3
                text-sm
                text-gray-500
              "
            >
              contact@ecolealpha.com
            </p>

            <a
              href="https://ecolealpha.com"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-5
                inline-flex
                items-center
                gap-2
                text-xs
                font-bold
                text-yellow-700
                transition
                hover:text-red-600
              "
            >
              Visiter le site officiel
              <ArrowRight size={14} />
            </a>
          </div>
        </section>

        {/* ===================================================== */}
        {/* NOUVEAU FOOTER                                       */}
        {/* ===================================================== */}

        <Footer />
      </div>
    </div>
  );
}
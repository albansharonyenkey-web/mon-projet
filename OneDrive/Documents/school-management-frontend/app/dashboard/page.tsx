"use client";

import type { ReactNode } from "react";

import {
  ArrowRight,
  BookOpen,
  Globe2,
  Mail,
  MapPin,
  Phone,
  School,
} from "lucide-react";

import Footer from "@/components/dashboard/Footer";

export default function DashboardPage() {
  return (
    <div className="relative overflow-hidden bg-[#FFFDF5]">

      {/* =========================================================
          BACKGROUND ALPHA
      ========================================================= */}

      <div
        className="pointer-events-none fixed inset-0 -z-0 opacity-[0.025]"
        style={{
          backgroundImage: 'url("/alpha-logo.png")',
          backgroundRepeat: "repeat",
          backgroundSize: "360px",
        }}
      />

      <main className="relative z-10">

        {/* =======================================================
            HERO
        ======================================================= */}

        <section className="px-5 pb-8 pt-7 sm:px-7 lg:px-9">

          <div className="mx-auto max-w-[1320px]">

            {/* Petit badge */}

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8D58A] bg-white/80 px-3.5 py-2 shadow-sm backdrop-blur">

              <span className="h-2 w-2 rounded-full bg-[#C62828]" />

              <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#9B1C1C]">
                Depuis 1995 · Lomé, Togo
              </span>

            </div>

            {/* Titre */}

            <div className="max-w-[1050px]">

              <h1 className="text-[42px] font-black leading-[1.02] tracking-[-0.035em] text-[#101827] sm:text-[50px] lg:text-[58px]">

                Bienvenue à{" "}

                <span className="text-[#E21B23]">
                  l'École Alpha
                </span>

              </h1>

              <p className="mt-4 max-w-[850px] text-[15px] leading-7 text-[#687386] sm:text-[17px]">
                École Pilote et Innovante Alpha — un établissement
                d'enseignement privé d'excellence, de la crèche au lycée.
              </p>

            </div>


            {/* ===================================================
                INTERNATIONAL BANNER
            =================================================== */}

            <div className="mt-7 overflow-hidden rounded-[24px] bg-[#07101C] shadow-[0_20px_60px_rgba(10,20,30,0.14)]">

              <div className="relative px-6 py-7 sm:px-8 lg:px-10">

                {/* décoration */}

                <div className="pointer-events-none absolute -right-20 -top-28 h-[300px] w-[300px] rounded-full bg-[#F5C928]/10 blur-[90px]" />

                <div className="pointer-events-none absolute bottom-[-120px] left-1/3 h-[250px] w-[250px] rounded-full bg-red-700/10 blur-[80px]" />

                <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

                  <div className="max-w-[780px]">

                    <div className="mb-4 flex items-center gap-3">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5C928] text-[#111827]">
                        <Globe2 size={21} strokeWidth={2.2} />
                      </div>

                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#F5C928]">
                          Ouverture internationale
                        </p>

                        <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">
                          Une école tournée vers le monde
                        </h2>
                      </div>

                    </div>

                    <p className="max-w-[760px] text-sm leading-6 text-white/55 sm:text-[15px]">
                      L'École Alpha s'est distinguée en devenant une École
                      du monde de l'IB, homologuée pour dispenser le
                      programme du Baccalauréat International.
                    </p>

                  </div>


                  {/* Badge IB */}

                  <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5C928]/10 text-[#F5C928]">
                      <BookOpen size={21} />
                    </div>

                    <div>

                      <p className="text-sm font-black text-white">
                        Baccalauréat International
                      </p>

                      <p className="mt-1 text-[11px] text-white/40">
                        Programme international
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>


            {/* ===================================================
                INFORMATIONS
            =================================================== */}

            <div className="mt-6 grid gap-4 md:grid-cols-3">

              <InfoCard
                icon={<MapPin size={20} />}
                eyebrow="Localisation"
                title="Nous trouver"
              >
                <p>
                  Hôpital Tokoin
                  <br />
                  Avenue de la Victoire
                  <br />
                  Lomé, Togo
                </p>

                <p className="mt-4 text-[11px] font-semibold text-[#9AA2B1]">
                  Autres extensions : Agoè et projet Alpha Sud à Baguida
                </p>
              </InfoCard>


              <InfoCard
                icon={<Phone size={20} />}
                eyebrow="Contact direct"
                title="Téléphone"
              >
                <div className="space-y-1.5">
                  <p>+228 22 22 24 68</p>
                  <p>+228 99 11 11 11</p>
                  <p>+228 92 11 11 11</p>
                </div>

                <p className="mt-4 text-[11px] font-semibold text-[#9AA2B1]">
                  WhatsApp : +228 99 11 11 11
                </p>
              </InfoCard>


              <InfoCard
                icon={<Mail size={20} />}
                eyebrow="Nous contacter"
                title="Écrivez-nous"
              >
                <p className="break-all">
                  contact@ecolealpha.com
                </p>

                <a
                  href="https://ecolealpha.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-black text-[#C62828] transition hover:text-[#8F1D1D]"
                >
                  Visiter le site officiel
                  <ArrowRight size={14} />
                </a>
              </InfoCard>

            </div>


            {/* ===================================================
                IDENTITÉ DE L'ÉCOLE
            =================================================== */}

            <section className="mt-6 overflow-hidden rounded-[24px] border border-[#E8DDB7] bg-white shadow-[0_12px_40px_rgba(80,60,20,0.05)]">

              <div className="grid lg:grid-cols-[1.4fr_0.8fr]">

                {/* Texte */}

                <div className="p-7 sm:p-9">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF2BE] text-[#B27600]">
                      <School size={19} />
                    </div>

                    <div>

                      <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#C62828]">
                        Notre identité
                      </p>

                      <h2 className="mt-1 text-xl font-black text-[#101827]">
                        Une école d'excellence
                      </h2>

                    </div>

                  </div>


                  <p className="mt-5 max-w-[720px] text-sm leading-7 text-[#687386]">
                    Fondée en 1995, l'École Pilote et Innovante Alpha
                    accompagne les élèves dans leur développement
                    intellectuel, culturel et humain, tout en les préparant
                    à évoluer dans un environnement international.
                  </p>


                  <div className="mt-6 flex flex-wrap gap-2">

                    <Tag>
                      Excellence
                    </Tag>

                    <Tag>
                      Innovation pédagogique
                    </Tag>

                    <Tag>
                      Ouverture internationale
                    </Tag>

                    <Tag>
                      Rigueur
                    </Tag>

                  </div>

                </div>


                {/* Bloc valeurs */}

                <div className="relative overflow-hidden bg-[#F7C928] p-7 sm:p-9">

                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/20 blur-3xl" />

                  <p className="relative text-[9px] font-black uppercase tracking-[0.18em] text-[#7A5100]">
                    Notre vision
                  </p>

                  <h3 className="relative mt-3 text-2xl font-black leading-tight text-[#261D00]">
                    Préparer les talents
                    <br />
                    de demain.
                  </h3>

                  <p className="relative mt-4 text-sm leading-6 text-[#554400]">
                    Curiosité, connaissances, sensibilité et ouverture
                    permettent à chaque élève de construire son avenir.
                  </p>

                </div>

              </div>

            </section>

          </div>

        </section>


        {/* =======================================================
            FOOTER
        ======================================================= */}

        <Footer />

      </main>

    </div>
  );
}


/* ===============================================================
   INFO CARD
=============================================================== */

function InfoCard({
  icon,
  eyebrow,
  title,
  children,
}: {
  icon: ReactNode;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="group rounded-[22px] border border-[#E8DDB7] bg-white p-6 shadow-[0_10px_35px_rgba(80,60,20,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_45px_rgba(80,60,20,0.08)]">

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3C8] text-[#C27C00] transition group-hover:bg-[#C62828] group-hover:text-white">
        {icon}
      </div>

      <p className="mt-6 text-[9px] font-black uppercase tracking-[0.16em] text-[#A7AFBC]">
        {eyebrow}
      </p>

      <h3 className="mt-1.5 text-lg font-black text-[#101827]">
        {title}
      </h3>

      <div className="mt-3 text-sm leading-6 text-[#687386]">
        {children}
      </div>

    </article>
  );
}


/* ===============================================================
   TAG
=============================================================== */

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-[#E8DDB7] bg-[#FFFDF5] px-3 py-1.5 text-[10px] font-bold text-[#747C89]">
      {children}
    </span>
  );
}
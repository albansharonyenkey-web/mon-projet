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
    <footer className="relative overflow-hidden bg-[#071017] text-white">

      {/* Logo en arrière-plan */}
      <div className="pointer-events-none absolute right-[-100px] top-[-100px] h-[450px] w-[450px] opacity-[0.035]">
        <Image
          src="/alpha-logo.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Lumières décoratives */}
      <div className="pointer-events-none absolute bottom-[-180px] left-[-100px] h-[400px] w-[400px] rounded-full bg-[#C62828]/10 blur-[120px]" />

      <div className="pointer-events-none absolute right-1/3 top-1/2 h-[300px] w-[300px] rounded-full bg-[#F5C928]/5 blur-[110px]" />

      {/* =====================================================
          BANDE ROUGE
      ===================================================== */}

      <div className="relative border-b border-white/10 bg-[#C62828]">

        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-5 px-6 py-7 sm:px-8 lg:flex-row lg:items-center lg:px-10">

          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.22em] text-yellow-300">
              École Pilote et Innovante Alpha
            </p>

            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              Construisons l'avenir ensemble.
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
              Une école tournée vers l'excellence, l'innovation et
              l'ouverture internationale.
            </p>
          </div>

          <a
            href="https://ecolealpha.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#F5C928] px-5 py-3 text-xs font-black text-[#251C00] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#FFD94A]"
          >
            Découvrir l'École Alpha

            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>

      {/* =====================================================
          CONTENU PRINCIPAL
      ===================================================== */}

      <div className="relative mx-auto max-w-[1320px] px-6 py-12 sm:px-8 lg:px-10">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.1fr]">

          {/* =================================================
              ALPHA
          ================================================= */}

          <div>

            <div className="flex items-center gap-3">

              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-yellow-400/20 bg-white">

                <Image
                  src="/alpha-logo.png"
                  alt="Logo ALPHA"
                  width={48}
                  height={48}
                  className="h-11 w-11 object-contain"
                />

              </div>

              <div>

                <h3 className="text-2xl font-black tracking-[0.08em] text-[#F5C928]">
                  ALPHA
                </h3>

                <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-white/40">
                  École Pilote et Innovante
                </p>

              </div>

            </div>

            <p className="mt-6 max-w-[360px] text-sm leading-6 text-white/50">
              Depuis 1995, l'École Alpha accompagne les élèves dans leur
              parcours scolaire et prépare les talents de demain à évoluer
              dans un monde ouvert et interconnecté.
            </p>

            {/* RÉSEAUX SOCIAUX */}

            <div className="mt-6 flex items-center gap-2">

              {/* Facebook */}
              <a
                href="https://www.facebook.com/100085568650023/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/60 transition hover:border-yellow-400/30 hover:bg-[#F5C928] hover:text-[#161200]"
              >
                <span className="text-sm font-black">
                  f
                </span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/ecolealpha_officiel/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/60 transition hover:border-yellow-400/30 hover:bg-[#F5C928] hover:text-[#161200]"
              >
                <span className="text-[10px] font-black">
                  IG
                </span>
              </a>

              {/* Site */}
              <a
                href="https://ecolealpha.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Site officiel"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/60 transition hover:border-yellow-400/30 hover:bg-[#F5C928] hover:text-[#161200]"
              >
                <Globe size={16} />
              </a>

              {/* Email */}
              <a
                href="mailto:contact@ecolealpha.com"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/60 transition hover:border-yellow-400/30 hover:bg-[#F5C928] hover:text-[#161200]"
              >
                <Mail size={16} />
              </a>

            </div>

          </div>


          {/* =================================================
              NAVIGATION
          ================================================= */}

          <FooterColumn title="Navigation">

            <FooterLink href="/dashboard">
              Accueil
            </FooterLink>

            <FooterLink href="/dashboard/students">
              Élèves
            </FooterLink>

            <FooterLink href="/dashboard/classrooms">
              Classes
            </FooterLink>

            <FooterLink href="/dashboard/fees">
              Frais scolaires
            </FooterLink>

            <FooterLink href="/dashboard/users">
              Utilisateurs
            </FooterLink>

          </FooterColumn>


          {/* =================================================
              ÉTABLISSEMENT
          ================================================= */}

          <FooterColumn title="L'établissement">

            <FooterLink href="#">
              Notre école
            </FooterLink>

            <FooterLink href="#">
              Notre histoire
            </FooterLink>

            <FooterLink href="#">
              Nos valeurs
            </FooterLink>

            <FooterLink href="#">
              Excellence
            </FooterLink>

            <FooterLink href="#">
              International
            </FooterLink>

          </FooterColumn>


          {/* =================================================
              CONTACT
          ================================================= */}

          <FooterColumn title="Nous contacter">

            <div className="space-y-4">

              <ContactItem icon={<MapPin size={15} />}>
                <p>
                  Hôpital Tokoin
                  <br />
                  Avenue de la Victoire
                  <br />
                  Lomé, Togo
                </p>
              </ContactItem>

              <ContactItem icon={<Phone size={15} />}>

                <div>
                  <p>+228 22 22 24 68</p>
                  <p>+228 99 11 11 11</p>
                  <p>+228 92 11 11 11</p>
                </div>

              </ContactItem>

              <ContactItem icon={<Mail size={15} />}>

                <p className="break-all">
                  contact@ecolealpha.com
                </p>

              </ContactItem>

            </div>

          </FooterColumn>

        </div>


        {/* =================================================
            LIGNE
        ================================================= */}

        <div className="mt-10 border-t border-white/10" />


        {/* =================================================
            BAS DU FOOTER
        ================================================= */}

        <div className="flex flex-col gap-5 pt-6 text-[10px] text-white/35 lg:flex-row lg:items-center lg:justify-between">

          <p>
            © 2026 École Pilote et Innovante Alpha. Tous droits réservés.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">

            <a
              href="#"
              className="transition hover:text-yellow-300"
            >
              Mentions légales
            </a>

            <span className="h-1 w-1 rounded-full bg-white/20" />

            <a
              href="#"
              className="transition hover:text-yellow-300"
            >
              Politique de confidentialité
            </a>

            <span className="h-1 w-1 rounded-full bg-white/20" />

            <a
              href="#"
              className="transition hover:text-yellow-300"
            >
              Accessibilité
            </a>

          </div>

        </div>

      </div>


      {/* =====================================================
          BANDE JAUNE FINALE
      ===================================================== */}

      <div className="h-1.5 bg-[#F5C928]" />

    </footer>
  );
}


/* =============================================================
   COLONNE FOOTER
============================================================= */

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>

      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F5C928]">
        {title}
      </h3>

      <div className="mt-5 space-y-3">
        {children}
      </div>

    </div>
  );
}


/* =============================================================
   LIEN FOOTER
============================================================= */

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="block text-xs text-white/50 transition hover:translate-x-1 hover:text-yellow-300"
    >
      {children}
    </a>
  );
}


/* =============================================================
   CONTACT
============================================================= */

function ContactItem({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#F5C928]">
        {icon}
      </div>

      <div className="text-xs leading-5 text-white/50">
        {children}
      </div>

    </div>
  );
}
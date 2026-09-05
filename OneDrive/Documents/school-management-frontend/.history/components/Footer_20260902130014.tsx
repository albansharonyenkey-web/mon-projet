

Footer · TSX
import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
 
const quickLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Académique", href: "/academics" },
  { label: "Établissements", href: "/facilities" },
  { label: "Admissions", href: "/admissions" },
];
 
const infoLinks = [
  { label: "Frais scolaires", href: "/fees" },
  { label: "Procédure d'admission", href: "/admissions/process" },
  { label: "Calendrier scolaire", href: "/calendar" },
  { label: "Actualités & Événements", href: "/news" },
  { label: "Carrières", href: "/careers" },
  { label: "Galerie", href: "/gallery" },
  { label: "Contactez-nous", href: "/contact" },
  { label: "Espace parent", href: "/login" },
];
 
const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];
 
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#C62828] text-[#FFFDF1]">
      {/* ===================================================== */}
      {/* EFFETS DE FOND                                        */}
      {/* ===================================================== */}
 
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#F5C928]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-black/10 blur-3xl" />
 
      {/* ===================================================== */}
      {/* CONTENU PRINCIPAL                                     */}
      {/* ===================================================== */}
 
      <div className="relative mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* ================================================= */}
          {/* LOGO + DESCRIPTION                                */}
          {/* ================================================= */}
 
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#F5C928]/40 bg-[#FFFDF1] shadow-sm">
                <Image
                  src="/alpha-logo.png"
                  alt="Logo ALPHA"
                  width={46}
                  height={46}
                  className="h-10 w-10 object-contain"
                />
              </div>
 
              <div>
                <h2 className="text-2xl font-black tracking-[0.10em]">
                  ALPHA
                </h2>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#F5C928]">
                  École Pilote et Innovante
                </p>
              </div>
            </div>
 
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FFFDF1]/80">
              Nourrir les esprits avec des valeurs fortes, l&apos;excellence
              académique et un développement holistique, pour préparer chaque
              élève à un avenir brillant.
            </p>
 
            {/* Réseaux sociaux */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#FFFDF1]/30
                    text-[#FFFDF1]
                    transition
                    hover:border-[#F5C928]
                    hover:bg-[#F5C928]
                    hover:text-[#C62828]
                  "
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
 
          {/* ================================================= */}
          {/* LIENS RAPIDES                                     */}
          {/* ================================================= */}
 
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.20em] text-[#F5C928]">
              Liens rapides
            </h3>
 
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#FFFDF1]/80 transition hover:text-[#F5C928]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
 
          {/* ================================================= */}
          {/* INFORMATIONS                                      */}
          {/* ================================================= */}
 
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.20em] text-[#F5C928]">
              Informations
            </h3>
 
            <ul className="mt-5 space-y-3">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#FFFDF1]/80 transition hover:text-[#F5C928]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
 
      {/* ===================================================== */}
      {/* BARRE DE COPYRIGHT                                    */}
      {/* ===================================================== */}
 
      <div className="relative border-t border-[#FFFDF1]/15">
        <div className="mx-auto max-w-7xl px-6 py-5 sm:px-10 lg:px-12">
          <p className="text-center text-xs text-[#FFFDF1]/70">
            © {new Date().getFullYear()} ALPHA. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
 



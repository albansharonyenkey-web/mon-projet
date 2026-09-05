

Header · TSX
"use client";
 
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  BookOpen,
  ChevronRight,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
} from "lucide-react";
import type { ElementType } from "react";
 
type Role =
  | "DIRECTOR"
  | "SECRETARY"
  | "ACCOUNTANT"
  | "PARENT"
  | "SUPERVISOR";
 
type NavItem = {
  label: string;
  href: string;
  icon: ElementType;
};
 
const navItemsByRole: Record<Role, NavItem[]> = {
  DIRECTOR: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Élèves",
      href: "/dashboard/students",
      icon: GraduationCap,
    },
    {
      label: "Classes",
      href: "/dashboard/classrooms",
      icon: BookOpen,
    },
    {
      label: "Frais scolaires",
      href: "/dashboard/fees",
      icon: CreditCard,
    },
    {
      label: "Utilisateurs",
      href: "/dashboard/users",
      icon: Users,
    },
  ],
 
  SECRETARY: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Élèves",
      href: "/dashboard/students",
      icon: GraduationCap,
    },
    {
      label: "Classes",
      href: "/dashboard/classrooms",
      icon: BookOpen,
    },
  ],
 
  ACCOUNTANT: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Frais scolaires",
      href: "/dashboard/fees",
      icon: CreditCard,
    },
  ],
 
  PARENT: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Mes enfants",
      href: "/dashboard/students",
      icon: GraduationCap,
    },
  ],
 
  SUPERVISOR: [
    {
      label: "Accueil",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
  ],
};
 
export default function Header() {
  const pathname = usePathname();
 
  const [role, setRole] = useState<Role>("DIRECTOR");
  const [mobileOpen, setMobileOpen] = useState(false);
 
  // Récupération du rôle connecté
  useEffect(() => {
    const storedRole = localStorage.getItem("role");
 
    if (
      storedRole === "DIRECTOR" ||
      storedRole === "SECRETARY" ||
      storedRole === "ACCOUNTANT" ||
      storedRole === "PARENT" ||
      storedRole === "SUPERVISOR"
    ) {
      setRole(storedRole);
    }
  }, []);
 
  // Fermer le menu mobile lors d'un changement de page
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);
 
  // Déconnexion
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
 
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
 
    window.location.href = "/login";
  };
 
  const navItems = navItemsByRole[role];
 
  return (
    <>
      {/* ========================================================= */}
      {/* BOUTON MENU MOBILE                                       */}
      {/* ========================================================= */}
 
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="
          fixed
          left-4
          top-4
          z-50
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          border
          border-[#E8CF72]
          bg-[#FFFDF1]
          text-[#C62828]
          shadow-lg
          transition
          hover:bg-[#FFF4C7]
          lg:hidden
        "
        aria-label="Ouvrir le menu"
      >
        <Menu size={19} />
      </button>
 
      {/* ========================================================= */}
      {/* OVERLAY MOBILE                                           */}
      {/* ========================================================= */}
 
      {mobileOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setMobileOpen(false)}
          className="
            fixed
            inset-0
            z-40
            bg-black/30
            backdrop-blur-sm
            lg:hidden
          "
        />
      )}
 
      {/* ========================================================= */}
      {/* SIDEBAR                                                   */}
      {/* ========================================================= */}
 
      <aside
        className={`
          fixed
          inset-y-0
          left-0
          z-50
 
          flex
          h-screen
          w-[235px]
          flex-col
 
          border-r
          border-[#E8CF72]
 
          bg-[#FFFDF1]
 
          shadow-[5px_0_30px_rgba(180,140,20,0.08)]
 
          transition-transform
          duration-300
 
          lg:static
          lg:z-40
          lg:h-full
          lg:shrink-0
          lg:translate-x-0
 
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* ===================================================== */}
        {/* EFFETS DE FOND                                        */}
        {/* ===================================================== */}
 
        <div
          className="
            pointer-events-none
            absolute
            right-[-30px]
            top-[-30px]
            h-32
            w-32
            rounded-full
            bg-yellow-300/15
            blur-3xl
          "
        />
 
        <div
          className="
            pointer-events-none
            absolute
            bottom-32
            left-[-40px]
            h-28
            w-28
            rounded-full
            bg-red-200/10
            blur-3xl
          "
        />
 
        {/* ===================================================== */}
        {/* LOGO ALPHA                                             */}
        {/* ===================================================== */}
 
        <div
          className="
            relative
            flex
            h-[86px]
            shrink-0
            items-center
            justify-center
            border-b
            border-[#E8CF72]
            px-3
          "
        >
          {/* Bouton fermeture mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="
              absolute
              right-2
              top-2
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-lg
              text-gray-400
              transition
              hover:bg-red-50
              hover:text-[#C62828]
              lg:hidden
            "
            aria-label="Fermer le menu"
          >
            <X size={17} />
          </button>
 
          <div className="flex items-center gap-2.5">
            {/* Logo image */}
            <div
              className="
                relative
                flex
                h-[46px]
                w-[46px]
                shrink-0
                items-center
                justify-center
                overflow-hidden
                rounded-xl
                border
                border-[#E8CF72]
                bg-[#FFF8D9]
                shadow-sm
              "
            >
              <Image
                src="/alpha-logo.png"
                alt="Logo ALPHA"
                width={46}
                height={46}
                className="h-[39px] w-[39px] object-contain"
                priority
              />
            </div>
 
            {/* Nom ALPHA */}
            <div>
              <h1
                className="
                  text-[20px]
                  font-black
                  tracking-[0.10em]
                  text-[#C62828]
                "
              >
                ALPHA
              </h1>
 
              <p
                className="
                  mt-0.5
                  max-w-[125px]
                  text-[7px]
                  font-bold
                  uppercase
                  leading-3
                  tracking-[0.11em]
                  text-yellow-700
                "
              >
                École Pilote et Innovante
              </p>
            </div>
          </div>
        </div>
 
        {/* ===================================================== */}
        {/* CONTENU SCROLLABLE                                    */}
        {/* ===================================================== */}
 
        <div
          className="
            flex
            min-h-0
            flex-1
            flex-col
            overflow-y-auto
            px-3
 
            scrollbar-thin
            scrollbar-track-[#FFF8D9]
            scrollbar-thumb-[#E8CF72]
          "
        >
          {/* =================================================== */}
          {/* NAVIGATION                                          */}
          {/* =================================================== */}
 
          <div className="px-2 pb-2 pt-5">
            <p
              className="
                text-[8px]
                font-black
                uppercase
                tracking-[0.20em]
                text-gray-400
              "
            >
              Navigation
            </p>
          </div>
 
          {/* =================================================== */}
          {/* ÉLÉMENTS DU MENU                                    */}
          {/* =================================================== */}
 
          <nav className="flex-1">
            <div className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
 
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);
 
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`
                      group
                      relative
                      flex
                      items-center
                      gap-2.5
                      rounded-xl
                      px-2.5
                      py-2.5
                      transition-all
                      duration-200
 
                      ${
                        isActive
                          ? `
                            bg-[#F5C928]
                            text-gray-950
                            shadow-[0_5px_14px_rgba(234,179,8,0.16)]
                          `
                          : `
                            text-gray-500
                            hover:bg-[#FFF4C7]
                            hover:text-gray-900
                          `
                      }
                    `}
                  >
                    {/* Barre rouge à gauche de l'élément actif */}
                    {isActive && (
                      <span
                        className="
                          absolute
                          left-0
                          top-1/2
                          h-5
                          w-[3px]
                          -translate-y-1/2
                          rounded-r-full
                          bg-[#C62828]
                        "
                      />
                    )}
 
                    {/* ================================================= */}
                    {/* PETITE CASE ROUGE                                */}
                    {/* ================================================= */}
 
                    <span
                      className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        bg-[#C62828]
                        text-white
                        shadow-sm
                        transition
                        group-hover:bg-[#B71C1C]
                      "
                    >
                      <Icon
                        size={15}
                        strokeWidth={2.2}
                      />
                    </span>
 
                    {/* Texte */}
                    <span
                      className="
                        flex-1
                        text-[12px]
                        font-semibold
                      "
                    >
                      {item.label}
                    </span>
 
                    {/* Petite flèche */}
                    <ChevronRight
                      size={13}
                      className={`
                        transition-all
                        duration-200
 
                        ${
                          isActive
                            ? "text-[#C62828]"
                            : "text-gray-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }
                      `}
                    />
                  </a>
                );
              })}
            </div>
          </nav>
 
          {/* ===================================================== */}
          {/* BAS DE LA SIDEBAR                                    */}
          {/* ===================================================== */}
 
          <div className="mt-auto pb-3 pt-4">
            {/* Ligne de séparation */}
            <div className="mb-2 h-px bg-[#E8CF72]/70" />
 
            {/* ================================================= */}
            {/* PARAMÈTRES                                        */}
            {/* ================================================= */}
 
            <button
              type="button"
              className="
                group
                flex
                w-full
                items-center
                gap-2.5
                rounded-xl
                px-2.5
                py-2.5
                text-[12px]
                font-medium
                text-gray-500
                transition
 
                hover:bg-[#FFF4C7]
                hover:text-gray-900
              "
            >
              {/* PETITE CASE ROUGE */}
              <span
                className="
                  flex
                  h-8
                  w-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  bg-[#C62828]
                  text-white
                  shadow-sm
                  transition
                  group-hover:bg-[#B71C1C]
                "
              >
                <Settings
                  size={15}
                  strokeWidth={2.2}
                />
              </span>
 
              <span>Paramètres</span>
            </button>
 
            {/* ================================================= */}
            {/* DÉCONNEXION                                      */}
            {/* ================================================= */}
 
            <button
              type="button"
              onClick={logout}
              className="
                group
                mt-1
                flex
                w-full
                items-center
                gap-2.5
                rounded-xl
                px-2.5
                py-2.5
                text-[12px]
                font-medium
                text-red-600
                transition
 
                hover:bg-red-50
              "
            >
              {/* PETITE CASE ROUGE */}
              <span
                className="
                  flex
                  h-8
                  w-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  bg-[#C62828]
                  text-white
                  shadow-sm
                  transition
                  group-hover:bg-[#B71C1C]
                "
              >
                <LogOut
                  size={15}
                  strokeWidth={2.2}
                />
              </span>
 
              <span>Se déconnecter</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
 

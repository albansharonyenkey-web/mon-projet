"use client";

import { useEffect, useState } from "react";
import { Search, Bell, ChevronDown, User, Settings } from "lucide-react";

type Role =
  | "DIRECTOR"
  | "SECRETARY"
  | "ACCOUNTANT"
  | "PARENT"
  | "SUPERVISOR";

const roleLabels: Record<Role, string> = {
  DIRECTOR: "Directeur",
  SECRETARY: "Secrétaire",
  ACCOUNTANT: "Comptable",
  PARENT: "Parent",
  SUPERVISOR: "Superviseur",
};

export default function Topbar() {
  const [role, setRole] = useState<Role | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [language, setLanguage] = useState("FR");
  const [search, setSearch] = useState("");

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

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  }

  const roleLabel = role ? roleLabels[role] : "Utilisateur";

  return (
    <header
      className="
        sticky top-0 z-20
        flex h-[72px] shrink-0
        items-center
        justify-between
        gap-4
        border-b border-white/[0.06]
        bg-[#0b0d16]/90
        px-4
        backdrop-blur-xl
        sm:px-6
      "
    >
      {/* =========================
          RECHERCHE
      ========================== */}

      <div className="flex min-w-0 flex-1 items-center">
        <div
          className="
            relative
            w-full
            max-w-[420px]
          "
        >
          <Search
            size={17}
            className="
              pointer-events-none
              absolute
              left-3.5
              top-1/2
              -translate-y-1/2
              text-gray-600
            "
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher..."
            className="
              h-10
              w-full
              rounded-xl
              border
              border-white/[0.06]
              bg-white/[0.025]
              pl-10
              pr-4
              text-sm
              text-gray-200
              outline-none
              placeholder:text-gray-600
              transition
              focus:border-yellow-500/20
              focus:bg-yellow-500/[0.02]
              focus:ring-1
              focus:ring-yellow-500/10
            "
          />
        </div>
      </div>

      {/* =========================
          ACTIONS
      ========================== */}

      <div className="flex shrink-0 items-center gap-2">

        {/* Langue */}

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setLanguageOpen(!languageOpen);
              setProfileOpen(false);
            }}
            className="
              flex
              h-10
              items-center
              gap-2
              rounded-xl
              border
              border-white/[0.06]
              bg-white/[0.025]
              px-3
              text-xs
              font-medium
              text-gray-400
              transition
              hover:border-yellow-500/15
              hover:bg-yellow-500/[0.03]
              hover:text-yellow-400
            "
          >
            <span>{language}</span>

            <ChevronDown
              size={14}
              className={`
                transition-transform
                ${languageOpen ? "rotate-180" : ""}
              `}
            />
          </button>

          {languageOpen && (
            <div
              className="
                absolute
                right-0
                top-12
                z-50
                w-28
                overflow-hidden
                rounded-xl
                border
                border-white/[0.08]
                bg-[#11131d]
                p-1
                shadow-2xl
              "
            >
              <button
                type="button"
                onClick={() => {
                  setLanguage("FR");
                  setLanguageOpen(false);
                }}
                className="
                  w-full
                  rounded-lg
                  px-3
                  py-2
                  text-left
                  text-xs
                  text-gray-400
                  transition
                  hover:bg-yellow-500/[0.06]
                  hover:text-yellow-400
                "
              >
                Français
              </button>

              <button
                type="button"
                onClick={() => {
                  setLanguage("EN");
                  setLanguageOpen(false);
                }}
                className="
                  w-full
                  rounded-lg
                  px-3
                  py-2
                  text-left
                  text-xs
                  text-gray-400
                  transition
                  hover:bg-yellow-500/[0.06]
                  hover:text-yellow-400
                "
              >
                English
              </button>
            </div>
          )}
        </div>

        {/* Notifications */}

        <button
          type="button"
          className="
            relative
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-white/[0.06]
            bg-white/[0.025]
            text-gray-500
            transition
            hover:border-yellow-500/15
            hover:bg-yellow-500/[0.03]
            hover:text-yellow-400
          "
          aria-label="Notifications"
        >
          <Bell size={18} />

          {/* Notification */}

          <span
            className="
              absolute
              right-2
              top-2
              h-1.5
              w-1.5
              rounded-full
              bg-red-500
              shadow-[0_0_8px_rgba(239,68,68,0.7)]
            "
          />
        </button>

        {/* Séparateur */}

        <div className="mx-1 hidden h-8 w-px bg-white/[0.06] sm:block" />

        {/* Profil */}

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen(!profileOpen);
              setLanguageOpen(false);
            }}
            className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-transparent
              px-2
              py-1.5
              transition
              hover:border-white/[0.06]
              hover:bg-white/[0.025]
            "
          >
            {/* Avatar */}

            <div
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-xl
                border
                border-yellow-500/15
                bg-yellow-500/[0.06]
                text-yellow-400
              "
            >
              <User size={17} />
            </div>

            {/* Informations */}

            <div className="hidden min-w-0 text-left sm:block">
              <p className="max-w-[120px] truncate text-xs font-medium text-gray-200">
                {roleLabel}
              </p>

              <p className="text-[9px] uppercase tracking-wider text-gray-600">
                Compte
              </p>
            </div>

            <ChevronDown
              size={14}
              className={`
                hidden
                text-gray-600
                transition-transform
                sm:block
                ${profileOpen ? "rotate-180" : ""}
              `}
            />
          </button>

          {/* Menu profil */}

          {profileOpen && (
            <div
              className="
                absolute
                right-0
                top-12
                z-50
                w-52
                overflow-hidden
                rounded-xl
                border
                border-white/[0.08]
                bg-[#11131d]
                p-1.5
                shadow-2xl
              "
            >
              {/* Role */}

              <div className="border-b border-white/[0.06] px-3 py-3">
                <p className="text-[9px] uppercase tracking-wider text-gray-600">
                  Connecté en tant que
                </p>

                <p className="mt-1 text-sm font-medium text-yellow-400">
                  {roleLabel}
                </p>
              </div>

              {/* Profil */}

              <button
                type="button"
                className="
                  mt-1
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-lg
                  px-3
                  py-2.5
                  text-left
                  text-xs
                  text-gray-400
                  transition
                  hover:bg-white/[0.04]
                  hover:text-gray-200
                "
              >
                <User size={15} />
                Mon profil
              </button>

              {/* Paramètres */}

              <button
                type="button"
                className="
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-lg
                  px-3
                  py-2.5
                  text-left
                  text-xs
                  text-gray-400
                  transition
                  hover:bg-white/[0.04]
                  hover:text-gray-200
                "
              >
                <Settings size={15} />
                Paramètres
              </button>

              {/* Déconnexion */}

              <div className="my-1 border-t border-white/[0.06]" />

              <button
                type="button"
                onClick={handleLogout}
                className="
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-lg
                  px-3
                  py-2.5
                  text-left
                  text-xs
                  text-red-400/80
                  transition
                  hover:bg-red-500/[0.06]
                  hover:text-red-400
                "
              >
                <span className="text-sm">↪</span>
                Se déconnecter
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
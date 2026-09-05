"use client";

import { useState } from "react";
import { 
  Search, 
  Bell, 
  User, 
  LogOut, 
  Settings,
  ChevronDown,
  Globe
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface TopbarProps {
  user?: {
    name: string;
    email: string;
    role: string;
    avatar?: string;
  };
}

export default function Topbar({ user }: TopbarProps) {
  const router = useRouter();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Données mockées - à remplacer par vos vraies données
  const notifications = [
    { id: 1, title: "Nouvelle commande #1234", time: "Il y a 5 min", read: false },
    { id: 2, title: "Paiement reçu de 1500€", time: "Il y a 1h", read: false },
    { id: 3, title: "Stock critique : produit X", time: "Il y a 3h", read: true },
  ];

  const languages = [
    { code: "FR", label: "Français" },
    { code: "EN", label: "English" },
    { code: "ES", label: "Español" },
  ];

  const [currentLanguage, setCurrentLanguage] = useState(languages[0]);

  const handleLogout = () => {
    // Logique de déconnexion
    console.log("Déconnexion");
    router.push("/login");
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-white border-b border-gray-200 h-16 px-6 flex items-center justify-between">
      {/* Barre de recherche */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-alpha-yellow focus:ring-2 focus:ring-alpha-yellow/20 transition-all"
          />
        </div>
      </div>

      {/* Actions droite */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="relative p-2 text-gray-600 hover:text-alpha-yellow hover:bg-alpha-yellow/10 rounded-lg transition-all duration-200"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-alpha-red rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown Notifications */}
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
              <div className="p-3 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
                      !notif.read ? "bg-alpha-yellow/5" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-sm font-medium text-gray-900">
                        {notif.title}
                      </span>
                      {!notif.read && (
                        <span className="w-2 h-2 bg-alpha-red rounded-full flex-shrink-0 mt-1.5"></span>
                      )}
                    </div>
                    <span className="text-xs text-gray-500">{notif.time}</span>
                  </div>
                ))}
              </div>
              <div className="p-2 border-t border-gray-200">
                <button className="w-full text-sm text-alpha-yellow hover:text-alpha-yellow/80 font-medium py-1">
                  Voir toutes les notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sélecteur de langue */}
        <div className="relative">
          <button
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className="flex items-center space-x-1 px-2 py-1.5 text-sm text-gray-600 hover:text-alpha-yellow hover:bg-alpha-yellow/10 rounded-lg transition-all duration-200"
          >
            <Globe className="h-4 w-4" />
            <span className="font-medium">{currentLanguage.code}</span>
            <ChevronDown className="h-3 w-3" />
          </button>

          {isLanguageOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setCurrentLanguage(lang);
                    setIsLanguageOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left text-sm hover:bg-alpha-yellow/10 transition-colors ${
                    currentLanguage.code === lang.code
                      ? "text-alpha-yellow font-medium"
                      : "text-gray-700"
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Profil utilisateur */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center space-x-3 pl-2 pr-3 py-1.5 hover:bg-alpha-yellow/10 rounded-lg transition-all duration-200 group"
          >
            <div className="relative">
              {user?.avatar ? (
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={32}
                  height={32}
                  className="rounded-full ring-2 ring-alpha-yellow ring-offset-2"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-alpha-yellow/20 flex items-center justify-center ring-2 ring-alpha-yellow ring-offset-2">
                  <User className="h-4 w-4 text-alpha-yellow" />
                </div>
              )}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-900">{user?.name || "Utilisateur"}</p>
              <p className="text-xs text-gray-500">{user?.role || "Rôle"}</p>
            </div>
            <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-alpha-yellow transition-colors" />
          </button>

          {/* Dropdown Profil */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-gray-200">
                <p className="text-sm font-medium text-gray-900">{user?.name || "Utilisateur"}</p>
                <p className="text-xs text-gray-500">{user?.email || "email@example.com"}</p>
                <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-alpha-yellow/20 text-alpha-yellow rounded-full">
                  {user?.role || "Rôle"}
                </span>
              </div>

              <div className="py-1">
                <button
                  onClick={() => router.push("/dashboard/profile")}
                  className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-alpha-yellow/10 flex items-center space-x-2 transition-colors"
                >
                  <Settings className="h-4 w-4" />
                  <span>Paramètres</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-sm text-alpha-red hover:bg-alpha-red/10 flex items-center space-x-2 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Déconnexion</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
"use client";

import { useState, useRef, useEffect } from "react";
import { 
  Search, 
  Bell, 
  User, 
  LogOut, 
  Settings,
  ChevronDown,
  Globe,
  X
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
  
  // Refs pour les dropdowns
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  // Données mockées - à remplacer par vos vraies données
  const notifications = [
    { id: 1, title: "Nouvelle commande #1234", description: "Commande de 1500€ en attente", time: "Il y a 5 min", read: false },
    { id: 2, title: "Paiement reçu", description: "Paiement de 750€ confirmé", time: "Il y a 1h", read: false },
    { id: 3, title: "Stock critique", description: "Produit X : plus que 3 unités", time: "Il y a 3h", read: true },
    { id: 4, title: "Nouvel utilisateur", description: "Inscription de Marie Martin", time: "Il y a 5h", read: true },
  ];

  const languages = [
    { code: "FR", label: "Français", flag: "🇫🇷" },
    { code: "EN", label: "English", flag: "🇬🇧" },
    { code: "ES", label: "Español", flag: "🇪🇸" },
  ];

  const [currentLanguage, setCurrentLanguage] = useState(languages[0]);

  // Fermer les dropdowns au clic en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (languageRef.current && !languageRef.current.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Recherche :", searchQuery);
    // Logique de recherche
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-white border-b border-gray-200 h-16 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Barre de recherche */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-alpha-yellow focus:ring-2 focus:ring-alpha-yellow/20 transition-all duration-200 placeholder:text-gray-400"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {/* Actions droite */}
      <div className="flex items-center space-x-1 md:space-x-3">
        {/* Notifications */}
        <div className="relative" ref={notificationsRef}>
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="relative p-2 text-gray-600 hover:text-alpha-yellow hover:bg-alpha-yellow/10 rounded-lg transition-all duration-200"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[20px] h-5 px-1 text-xs font-bold text-white bg-alpha-red rounded-full animate-pulse">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown Notifications */}
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
                <button 
                  onClick={() => setIsNotificationsOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <Bell className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                    <p className="text-sm">Aucune notification</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
                        !notif.read ? "bg-alpha-yellow/5" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className={`text-sm ${!notif.read ? "font-semibold text-gray-900" : "text-gray-700"}`}>
                            {notif.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">{notif.description}</p>
                          <span className="text-xs text-gray-400 mt-1 block">{notif.time}</span>
                        </div>
                        {!notif.read && (
                          <span className="w-2 h-2 bg-alpha-red rounded-full flex-shrink-0 mt-1"></span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              <div className="p-2 border-t border-gray-200 bg-gray-50">
                <button className="w-full text-sm text-alpha-yellow hover:text-alpha-yellow/80 font-medium py-1.5 rounded-lg hover:bg-alpha-yellow/10 transition-colors">
                  Voir toutes les notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sélecteur de langue - caché sur mobile */}
        <div className="hidden sm:relative" ref={languageRef}>
          <button
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className="flex items-center space-x-1 px-2 py-1.5 text-sm text-gray-600 hover:text-alpha-yellow hover:bg-alpha-yellow/10 rounded-lg transition-all duration-200"
            aria-label="Changer la langue"
          >
            <Globe className="h-4 w-4" />
            <span className="font-medium hidden md:inline">{currentLanguage.code}</span>
            <ChevronDown className="h-3 w-3" />
          </button>

          {isLanguageOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setCurrentLanguage(lang);
                    setIsLanguageOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm hover:bg-alpha-yellow/10 transition-colors flex items-center space-x-2 ${
                    currentLanguage.code === lang.code
                      ? "bg-alpha-yellow/10 text-alpha-yellow font-medium"
                      : "text-gray-700"
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.label}</span>
                  {currentLanguage.code === lang.code && (
                    <span className="ml-auto text-alpha-yellow">✓</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Séparateur */}
        <div className="hidden sm:block w-px h-8 bg-gray-200"></div>

        {/* Profil utilisateur */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center space-x-2 md:space-x-3 pl-2 pr-2 md:pr-3 py-1.5 hover:bg-alpha-yellow/10 rounded-lg transition-all duration-200 group"
            aria-label="Profil utilisateur"
          >
            <div className="relative">
              {user?.avatar ? (
                <Image
                  src={user.avatar}
                  alt={user?.name || "Utilisateur"}
                  width={32}
                  height={32}
                  className="rounded-full ring-2 ring-alpha-yellow ring-offset-2 object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-alpha-yellow to-yellow-500 flex items-center justify-center ring-2 ring-alpha-yellow ring-offset-2">
                  <User className="h-4 w-4 text-white" />
                </div>
              )}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-900">{user?.name || "Utilisateur"}</p>
              <p className="text-xs text-gray-500">{user?.role || "Rôle"}</p>
            </div>
            <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-alpha-yellow transition-colors hidden sm:block" />
          </button>

          {/* Dropdown Profil */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
              <div className="px-4 py-4 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  {user?.avatar ? (
                    <Image
                      src={user.avatar}
                      alt={user?.name || "Utilisateur"}
                      width={40}
                      height={40}
                      className="rounded-full ring-2 ring-alpha-yellow ring-offset-2"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-alpha-yellow to-yellow-500 flex items-center justify-center ring-2 ring-alpha-yellow ring-offset-2">
                      <User className="h-5 w-5 text-white" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{user?.name || "Utilisateur"}</p>
                    <p className="text-xs text-gray-500">{user?.email || "email@example.com"}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-alpha-yellow/20 text-alpha-yellow rounded-full">
                      {user?.role || "Rôle"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    router.push("/dashboard/profile");
                  }}
                  className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-alpha-yellow/10 flex items-center space-x-3 transition-colors"
                >
                  <Settings className="h-4 w-4 text-gray-500" />
                  <span>Paramètres du compte</span>
                </button>
                <div className="border-t border-gray-100 my-1"></div>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 text-sm text-alpha-red hover:bg-alpha-red/10 flex items-center space-x-3 transition-colors"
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
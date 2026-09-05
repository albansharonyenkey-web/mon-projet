"use client";

interface TopbarProps {
  user?: {
    name: string;
    email: string;
    role: string;
    avatar?: string;
  };
}

export default function Topbar({ user }: TopbarProps) {
  return (
    <header className="bg-white border-b border-gray-200 h-16 px-6 flex items-center justify-between">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-alpha-yellow focus:ring-2 focus:ring-alpha-yellow/20"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-600">{user?.name || "Utilisateur"}</span>
        <div className="w-8 h-8 rounded-full bg-alpha-yellow/20 flex items-center justify-center ring-2 ring-alpha-yellow ring-offset-2">
          <span className="text-alpha-yellow font-bold">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </span>
        </div>
      </div>
    </header>
  );
}
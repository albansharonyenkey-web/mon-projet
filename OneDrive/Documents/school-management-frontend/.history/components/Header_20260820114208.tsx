"use client";

export default function Header() {
  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  }

  const role = typeof window !== "undefined" ? localStorage.getItem("role") : null;

  return (
    <header className="flex items-center justify-between border-b border-white/10 bg-surface px-8 py-4">
      <a href="/dashboard" className="font-display text-lg font-semibold text-foreground">
        École<span className="text-accent-cyan">Connect</span>
      </a>

      <div className="flex items-center gap-4">
        {role && (
          <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-muted">
            {role}
          </span>
        )}
        <button
          onClick={handleLogout}
          className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-foreground transition hover:bg-white/5"
        >
          Se déconnecter
        </button>
      </div>
    </header>
  );
}

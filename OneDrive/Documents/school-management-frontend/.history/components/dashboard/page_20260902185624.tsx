"use client";

import {
  ArrowUpRight,
  BookOpen,
  CreditCard,
  GraduationCap,
  Users,
} from "lucide-react";

import Footer from "@/components/dashboard/Footer";

export default function DashboardPage() {
  return (
    <div className="relative">
      {/* CONTENT */}
      <section className="relative px-5 py-7 sm:px-7 lg:px-10">
        <div className="mx-auto max-w-[1350px]">
          {/* HEADER */}
          <div className="mb-8">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C62828]">
              Tableau de bord
            </p>

            <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                  Bienvenue sur ALPHA
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
                  Gérez facilement les activités de votre établissement
                  scolaire depuis un seul espace.
                </p>
              </div>

              <div className="rounded-xl border border-[#E8DDB7] bg-white/70 px-4 py-3 shadow-sm">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-gray-400">
                  Année scolaire
                </p>

                <p className="mt-1 text-sm font-black text-[#9B1C1C]">
                  2025 — 2026
                </p>
              </div>
            </div>
          </div>

          {/* STATISTICS */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Élèves"
              value="—"
              subtitle="Données disponibles via API"
              icon={<GraduationCap size={20} />}
            />

            <StatCard
              title="Classes"
              value="—"
              subtitle="Données disponibles via API"
              icon={<BookOpen size={20} />}
            />

            <StatCard
              title="Utilisateurs"
              value="—"
              subtitle="Données disponibles via API"
              icon={<Users size={20} />}
            />

            <StatCard
              title="Frais scolaires"
              value="—"
              subtitle="Données disponibles via API"
              icon={<CreditCard size={20} />}
            />
          </div>

          {/* MAIN GRID */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            {/* ACTIVITY */}
            <div className="rounded-2xl border border-[#E8DDB7] bg-white/80 p-6 shadow-sm backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#C62828]">
                    Activité
                  </p>

                  <h2 className="mt-1 text-lg font-black text-gray-900">
                    Vue générale
                  </h2>
                </div>

                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF3C4] text-[#C62828] transition hover:bg-[#F5D36A]"
                >
                  <ArrowUpRight size={17} />
                </button>
              </div>

              <div className="mt-8 rounded-xl border border-dashed border-[#E5D9AD] bg-[#FFFDF5] p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCE4E4] text-[#C62828]">
                  <BookOpen size={21} />
                </div>

                <h3 className="mt-4 text-sm font-bold text-gray-800">
                  Votre activité apparaîtra ici
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-gray-500">
                  Les informations réelles seront affichées lorsque les
                  données du backend seront connectées à cette interface.
                </p>
              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="rounded-2xl border border-[#E8DDB7] bg-[#9B1C1C] p-6 text-white shadow-sm">
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-yellow-300">
                Accès rapide
              </p>

              <h2 className="mt-1 text-lg font-black">
                Gestion scolaire
              </h2>

              <div className="mt-6 space-y-3">
                <QuickAction
                  href="/dashboard/students"
                  title="Gérer les élèves"
                  icon={<GraduationCap size={17} />}
                />

                <QuickAction
                  href="/dashboard/classrooms"
                  title="Gérer les classes"
                  icon={<BookOpen size={17} />}
                />

                <QuickAction
                  href="/dashboard/fees"
                  title="Gérer les frais"
                  icon={<CreditCard size={17} />}
                />

                <QuickAction
                  href="/dashboard/users"
                  title="Gérer les utilisateurs"
                  icon={<Users size={17} />}
                />
              </div>
            </div>
          </div>

          {/* SCHOOL PRESENTATION */}
          <div className="relative mt-6 overflow-hidden rounded-2xl border border-[#E8DDB7] bg-white/80 p-7 shadow-sm">
            <div
              className="pointer-events-none absolute right-[-50px] top-[-60px] h-[250px] w-[250px] opacity-[0.045]"
              style={{
                backgroundImage: 'url("/alpha-logo.png")',
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
              }}
            />

            <div className="relative max-w-4xl">
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#C62828]">
                École Pilote et Innovante Alpha
              </p>

              <h2 className="mt-2 text-2xl font-black text-gray-900">
                Une école tournée vers l'excellence et l'innovation
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600">
                L'École Pilote et Innovante Alpha accompagne les élèves
                dans leur parcours scolaire en développant la curiosité,
                la rigueur, l'ouverture internationale et l'esprit
                d'innovation.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#FFF1B8] px-3 py-1.5 text-[10px] font-bold text-[#8B5E00]">
                  Excellence
                </span>

                <span className="rounded-full bg-[#FCE4E4] px-3 py-1.5 text-[10px] font-bold text-[#A91D1D]">
                  Innovation
                </span>

                <span className="rounded-full bg-[#FFF1B8] px-3 py-1.5 text-[10px] font-bold text-[#8B5E00]">
                  Ouverture internationale
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="group rounded-2xl border border-[#E8DDB7] bg-white/80 p-5 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
            {title}
          </p>

          <p className="mt-3 text-3xl font-black text-gray-900">
            {value}
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCE4E4] text-[#C62828] transition group-hover:bg-[#C62828] group-hover:text-white">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-[10px] text-gray-400">
        {subtitle}
      </p>
    </div>
  );
}

function QuickAction({
  href,
  title,
  icon,
}: {
  href: string;
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        window.location.href = href;
      }}
      className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/10 p-3 text-left transition hover:bg-white/20"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-yellow-300 text-[#8F1D1D]">
        {icon}
      </span>

      <span className="flex-1 text-xs font-bold">
        {title}
      </span>

      <ArrowUpRight size={15} className="text-yellow-300" />
    </button>
  );
}
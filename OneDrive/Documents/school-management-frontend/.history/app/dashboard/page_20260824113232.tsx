ntain drop-shadow-[0_0_35px_rgba(212,175,55,0.35)]"
                  />
                </div>
              </div>
            </section>

            {/* =================================================
                STATS
            ================================================= */}

            <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon="students"
                title="ÉLÈVES"
                value="1 245"
                subtitle="Total élèves"
                variation="+12%"
              />

              <StatCard
                icon="teachers"
                title="ENSEIGNANTS"
                value="87"
                subtitle="Total enseignants"
                variation="+8%"
              />

              <StatCard
                icon="classes"
                title="CLASSES"
                value="42"
                subtitle="Total classes"
                variation="+5%"
              />

              <StatCard
                icon="payments"
                title="PAIEMENTS"
                value="12 450 000"
                subtitle="Total encaissé (FCFA)"
                variation="+15%"
              />
            </section>

            {/* =================================================
                ROW GRAPHIQUE + ACCES RAPIDES
            ================================================= */}

            <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(360px,1fr)]">
              {/* GRAPHIQUE */}

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#F5D76E]">
                      Évolution des paiements
                    </p>

                    <p className="mt-1 text-xs text-white/30">
                      Suivi financier de l'établissement
                    </p>
                  </div>

                  <select className="rounded-lg border border-white/10 bg-[#0c0b09] px-3 py-2 text-xs text-white/60 outline-none focus:border-[#D4AF37]/40">
                    <option>Cette année</option>
                    <option>Cette année</option>
                  </select>
                </div>

                <PaymentChart />
              </div>

              {/* ACCES RAPIDES */}

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <div className="mb-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#F5D76E]">
                    Accès rapides
                  </p>

                  <p className="mt-1 text-xs text-white/30">
                    Les actions les plus utilisées
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                  <QuickAction
                    icon="students"
                    title="Ajouter un élève"
                    href="/dashboard/students/new"
                  />

                  <QuickAction
                    icon="teachers"
                    title="Ajouter un enseignant"
                    href="/dashboard/teachers/new"
                  />

                  <QuickAction
                    icon="classes"
                    title="Créer une classe"
                    href="/dashboard/classes/new"
                  />

                  <QuickAction
                    icon="payments"
                    title="Enregistrer un paiement"
                    href="/dashboard/payments/new"
                  />
                </div>
              </div>
            </section>

            {/* =================================================
                ACTIVITES + REPARTITION
            ================================================= */}

            <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(350px,1fr)]">
              {/* ACTIVITES */}

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#F5D76E]">
                      Activités récentes
                    </p>

                    <p className="mt-1 text-xs text-white/30">
                      Dernières actions effectuées
                    </p>
                  </div>

                  <button
                    type="button"
                    className="rounded-lg border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-3 py-2 text-xs text-[#F5D76E] transition hover:bg-[#D4AF37]/10"
                  >
                    Voir tout
                  </button>
                </div>

                <div className="divide-y divide-white/5">
                  <ActivityRow
                    icon="payments"
                    title="Nouveau paiement enregistré"
                    description="Frais de scolarité • Élève : Koffi Abena"
                    time="Il y a 10 min"
                  />

                  <ActivityRow
                    icon="students"
                    title="Nouvel élève ajouté"
                    description="Nom : Mensah Koku"
                    time="Il y a 25 min"
                  />

                  <ActivityRow
                    icon="classes"
                    title="Nouvelle classe créée"
                    description="Classe de 5ème B"
                    time="Il y a 1 h"
                  />

                  <ActivityRow
                    icon="teachers"
                    title="Enseignant ajouté"
                    description="Nom : Akakpo Komi"
                    time="Il y a 2 h"
                  />
                </div>
              </div>

              {/* REPARTITION */}

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#F5D76E]">
                  Répartition des élèves
                </p>

                <p className="mt-1 text-xs text-white/30">
                  Distribution par niveau
                </p>

                <div className="mt-6 flex flex-col items-center gap-7 sm:flex-row xl:flex-col">
                  <StudentDonut />

                  <div className="w-full space-y-4">
                    <LegendRow
                      label="Primaire"
                      percent="45%"
                      value="560"
                    />

                    <LegendRow
                      label="Collège"
                      percent="35%"
                      value="435"
                    />

                    <LegendRow
                      label="Lycée"
                      percent="20%"
                      value="250"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                FOOTER
            ================================================= */}

            <footer className="mt-10 border-t border-white/5 py-7 text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]/60">
                ALPHA
              </p>

              <p className="mt-2 text-xs text-white/25">
                L'excellence et la réussite de vos enfants
              </p>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon,
  title,
  value,
  subtitle,
  variation,
}: {
  icon: IconName;
  title: string;
  value: string;
  subtitle: string;
  variation: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#0a0907] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/45 hover:shadow-[0_15px_45px_rgba(212,175,55,0.08)]">
      <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#D4AF37]/7 blur-2xl transition duration-500 group-hover:bg-[#D4AF37]/12" />

      <div className="relative flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/8 text-[#F5D76E] shadow-[0_0_20px_rgba(212,175,55,0.08)]">
          <Icon name={icon} size={26} />
        </div>

        <div className="min-w-0">
          <p className="text-[10px] font-semibold tracking-[0.15em] text-[#D4AF37]">
            {title}
          </p>

          <p className="mt-1 truncate text-2xl font-semibold text-white">
            {value}
          </p>

          <div className="mt-1 flex items-center gap-2">
            <p className="text-[11px] text-white/35">{subtitle}</p>

            <span className="text-[10px] font-semibold text-[#F5D76E]">
              ↑ {variation}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   QUICK ACTION
========================================================= */

function QuickAction({
  icon,
  title,
  href,
}: {
  icon: IconName;
  title: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group flex min-h-[88px] items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/35 hover:bg-[#D4AF37]/5"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/8 text-[#F5D76E]">
        <Icon name={icon} size={22} />
      </div>

      <span className="flex-1 text-xs font-medium leading-5 text-white/80">
        {title}
      </span>

      <Icon
        name="arrow"
        size={17}
        className="text-[#D4AF37]/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#F5D76E]"
      />
    </a>
  );
}

/* =========================================================
   ACTIVITY ROW
========================================================= */

function ActivityRow({
  icon,
  title,
  description,
  time,
}: {
  icon: IconName;
  title: string;
  description: string;
  time: string;
}) {
  return (
    <div className="flex items-center gap-4 py-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/8 text-[#F5D76E]">
        <Icon name={icon} size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-white/90">
          {title}
        </p>

        <p className="mt-1 truncate text-xs text-white/35">
          {description}
        </p>
      </div>

      <span className="shrink-0 text-[10px] text-white/30">
        {time}
      </span>
    </div>
  );
}

/* =========================================================
   LEGEND
========================================================= */

function LegendRow({
  label,
  percent,
  value,
}: {
  label: string;
  percent: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-3 w-3 rounded-[4px] bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.35)]" />

      <span className="flex-1 text-sm text-white/70">{label}</span>

      <span className="text-xs font-semibold text-[#F5D76E]">
        {percent}
      </span>

      <span className="w-10 text-right text-xs text-white/35">
        {value}
      </span>
    </div>
  );
}

/* =========================================================
   PAYMENT CHART
========================================================= */

function PaymentChart() {
  const values = [
    2.5, 3.2, 5.4, 4.8, 6.2, 7.8, 6.2, 6.8, 7.7, 8.9, 9.5, 8.6, 8.1,
    8.7, 9.4, 10.4, 11.6, 9.8, 11.2, 13.2,
  ];

  const max = 15;

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 100 - (value / max) * 100;

      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="mt-6">
      <div className="relative h-[260px] overflow-hidden rounded-xl">
        {/* GRID */}

        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-2">
          {[15, 10, 5, 0].map((value) => (
            <div
              key={value}
              className="flex items-center gap-3 border-b border-white/5 pb-2"
            >
              <span className="w-8 text-[9px] text-white/25">
                {value === 0 ? "0" : `${value}M`}
              </span>

              <div className="h-px flex-1 bg-white/5" />
            </div>
          ))}
        </div>

        {/* CHART */}

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute bottom-8 left-10 right-2 top-2 h-[190px] w-[calc(100%-50px)] overflow-visible"
        >
          <defs>
            <linearGradient
              id="alphaGoldGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#D4AF37"
                stopOpacity="0.32"
              />

              <stop
                offset="100%"
                stopColor="#D4AF37"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          <polygon
            points={`0,100 ${points} 100,100`}
            fill="url(#alphaGoldGradient)"
          />

          <polyline
            points={points}
            fill="none"
            stroke="#D4AF37"
            strokeWidth="0.8"
            vectorEffect="non-scaling-stroke"
          />

          {values.map((value, index) => {
            const x = (index / (values.length - 1)) * 100;
            const y = 100 - (value / max) * 100;

            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="1"
                fill="#F5D76E"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {/* MONTHS */}

        <div className="absolute bottom-0 left-10 right-2 flex justify-between">
          {[
            "Jan",
            "Fév",
            "Mar",
            "Avr",
            "Mai",
            "Juin",
            "Juil",
            "Août",
            "Sep",
            "Oct",
            "Nov",
            "Déc",
          ].map((month) => (
            <span
              key={month}
              className="text-[9px] text-white/25"
            >
              {month}
            </span>
          ))}
        </div>

        {/* LAST VALUE */}

        <div className="absolute right-4 top-[22%] rounded-lg border border-[#D4AF37]/30 bg-[#0b0a08]/95 px-3 py-2 shadow-[0_0_25px_rgba(212,175,55,0.08)]">
          <p className="text-[9px] text-[#D4AF37]">
            Décembre 2026
          </p>

          <p className="mt-1 text-sm font-semibold text-[#F5D76E]">
            13 200 000 FCFA
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   DONUT
========================================================= */

function StudentDonut() {
  return (
    <div className="relative h-[190px] w-[190px] shrink-0">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(#F5D76E 0deg 162deg, #D4AF37 162deg 288deg, #8F741B 288deg 360deg)",
        }}
      />

      <div className="absolute inset-[24px] flex flex-col items-center justify-center rounded-full border border-white/5 bg-[#0a0907]">
        <span className="text-2xl font-semibold text-white">
          1 245
        </span>

        <span className="mt-1 text-[10px] text-[#D4AF37]">
          Total
        </span>
      </div>
    </div>
  );
}
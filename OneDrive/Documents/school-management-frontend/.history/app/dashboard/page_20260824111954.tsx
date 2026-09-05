5xl
                  "
                >
                  Bienvenue dans{" "}
                  <span className="font-serif italic text-[#F5D76E]">
                    ALPHA
                  </span>
                </h2>

                <p
                  className="
                    mt-4
                    max-w-2xl
                    text-sm
                    leading-6
                    text-gray-400
                  "
                >
                  Gérez votre établissement, vos élèves,
                  vos enseignants, vos classes et vos
                  paiements depuis une plateforme unique.
                </p>

              </div>

              {/* =================================================
                  GRAND LOGO ALPHA
              ================================================= */}

              <div
                className="
                  relative
                  hidden
                  h-40
                  w-40
                  shrink-0
                  items-center
                  justify-center
                  lg:flex
                "
              >

                <div
                  className="
                    absolute
                    inset-0
                    rounded-full
                    bg-[#D4AF37]/10
                    blur-[45px]
                  "
                />

                <Image
                  src="/alpha-logo.png"
                  alt="Logo ALPHA"
                  width={150}
                  height={150}
                  priority
                  className="
                    relative
                    z-10
                    h-[150px]
                    w-[150px]
                    object-contain
                    drop-shadow-[0_0_30px_rgba(212,175,55,0.25)]
                  "
                />

              </div>

            </div>

          </section>

          {/* =================================================
              STATISTIQUES
          ================================================= */}

          <section className="mt-7">

            <div className="mb-5">

              <p
                className="
                  text-[9px]
                  uppercase
                  tracking-[0.28em]
                  text-[#7B6B3E]
                "
              >
                Vue générale
              </p>

              <h2 className="mt-1 text-xl font-semibold">
                Aperçu de l'établissement
              </h2>

            </div>

            <div
              className="
                grid
                gap-4
                sm:grid-cols-2
                xl:grid-cols-4
              "
            >

              <StatCard
                title="Élèves"
                value="1 245"
                description="Total des élèves"
                percentage="+12%"
                icon="♙"
              />

              <StatCard
                title="Enseignants"
                value="87"
                description="Total des enseignants"
                percentage="+8%"
                icon="♜"
              />

              <StatCard
                title="Classes"
                value="42"
                description="Classes actives"
                percentage="+5%"
                icon="▣"
              />

              <StatCard
                title="Paiements"
                value="12,45 M"
                description="Total encaissé — FCFA"
                percentage="+15%"
                icon="▤"
              />

            </div>

          </section>

          {/* =================================================
              GRAPHIQUE + ACCES RAPIDES
          ================================================= */}

          <section
            className="
              mt-6
              grid
              gap-5
              xl:grid-cols-[1.7fr_1fr]
            "
          >

            {/* GRAPHIQUE */}

            <div
              className="
                rounded-2xl
                border
                border-[#D4AF37]/10
                bg-[#0D0B08]/80
                p-6
                backdrop-blur-xl
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.25em]
                      text-[#7B6B3E]
                    "
                  >
                    Finances
                  </p>

                  <h2 className="mt-1 text-lg font-semibold">
                    Évolution des paiements
                  </h2>

                </div>

                <button
                  type="button"
                  className="
                    rounded-lg
                    border
                    border-[#D4AF37]/15
                    bg-[#D4AF37]/5
                    px-3
                    py-2
                    text-xs
                    text-[#D4AF37]
                  "
                >
                  Cette année
                </button>

              </div>

              {/* FAUX GRAPHIQUE VISUEL */}

              <div className="relative mt-8 h-64">

                {/* Lignes */}

                <div className="absolute inset-0 flex flex-col justify-between">

                  <div className="border-t border-white/5" />
                  <div className="border-t border-white/5" />
                  <div className="border-t border-white/5" />
                  <div className="border-t border-white/5" />
                  <div className="border-t border-white/5" />

                </div>

                {/* COURBE */}

                <div className="absolute inset-x-0 bottom-8 top-5">

                  <svg
                    viewBox="0 0 1000 300"
                    preserveAspectRatio="none"
                    className="h-full w-full overflow-visible"
                  >

                    <defs>

                      <linearGradient
                        id="goldGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#D4AF37"
                          stopOpacity="0.35"
                        />

                        <stop
                          offset="100%"
                          stopColor="#D4AF37"
                          stopOpacity="0"
                        />
                      </linearGradient>

                    </defs>

                    <path
                      d="
                        M0,240
                        C70,225 80,210 140,190
                        C200,170 230,210 290,170
                        C350,130 380,160 430,145
                        C490,125 510,80 560,100
                        C620,120 650,70 700,85
                        C750,100 770,45 820,65
                        C870,85 900,35 950,50
                        C970,55 985,30 1000,20
                        L1000,300
                        L0,300
                        Z
                      "
                      fill="url(#goldGradient)"
                    />

                    <path
                      d="
                        M0,240
                        C70,225 80,210 140,190
                        C200,170 230,210 290,170
                        C350,130 380,160 430,145
                        C490,125 510,80 560,100
                        C620,120 650,70 700,85
                        C750,100 770,45 820,65
                        C870,85 900,35 950,50
                        C970,55 985,30 1000,20
                      "
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                    />

                    <circle
                      cx="820"
                      cy="65"
                      r="7"
                      fill="#F5D76E"
                    />

                  </svg>

                </div>

                {/* MOIS */}

                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    right-0
                    flex
                    justify-between
                    text-[10px]
                    text-gray-600
                  "
                >

                  <span>Jan</span>
                  <span>Fév</span>
                  <span>Mar</span>
                  <span>Avr</span>
                  <span>Mai</span>
                  <span>Juin</span>
                  <span>Juil</span>
                  <span>Août</span>
                  <span>Sep</span>
                  <span>Oct</span>
                  <span>Nov</span>
                  <span>Déc</span>

                </div>

              </div>

            </div>

            {/* =================================================
                ACCES RAPIDES
            ================================================= */}

            <div
              className="
                rounded-2xl
                border
                border-[#D4AF37]/10
                bg-[#0D0B08]/80
                p-6
                backdrop-blur-xl
              "
            >

              <p
                className="
                  text-[9px]
                  uppercase
                  tracking-[0.25em]
                  text-[#7B6B3E]
                "
              >
                Actions
              </p>

              <h2 className="mt-1 text-lg font-semibold">
                Accès rapides
              </h2>

              <div
                className="
                  mt-5
                  grid
                  gap-3
                  sm:grid-cols-2
                  xl:grid-cols-1
                "
              >

                <QuickAction
                  title="Ajouter un élève"
                  description="Créer un dossier"
                  icon="♙"
                  onClick={() => {
                    window.location.href = "/students";
                  }}
                />

                <QuickAction
                  title="Ajouter un enseignant"
                  description="Créer un profil"
                  icon="♜"
                  onClick={() => {
                    window.location.href = "/teachers";
                  }}
                />

                <QuickAction
                  title="Créer une classe"
                  description="Nouvelle classe"
                  icon="▣"
                  onClick={() => {
                    window.location.href = "/classrooms";
                  }}
                />

                <QuickAction
                  title="Enregistrer un paiement"
                  description="Ajouter un paiement"
                  icon="▤"
                  onClick={() => {
                    window.location.href = "/payments";
                  }}
                />

              </div>

            </div>

          </section>

          {/* =================================================
              ACTIVITES + REPARTITION
          ================================================= */}

          <section
            className="
              mt-5
              grid
              gap-5
              xl:grid-cols-[1.5fr_1fr]
            "
          >

            {/* ACTIVITES */}

            <div
              className="
                rounded-2xl
                border
                border-[#D4AF37]/10
                bg-[#0D0B08]/80
                p-6
                backdrop-blur-xl
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.25em]
                      text-[#7B6B3E]
                    "
                  >
                    Activité
                  </p>

                  <h2 className="mt-1 text-lg font-semibold">
                    Activités récentes
                  </h2>

                </div>

                <button
                  type="button"
                  className="
                    rounded-lg
                    border
                    border-[#D4AF37]/15
                    px-3
                    py-2
                    text-[10px]
                    text-[#D4AF37]
                    transition
                    hover:bg-[#D4AF37]/10
                  "
                >
                  Voir tout
                </button>

              </div>

              <div className="mt-5 space-y-2">

                <Activity
                  icon="▤"
                  title="Nouveau paiement enregistré"
                  description="Frais de scolarité"
                  time="Il y a 10 min"
                />

                <Activity
                  icon="♙"
                  title="Nouvel élève ajouté"
                  description="Dossier élève créé"
                  time="Il y a 25 min"
                />

                <Activity
                  icon="▣"
                  title="Nouvelle classe créée"
                  description="Classe de 5ème B"
                  time="Il y a 1 h"
                />

                <Activity
                  icon="♜"
                  title="Enseignant ajouté"
                  description="Nouveau profil enseignant"
                  time="Il y a 2 h"
                />

              </div>

            </div>

            {/* REPARTITION */}

            <div
              className="
                rounded-2xl
                border
                border-[#D4AF37]/10
                bg-[#0D0B08]/80
                p-6
                backdrop-blur-xl
              "
            >

              <p
                className="
                  text-[9px]
                  uppercase
                  tracking-[0.25em]
                  text-[#7B6B3E]
                "
              >
                Élèves
              </p>

              <h2 className="mt-1 text-lg font-semibold">
                Répartition des élèves
              </h2>

              <div className="mt-6 flex items-center justify-center">

                {/* CERCLE */}

                <div
                  className="
                    relative
                    flex
                    h-44
                    w-44
                    items-center
                    justify-center
                    rounded-full
                  "
                  style={{
                    background:
                      "conic-gradient(#F5D76E 0deg 162deg, #D4AF37 162deg 288deg, #725D1D 288deg 360deg)",
                  }}
                >

                  <div
                    className="
                      flex
                      h-28
                      w-28
                      flex-col
                      items-center
                      justify-center
                      rounded-full
                      bg-[#0D0B08]
                    "
                  >

                    <span className="text-2xl font-bold">
                      1 245
                    </span>

                    <span className="text-[10px] text-[#D4AF37]">
                      Total
                    </span>

                  </div>

                </div>

              </div>

              {/* LEGENDE */}

              <div className="mt-6 space-y-3">

                <Distribution
                  label="Primaire"
                  percentage="45%"
                  value="560"
                />

                <Distribution
                  label="Collège"
                  percentage="35%"
                  value="435"
                />

                <Distribution
                  label="Lycée"
                  percentage="20%"
                  value="250"
                />

              </div>

            </div>

          </section>

          {/* =================================================
              FOOTER
          ================================================= */}

          <footer className="pb-6 pt-10 text-center">

            <div
              className="
                relative
                mx-auto
                h-16
                w-16
              "
            >

              <Image
                src="/alpha-logo.png"
                alt="Logo ALPHA"
                fill
                sizes="64px"
                className="object-contain opacity-70"
              />

            </div>

            <p
              className="
                mt-3
                font-serif
                text-sm
                font-bold
                italic
                tracking-[0.18em]
                text-[#D4AF37]
              "
            >
              ALPHA
            </p>

            <p
              className="
                mt-1
                text-[8px]
                uppercase
                tracking-[0.25em]
                text-[#635834]
              "
            >
              L'excellence et la réussite de vos enfants
            </p>

          </footer>

        </div>

      </div>

    </main>
  );
}

/* =========================================================
   SIDEBAR ITEM
========================================================= */

function SidebarItem({
  label,
  active = false,
  onClick,
}: SidebarItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group
        flex
        w-full
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        text-left
        text-sm
        transition
        duration-300
        ${
          active
            ? `
              border
              border-[#D4AF37]/30
              bg-gradient-to-r
              from-[#D4AF37]/15
              to-[#D4AF37]/5
              text-[#F5D76E]
              shadow-[0_0_25px_rgba(212,175,55,0.06)]
            `
            : `
              text-gray-500
              hover:bg-[#D4AF37]/5
              hover:text-[#F5D76E]
            `
        }
      `}
    >

      <span
        className={`
          h-2
          w-2
          rounded-full
          transition
          ${
            active
              ? `
                bg-[#F5D76E]
                shadow-[0_0_10px_rgba(245,215,110,0.9)]
              `
              : `
                bg-[#5E5538]
                group-hover:bg-[#D4AF37]
              `
          }
        `}
      />

      <span>{label}</span>

    </button>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  title,
  value,
  description,
  percentage,
  icon,
}: StatCardProps) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-[#D4AF37]/10
        bg-[#0D0B08]/80
        p-5
        backdrop-blur-xl
        transition
        duration-300
        hover:-translate-y-1
        hover:border-[#D4AF37]/30
        hover:shadow-[0_10px_40px_rgba(212,175,55,0.07)]
      "
    >

      {/* Glow */}

      <div
        className="
          pointer-events-none
          absolute
          -right-10
          -top-10
          h-24
          w-24
          rounded-full
          bg-[#D4AF37]/10
          blur-[40px]
          opacity-0
          transition
          group-hover:opacity-100
        "
      />

      <div className="relative flex items-start justify-between">

        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-[#D4AF37]/30
            bg-[#D4AF37]/10
            text-xl
            text-[#F5D76E]
            shadow-[0_0_20px_rgba(212,175,55,0.08)]
          "
        >
          {icon}
        </div>

        <span
          className="
            text-[10px]
            font-medium
            text-[#D4AF37]
          "
        >
          ↑ {percentage}
        </span>

      </div>

      <p
        className="
          relative
          mt-5
          text-[9px]
          uppercase
          tracking-[0.2em]
          text-[#8D7C47]
        "
      >
        {title}
      </p>

      <p className="relative mt-2 text-2xl font-bold text-white">
        {value}
      </p>

      <p className="relative mt-1 text-xs text-gray-600">
        {description}
      </p>

    </div>
  );
}

/* =========================================================
   QUICK ACTION
========================================================= */

function QuickAction({
  title,
  description,
  icon,
  onClick,
}: QuickActionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        group
        flex
        w-full
        items-center
        gap-4
        rounded-xl
        border
        border-white/5
        bg-white/[0.02]
        p-4
        text-left
        transition
        duration-300
        hover:border-[#D4AF37]/25
        hover:bg-[#D4AF37]/5
      "
    >

      <div
        className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-xl
          border
          border-[#D4AF37]/20
          bg-[#D4AF37]/10
          text-xl
          text-[#F5D76E]
          transition
          group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]
        "
      >
        {icon}
      </div>

      <div className="min-w-0">

        <p className="text-sm font-medium text-gray-200">
          {title}
        </p>

        <p className="mt-1 text-[10px] text-gray-600">
          {description}
        </p>

      </div>

      <span
        className="
          ml-auto
          text-[#D4AF37]
          transition
          group-hover:translate-x-1
        "
      >
        →
      </span>

    </button>
  );
}

/* =========================================================
   ACTIVITY
========================================================= */

function Activity({
  icon,
  title,
  description,
  time,
}: {
  icon: string;
  title: string;
  description: string;
  time: string;
}) {
  return (
    <div
      className="
        flex
        items-center
        gap-4
        rounded-xl
        border
        border-white/[0.04]
        bg-white/[0.015]
        p-3
        transition
        hover:border-[#D4AF37]/10
        hover:bg-[#D4AF37]/[0.02]
      "
    >

      <div
        className="
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-full
          border
          border-[#D4AF37]/20
          bg-[#D4AF37]/10
          text-[#F5D76E]
        "
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">

        <p className="truncate text-sm font-medium text-gray-200">
          {title}
        </p>

        <p className="mt-1 truncate text-[10px] text-gray-600">
          {description}
        </p>

      </div>

      <span className="shrink-0 text-[9px] text-gray-600">
        {time}
      </span>

    </div>
  );
}

/* =========================================================
   DISTRIBUTION
========================================================= */

function Distribution({
  label,
  percentage,
  value,
}: {
  label: string;
  percentage: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">

      <div
        className="
          h-2.5
          w-2.5
          rounded-sm
          bg-[#D4AF37]
        "
      />

      <span className="flex-1 text-xs text-gray-400">
        {label}
      </span>

      <span className="text-xs font-medium text-[#D4AF37]">
        {percentage}
      </span>

      <span className="w-10 text-right text-xs text-gray-600">
        {value}
      </span>

    </div>
  );
}
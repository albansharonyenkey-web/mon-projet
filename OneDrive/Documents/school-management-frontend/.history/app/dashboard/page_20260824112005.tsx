7B6B3E]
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
export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col items-center overflow-hidden bg-background">
      {/* Lueur d'ambiance en arrière-plan */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent-violet/20 blur-[120px]" />

      <main className="relative z-10 flex w-full max-w-6xl flex-1 flex-col items-center px-6 pt-28 pb-20 sm:pt-36">
        <span className="rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-4 py-1.5 font-mono text-xs tracking-wide text-accent-cyan">
          POUR LES ÉTABLISSEMENTS SCOLAIRES DU TOGO
        </span>

        <h1 className="mt-8 max-w-3xl text-center font-display text-5xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl">
          Chaque école,{" "}
          <span className="bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
            son identité
          </span>
          . Une seule plateforme.
        </h1>

        <p className="mt-6 max-w-xl text-center text-lg text-muted">
          Élèves, classes, frais scolaires et personnel — gérés depuis un
          espace pensé pour ressembler à votre école, pas à un logiciel de
          plus.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          
            href="/login"
            className="rounded-full bg-accent-cyan px-8 py-3 text-center font-medium text-background transition hover:bg-accent-cyan/90"
          >
            Se connecter
          </a>
          <button className="rounded-full border border-white/15 px-8 py-3 font-medium text-foreground transition hover:bg-white/5">
            Découvrir la plateforme
          </button>
        </div>

        {/* Carte d'identité scolaire numérique */}
        <div className="mt-20 [perspective:1200px]">
          <div className="group w-[340px] rotate-[-6deg] rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl transition duration-500 hover:rotate-0">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                CARTE D&apos;ÉLÈVE
              </span>
              <span className="h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_8px_2px] shadow-accent-cyan" />
            </div>

            <div className="mt-5 flex items-center gap-4">
              <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-accent-cyan/30 to-accent-violet/30" />
              <div>
                <p className="font-display text-lg font-semibold text-foreground">
                  Emma Yenkey
                </p>
                <p className="font-mono text-xs text-muted">CM2-A · #0001</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] text-muted">
              <span>ANNÉE 2025–2026</span>
              <span className="text-accent-amber">FRAIS À JOUR</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
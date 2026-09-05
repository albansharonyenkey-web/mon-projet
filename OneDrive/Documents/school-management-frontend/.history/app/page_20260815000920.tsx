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
          <button className="rounded-full bg-accent-cyan px-8 py-3 font-medium text-background transition hover:bg-accent-cyan/90">
            Se connecter
          </button>
          <button className="rounded-full border border-white/15 px-8 py-3 font-medium text-foreground transition hover:bg-white/5">
            Découvrir la plateforme
          </button>
        </div>
      </main>
    </div>
  );
}
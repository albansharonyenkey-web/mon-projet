                    text-gray-900
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                  Enseignement général
                </div>

                <div
                  className="a
                    flex
                    items-center
                    gap-2
                    text-xs
                    font-semibold
                    text-gray-900
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                  Filière technologique STMG
                </div>

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    text-xs
                    font-semibold
                    text-gray-900
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                  Programme du Baccalauréat International
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* MISSION + VALEURS                                     */}
        {/* ===================================================== */}

        <section className="mt-5 grid gap-5 md:grid-cols-2">
          {/* MISSION */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                absolute
                -right-10
                -top-10
                opacity-[0.035]
              "
            >
              <Target size={170} />
            </div>

            <div className="relative">
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-red-50
                    text-red-600
                  "
                >
                  <Target size={20} />
                </div>

                <div>
                  <p
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-red-600
                    "
                  >
                    Notre mission
                  </p>

                  <h2 className="text-xl font-black text-gray-900">
                    Former les citoyens de demain
                  </h2>
                </div>
              </div>

              <p
                className="
                  mt-5
                  text-sm
                  leading-7
                  text-gray-600
                "
              >
                Développer la curiosité intellectuelle, les connaissances et
                la sensibilité des élèves afin de leur permettre de s'insérer
                avec succès dans un monde interconnecté.
              </p>

              <p
                className="
                  mt-4
                  text-sm
                  leading-7
                  text-gray-600
                "
              >
                L'école prépare également ses élèves aux examens internationaux
                et favorise les passerelles permettant de poursuivre des études
                supérieures à l'étranger, notamment en France.
              </p>
            </div>
          </div>

          {/* VALEURS */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                absolute
                -right-10
                -top-10
                opacity-[0.035]
              "
            >
              <Award size={170} />
            </div>

            <div className="relative">
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-yellow-50
                    text-yellow-600
                  "
                >
                  <Award size={20} />
                </div>

                <div>
                  <p
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-yellow-600
                    "
                  >
                    Nos valeurs
                  </p>

                  <h2 className="text-xl font-black text-gray-900">
                    Une culture d'excellence
                  </h2>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  "Excellence",
                  "Qualité",
                  "Innovation pédagogique",
                  "Respect interculturel",
                  "Rigueur",
                  "Ouverture internationale",
                ].map((value) => (
                  <div
                    key={value}
                    className="
                      rounded-xl
                      border
                      border-gray-100
                      bg-gray-50
                      px-3
                      py-3
                      text-xs
                      font-semibold
                      text-gray-700
                    "
                  >
                    {value}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* OUVERTURE INTERNATIONALE                              */}
        {/* ===================================================== */}

        <section
          className="
            mt-5
            overflow-hidden
            rounded-3xl
            border
            border-yellow-100
            bg-gray-950
            p-7
            text-white
            shadow-sm
            sm:p-9
          "
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-yellow-400
                    text-gray-950
                  "
                >
                  <Globe2 size={21} />
                </div>

                <div>
                  <p
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-yellow-400
                    "
                  >
                    Ouverture internationale
                  </p>

                  <h2 className="text-2xl font-black">
                    Une école tournée vers le monde
                  </h2>
                </div>
              </div>

              <p
                className="
                  mt-5
                  max-w-3xl
                  text-sm
                  leading-7
                  text-white/60
                "
              >
                L'École Alpha s'est distinguée en devenant une École du monde
                de l'IB, officiellement homologuée pour dispenser le programme
                du Baccalauréat International.
              </p>
            </div>

            <div
              className="
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-5
                py-4
              "
            >
              <BookOpen
                size={22}
                className="text-yellow-400"
              />

              <div>
                <p className="text-xs font-bold text-white">
                  Baccalauréat International
                </p>

                <p className="mt-1 text-[10px] text-white/40">
                  Programme international
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* CONTACT                                              */}
        {/* ===================================================== */}

        <section className="mt-5 grid gap-5 lg:grid-cols-3">
          {/* ADRESSE */}
          <div
            className="
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-yellow-50
                text-yellow-600
              "
            >
              <MapPin size={20} />
            </div>

            <h3
              className="
                mt-5
                text-lg
                font-black
                text-gray-900
              "
            >
              Nous trouver
            </h3>

            <p
              className="
                mt-3
                text-sm
                leading-6
                text-gray-500
              "
            >
              Tokoin Hôpital
              <br />
              Avenue de la Victoire
              <br />
              Lomé, Togo
            </p>

            <p
              className="
                mt-4
                text-xs
                font-semibold
                text-gray-400
              "
            >
              Autres extensions : Agoè et projet Alpha Sud à Baguida
            </p>
          </div>

          {/* TÉLÉPHONE */}
          <div
            className="
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-red-50
                text-red-600
              "
            >
              <Phone size={20} />
            </div>

            <h3
              className="
                mt-5
                text-lg
                font-black
                text-gray-900
              "
            >
              Téléphone
            </h3>

            <div
              className="
                mt-3
                space-y-2
                text-sm
                text-gray-500
              "
            >
              <p>+228 22 22 24 68</p>
              <p>+228 99 11 11 11</p>
              <p>+228 92 11 11 11</p>
            </div>

            <p
              className="
                mt-4
                text-xs
                font-semibold
                text-gray-400
              "
            >
              WhatsApp : +228 99 11 11 11
            </p>
          </div>

          {/* CONTACT */}
          <div
            className="
              rounded-3xl
              border
              border-yellow-100
              bg-white/90
              p-6
              shadow-sm
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-yellow-50
                text-yellow-600
              "
            >
              <Mail size={20} />
            </div>

            <h3
              className="
                mt-5
                text-lg
                font-black
                text-gray-900
              "
            >
              Nous contacter
            </h3>

            <p
              className="
                mt-3
                text-sm
                text-gray-500
              "
            >
              contact@ecolealpha.com
            </p>

            <a
              href="https://ecolealpha.com"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-5
                inline-flex
                items-center
                gap-2
                text-xs
                font-bold
                text-yellow-700
                transition
                hover:text-red-600
              "
            >
              Visiter le site officiel
              <ArrowRight size={14} />
            </a>
          </div>
        </section>

        {/* ===================================================== */}
        {/* NOUVEAU FOOTER                                       */}
        {/* ===================================================== */}
      
      </div>
    </div>
  );
}
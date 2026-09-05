h2
                        className="
                          mt-2
                          font-display
                          text-2xl
                          font-bold
                          text-white
                          sm:text-3xl
                        "
                      >
                        Créer un compte
                      </h2>

                      <p
                        className="
                          mx-auto
                          mt-2
                          max-w-sm
                          text-xs
                          leading-5
                          text-gray-400
                        "
                      >
                        Rejoignez ALPHA et découvrez
                        une nouvelle façon de gérer
                        votre établissement scolaire.
                      </p>

                    </div>

                    {/* FORMULAIRE */}

                    <form
                      onSubmit={handleRegister}
                      className="mt-5 space-y-3"
                    >

                      {/* NOM */}

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            font-medium
                            tracking-wider
                            text-gray-400
                          "
                        >
                          NOM COMPLET
                        </label>

                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) =>
                            setName(e.target.value)
                          }
                          placeholder="Votre nom complet"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/70
                            px-4
                            text-sm
                            text-white
                            outline-none
                            transition
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]/60
                            focus:ring-1
                            focus:ring-[#D4AF37]/20
                          "
                        />

                      </div>

                      {/* EMAIL */}

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            font-medium
                            tracking-wider
                            text-gray-400
                          "
                        >
                          EMAIL
                        </label>

                        <input
                          type="email"
                          required
                          value={registerEmail}
                          onChange={(e) =>
                            setRegisterEmail(e.target.value)
                          }
                          placeholder="vous@ecole.tg"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/70
                            px-4
                            text-sm
                            text-white
                            outline-none
                            transition
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]/60
                            focus:ring-1
                            focus:ring-[#D4AF37]/20
                          "
                        />

                      </div>

                      {/* PASSWORD */}

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            font-medium
                            tracking-wider
                            text-gray-400
                          "
                        >
                          MOT DE PASSE
                        </label>

                        <input
                          type="password"
                          required
                          value={registerPassword}
                          onChange={(e) =>
                            setRegisterPassword(e.target.value)
                          }
                          placeholder="••••••••"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/70
                            px-4
                            text-sm
                            text-white
                            outline-none
                            transition
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]/60
                            focus:ring-1
                            focus:ring-[#D4AF37]/20
                          "
                        />

                      </div>

                      {/* CONFIRMATION */}

                      <div>

                        <label
                          className="
                            mb-1.5
                            block
                            text-[10px]
                            font-medium
                            tracking-wider
                            text-gray-400
                          "
                        >
                          CONFIRMER LE MOT DE PASSE
                        </label>

                        <input
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(e) =>
                            setConfirmPassword(e.target.value)
                          }
                          placeholder="••••••••"
                          className="
                            h-10
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#050914]/70
                            px-4
                            text-sm
                            text-white
                            outline-none
                            transition
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]/60
                            focus:ring-1
                            focus:ring-[#D4AF37]/20
                          "
                        />

                      </div>

                      {/* REMEMBER */}

                      <label
                        className="
                          flex
                          cursor-pointer
                          items-center
                          justify-center
                          gap-2
                          pt-1
                          text-xs
                          text-gray-400
                        "
                      >

                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) =>
                            setRememberMe(e.target.checked)
                          }
                          className="
                            h-4
                            w-4
                            rounded
                            border-white/20
                            bg-[#050914]
                            accent-[#D4AF37]
                          "
                        />

                        <span>
                          Se souvenir de moi
                        </span>

                      </label>

                      {/* ERROR */}

                      {error && mode === "register" && (
                        <div
                          className="
                            rounded-xl
                            border
                            border-red-500/20
                            bg-red-500/10
                            px-3
                            py-2
                            text-center
                            text-xs
                            text-red-400
                          "
                        >
                          {error}
                        </div>
                      )}

                      {/* SUCCESS */}

                      {success && (
                        <div
                          className="
                            rounded-xl
                            border
                            border-[#D4AF37]/20
                            bg-[#D4AF37]/10
                            px-3
                            py-2
                            text-center
                            text-xs
                            text-[#F5D76E]
                          "
                        >
                          {success}
                        </div>
                      )}

                      {/* BUTTON */}

                      <button
                        type="submit"
                        disabled={registerLoading}
                        className="
                          mt-1
                          h-11
                          w-full
                          rounded-full
                          bg-[#D4AF37]
                          text-sm
                          font-semibold
                          text-[#050914]
                          shadow-lg
                          shadow-[#D4AF37]/20
                          transition
                          duration-300
                          hover:-translate-y-0.5
                          hover:bg-[#F5D76E]
                          hover:shadow-[#D4AF37]/40
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                        "
                      >
                        {registerLoading
                          ? "Création du compte..."
                          : "Créer mon compte"}
                      </button>

                    </form>

                    {/* RETOUR CONNEXION */}

                    <div className="mt-4 text-center">

                      <p className="text-xs text-gray-500">
                        Vous avez déjà un compte ?
                      </p>

                      <button
                        type="button"
                        onClick={() => changeMode("login")}
                        className="
                          mt-1
                          text-sm
                          font-medium
                          text-[#D4AF37]
                          transition
                          hover:text-[#F5D76E]
                        "
                      >
                        Se connecter
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </section>

          </div>

        </div>

      </section>

      {/* ===================================================== */}
      {/* FOOTER                                                */}
      {/* ===================================================== */}

      <footer
        className="
          relative
          z-10
          border-t
          border-white/5
          px-6
          py-4
        "
      >

        <div className="text-center">

          <p
            className="
              text-[9px]
              uppercase
              tracking-[0.2em]
              text-gray-600
            "
          >
            ALPHA
          </p>

          <p className="mt-1 text-[10px] text-gray-600">
            L'excellence et la réussite de vos enfants
          </p>

        </div>

      </footer>

    </main>
  );
}


/* ========================================================= */
/* PRESENTATION ALPHA                                        */
/* ========================================================= */

function Presentation() {
  return (
    <div
      className="
        flex
        w-full
        max-w-md
        flex-col
        items-center
        text-center
      "
    >

      {/* LOGO */}

      <div
        className="
          relative
          h-40
          w-40
          sm:h-48
          sm:w-48
        "
      >

        <div
          className="
            absolute
            inset-[-35px]
            rounded-full
            bg-[#D4AF37]/10
            blur-[55px]
          "
        />

        <Image
          src="/alpha-logo.png"
          alt="Logo ALPHA"
          fill
          sizes="192px"
          className="
            object-contain
            drop-shadow-[0_0_35px_rgba(212,175,55,0.45)]
          "
        />

      </div>

      {/* TITRE */}

      <p
        className="
          mt-7
          font-mono
          text-[10px]
          uppercase
          tracking-[0.3em]
          text-[#D4AF37]
        "
      >
        ALPHA
      </p>

      <h2
        className="
          mt-3
          font-display
          text-4xl
          font-black
          leading-tight
          text-white
        "
      >
        L'école

        <br />

        <span
          className="
            bg-gradient-to-r
            from-[#D4AF37]
            via-[#F5D76E]
            to-[#D4AF37]
            bg-clip-text
            text-transparent
          "
        >
          autrement.
        </span>
      </h2>

      {/* SOUS-TITRE */}

      <p
        className="
          mt-5
          text-xs
          font-medium
          uppercase
          tracking-[0.14em]
          text-[#F5D76E]
        "
      >
        L'EXCELLENCE ET LA RÉUSSITE
        <br />
        DE VOS ENFANTS
      </p>

      {/* LIGNE */}

      <div
        className="
          mt-5
          h-px
          w-20
          bg-[#D4AF37]
          shadow-[0_0_15px_rgba(212,175,55,0.7)]
        "
      />

      {/* DESCRIPTION */}

      <p
        className="
          mt-5
          text-sm
          leading-7
          text-gray-400
        "
      >
        Une plateforme pensée pour accompagner
        les établissements scolaires dans leur
        transformation numérique.
      </p>

    </div>
  );
}
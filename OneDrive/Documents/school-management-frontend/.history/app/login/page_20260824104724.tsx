ame="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* MOT DE PASSE */}

                      <div>

                        <label
                          htmlFor="login-password"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
                        >
                          Mot de passe
                        </label>

                        <input
                          id="login-password"
                          type="password"
                          required
                          autoComplete="current-password"
                          value={password}
                          onChange={(event) =>
                            setPassword(event.target.value)
                          }
                          placeholder="••••••••"
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* SE SOUVENIR */}

                      <label
                        className="
                          flex
                          cursor-pointer
                          items-center
                          gap-3
                          text-sm
                          text-gray-400
                        "
                      >

                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(event) =>
                            setRememberMe(
                              event.target.checked
                            )
                          }
                          className="
                            h-4
                            w-4
                            accent-[#D4AF37]
                          "
                        />

                        Se souvenir de moi

                      </label>

                      {/* BOUTON */}

                      <button
                        type="submit"
                        disabled={loading}
                        className="
                          mt-1
                          w-full
                          rounded-full
                          bg-[#D4AF37]
                          py-3.5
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
                        {loading
                          ? "Connexion..."
                          : "Se connecter"}
                      </button>

                      {/* CHANGEMENT */}

                      <div className="mt-3 text-center">

                        <p className="text-sm text-gray-500">
                          Vous n'avez pas encore de compte ?
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            changeMode("register")
                          }
                          className="
                            mt-2
                            text-sm
                            font-medium
                            text-[#D4AF37]
                            transition
                            hover:text-[#F5D76E]
                            hover:underline
                          "
                        >
                          Créer un compte
                        </button>

                      </div>

                    </form>

                  ) : (

                    /* ================================================= */
                    /* INSCRIPTION                                       */
                    /* ================================================= */

                    <form
                      onSubmit={handleRegister}
                      className="flex flex-col gap-4"
                    >

                      {/* NOM */}

                      <div>

                        <label
                          htmlFor="register-name"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
                        >
                          Nom complet
                        </label>

                        <input
                          id="register-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(event) =>
                            setName(event.target.value)
                          }
                          placeholder="Votre nom complet"
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* EMAIL */}

                      <div>

                        <label
                          htmlFor="register-email"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
                        >
                          Email
                        </label>

                        <input
                          id="register-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(event) =>
                            setEmail(event.target.value)
                          }
                          placeholder="vous@ecole.tg"
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* MOT DE PASSE */}

                      <div>

                        <label
                          htmlFor="register-password"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
                        >
                          Mot de passe
                        </label>

                        <input
                          id="register-password"
                          type="password"
                          required
                          autoComplete="new-password"
                          value={password}
                          onChange={(event) =>
                            setPassword(event.target.value)
                          }
                          placeholder="••••••••"
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* CONFIRMATION */}

                      <div>

                        <label
                          htmlFor="register-confirm"
                          className="
                            mb-2
                            block
                            font-mono
                            text-[11px]
                            uppercase
                            tracking-wider
                            text-gray-500
                          "
                        >
                          Confirmer le mot de passe
                        </label>

                        <input
                          id="register-confirm"
                          type="password"
                          required
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(event) =>
                            setConfirmPassword(
                              event.target.value
                            )
                          }
                          placeholder="••••••••"
                          className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-[#070b16]/80
                            px-4
                            py-3
                            text-sm
                            text-white
                            outline-none
                            transition
                            duration-300
                            placeholder:text-gray-600
                            focus:border-[#D4AF37]
                            focus:ring-2
                            focus:ring-[#D4AF37]/10
                          "
                        />

                      </div>

                      {/* SE SOUVENIR */}

                      <label
                        className="
                          mt-1
                          flex
                          cursor-pointer
                          items-center
                          gap-3
                          text-sm
                          text-gray-400
                        "
                      >

                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(event) =>
                            setRememberMe(
                              event.target.checked
                            )
                          }
                          className="
                            h-4
                            w-4
                            accent-[#D4AF37]
                          "
                        />

                        Se souvenir de moi

                      </label>

                      {/* BOUTON */}

                      <button
                        type="submit"
                        disabled={loading}
                        className="
                          mt-1
                          w-full
                          rounded-full
                          bg-[#D4AF37]
                          py-3.5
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
                        {loading
                          ? "Création du compte..."
                          : "Créer mon compte"}
                      </button>

                      {/* CHANGEMENT */}

                      <div className="mt-2 text-center">

                        <p className="text-sm text-gray-500">
                          Vous avez déjà un compte ?
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            changeMode("login")
                          }
                          className="
                            mt-2
                            text-sm
                            font-medium
                            text-[#D4AF37]
                            transition
                            hover:text-[#F5D76E]
                            hover:underline
                          "
                        >
                          Se connecter
                        </button>

                      </div>

                    </form>
                  )}

                </div>

              </section>

            </div>

          </div>

          {/* ================================================= */}
          {/* FOOTER                                            */}
          {/* ================================================= */}

          <p
            className="
              mt-5
              text-center
              font-mono
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-gray-600
            "
          >

            ALPHA — L'EXCELLENCE ET LA REUSSITE DE VOS ENFANTS
          </p>

        </div>

      </div>

    </main>
  );
}
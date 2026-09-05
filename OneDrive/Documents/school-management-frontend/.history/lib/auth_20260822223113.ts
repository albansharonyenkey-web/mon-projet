export type AuthData = {
  token: string;
  role: string;
};

/**
 * Sauvegarde les informations d'authentification.
 *
 * rememberMe = true
 * → localStorage
 *
 * rememberMe = false
 * → sessionStorage
 */
export function saveAuth(
  token: string,
  role: string,
  rememberMe: boolean
) {
  const authData: AuthData = {
    token,
    role,
  };

  // Nettoyer les anciennes données
  localStorage.removeItem("alpha_token");
  localStorage.removeItem("alpha_role");
  localStorage.removeItem("alpha_remembered");

  sessionStorage.removeItem("alpha_token");
  sessionStorage.removeItem("alpha_role");

  if (rememberMe) {
    // Se souvenir de l'utilisateur
    localStorage.setItem("alpha_token", token);
    localStorage.setItem("alpha_role", role);
    localStorage.setItem("alpha_remembered", "true");
  } else {
    // Session uniquement pour cette ouverture du navigateur
    sessionStorage.setItem("alpha_token", token);
    sessionStorage.setItem("alpha_role", role);
  }
}

/**
 * Récupère le token disponible.
 */
export function getToken(): string | null {
  const sessionToken = sessionStorage.getItem("alpha_token");

  if (sessionToken) {
    return sessionToken;
  }

  const persistentToken = localStorage.getItem("alpha_token");

  if (persistentToken) {
    return persistentToken;
  }

  return null;
}

/**
 * Récupère le rôle de l'utilisateur.
 */
export function getRole(): string | null {
  const sessionRole = sessionStorage.getItem("alpha_role");

  if (sessionRole) {
    return sessionRole;
  }

  return localStorage.getItem("alpha_role");
}

/**
 * Vérifie si l'utilisateur a demandé
 * à être mémorisé.
 */
export function isRemembered(): boolean {
  return localStorage.getItem("alpha_remembered") === "true";
}

/**
 * Vérifie si l'utilisateur possède
 * une session.
 */
export function isAuthenticated(): boolean {
  return getToken() !== null;
}

/**
 * Déconnexion complète.
 */
export function logout() {
  localStorage.removeItem("alpha_token");
  localStorage.removeItem("alpha_role");
  localStorage.removeItem("alpha_remembered");

  sessionStorage.removeItem("alpha_token");
  sessionStorage.removeItem("alpha_role");
}
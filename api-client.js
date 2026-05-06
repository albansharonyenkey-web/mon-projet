// ===== API CLIENT POUR MYSQL =====
// Ce fichier permet à l'application d'interagir avec la base de données MySQL

const API_URL = './api.php';
const USE_DATABASE = true; // Mettre à false pour utiliser LocalStorage

// ===== CLASSE API MYSQL =====
class PlanningAPI {
  static async request(action, method = 'GET', body = null) {
    try {
      const options = {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        }
      };

      if (body) {
        options.body = JSON.stringify(body);
      }

      const url = `${API_URL}?action=${action}`;
      const response = await fetch(url, options);
      const data = await response.json();

      if (!response.ok && data.error) {
        throw new Error(data.error);
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      return { error: error.message };
    }
  }

  // ===== TÂCHES =====
  static async getTaches() {
    return await this.request('getTaches');
  }

  static async ajouterTache(tache) {
    return await this.request('ajouterTache', 'POST', tache);
  }

  static async modifierTache(id, tache) {
    return await this.request('modifierTache', 'PUT', { id, ...tache });
  }

  static async supprimerTache(id) {
    return await this.request('supprimerTache', 'DELETE', { id });
  }

  static async marquerTerminee(id, done) {
    return await this.request('marquerTerminee', 'PUT', { id, done });
  }

  // ===== PROFIL =====
  static async getProfil() {
    return await this.request('getProfil');
  }

  static async sauvegarderProfil(profil) {
    return await this.request('sauvegarderProfil', 'POST', profil);
  }

  // ===== PARAMÈTRES =====
  static async getParametres() {
    return await this.request('getParametres');
  }

  static async sauvegarderParametres(parametres) {
    return await this.request('sauvegarderParametres', 'POST', parametres);
  }
}

// ===== SYNCHRONISATION MYSQL + LOCALSTORAGE =====
class SyncManager {
  static async chargerDepuisMySQL() {
    if (!USE_DATABASE) return false;

    try {
      const result = await PlanningAPI.getTaches();
      if (result.status === 'success' && result.data) {
        // Convertir les IDs en nombres
        result.data.forEach(t => {
          t.id = parseInt(t.id);
          t.dateCreation = t.date_creation;
        });
        localStorage.setItem('taches-planning', JSON.stringify(result.data));
        return true;
      }
    } catch (error) {
      console.warn('Erreur lors du chargement depuis MySQL:', error);
    }
    return false;
  }

  static async sauvegarderVersMysql(taches) {
    if (!USE_DATABASE) return false;

    try {
      // Pour chaque tâche, l'envoyer à MySQL
      for (const tache of taches) {
        if (tache.id && tache.id > 0) {
          // Modifier si existe
          await PlanningAPI.modifierTache(tache.id, {
            tache: tache.tache,
            heure: tache.heure,
            date: tache.date,
            categorie: tache.categorie,
            artiste: tache.artiste,
            note: tache.note,
            priorite: tache.priorite,
            repetition: tache.repetition
          });
        } else {
          // Ajouter si nouveau
          const result = await PlanningAPI.ajouterTache({
            tache: tache.tache,
            heure: tache.heure,
            date: tache.date,
            categorie: tache.categorie,
            artiste: tache.artiste,
            note: tache.note,
            priorite: tache.priorite,
            repetition: tache.repetition
          });
          if (result.status === 'success' && result.id) {
            tache.id = result.id;
          }
        }
      }
      return true;
    } catch (error) {
      console.warn('Erreur lors de la sauvegarde vers MySQL:', error);
    }
    return false;
  }

  static async chargerProfilMySQL() {
    if (!USE_DATABASE) return false;

    try {
      const result = await PlanningAPI.getProfil();
      if (result.status === 'success' && result.data) {
        localStorage.setItem('planning-profil', JSON.stringify(result.data));
        return true;
      }
    } catch (error) {
      console.warn('Erreur lors du chargement du profil:', error);
    }
    return false;
  }

  static async sauvegarderProfilMySQL(profil) {
    if (!USE_DATABASE) return false;

    try {
      await PlanningAPI.sauvegarderProfil(profil);
      return true;
    } catch (error) {
      console.warn('Erreur lors de la sauvegarde du profil:', error);
    }
    return false;
  }

  static async chargerParametresMySQL() {
    if (!USE_DATABASE) return false;

    try {
      const result = await PlanningAPI.getParametres();
      if (result.status === 'success' && result.data) {
        localStorage.setItem('planning-parametres', JSON.stringify(result.data));
        return true;
      }
    } catch (error) {
      console.warn('Erreur lors du chargement des paramètres:', error);
    }
    return false;
  }

  static async sauvegarderParametresMySQL(parametres) {
    if (!USE_DATABASE) return false;

    try {
      await PlanningAPI.sauvegarderParametres(parametres);
      return true;
    } catch (error) {
      console.warn('Erreur lors de la sauvegarde des paramètres:', error);
    }
    return false;
  }

  static async supprimerTacheMySQL(id) {
    if (!USE_DATABASE) return false;

    try {
      await PlanningAPI.supprimerTache(id);
      return true;
    } catch (error) {
      console.warn('Erreur lors de la suppression:', error);
    }
    return false;
  }

  static async marquerTermineeMySQL(id, done) {
    if (!USE_DATABASE) return false;

    try {
      await PlanningAPI.marquerTerminee(id, done ? 1 : 0);
      return true;
    } catch (error) {
      console.warn('Erreur lors de la mise à jour:', error);
    }
    return false;
  }
}

// ===== INTÉGRATION AVEC L'APP EXISTANTE =====
// Modifier les fonctions existantes pour utiliser MySQL + LocalStorage

// Redéfinir chargerDepuisLocalStorage pour inclure MySQL
const chargerDepuisLocalStorageOriginal = function() {
  // Charger depuis MySQL en priorité
  SyncManager.chargerDepuisMySQL().then(() => {
    // Puis charger depuis LocalStorage
    const data = localStorage.getItem('taches-planning');
    if (data) {
      taches = JSON.parse(data);
      afficherTaches();
      mettreAJourStats();
    }
  }).catch(() => {
    // Si MySQL échoue, utiliser LocalStorage uniquement
    const data = localStorage.getItem('taches-planning');
    if (data) {
      taches = JSON.parse(data);
      afficherTaches();
      mettreAJourStats();
    }
  });

  // Charger le profil
  SyncManager.chargerProfilMySQL().then(() => {
    const profileData = localStorage.getItem('planning-profil');
    if (profileData) {
      const savedProfil = JSON.parse(profileData);
      profil.avatar = savedProfil.avatar || profil.avatar;
      profil.photo = savedProfil.photo || profil.photo;
      profil.nom = savedProfil.nom || profil.nom;
      profil.objectif = savedProfil.objectif || profil.objectif;
      profil.ville = savedProfil.ville || profil.ville;
      afficherProfil();
      if (profil.ville) afficherMeteo(profil.ville);
    }
  });

  // Charger les paramètres
  SyncManager.chargerParametresMySQL();
};

// Redéfinir sauvegarderLocalStorage pour inclure MySQL
const sauvegarderLocalStorageOriginal = function() {
  localStorage.setItem('taches-planning', JSON.stringify(taches));
  if (USE_DATABASE) {
    SyncManager.sauvegarderVersMysql(taches);
  }
};

// Redéfinir supprimerTache pour inclure MySQL
const supprimerTacheOriginal = function(id) {
  taches = taches.filter(t => t.id !== id);
  sauvegarderLocalStorage();
  afficherTaches();
  mettreAJourStats();
  afficherToast('Tâche supprimée', '#ef4444');
  
  // Supprimer aussi de MySQL
  if (USE_DATABASE) {
    SyncManager.supprimerTacheMySQL(id);
  }
};

// Redéfinir toggleDone pour inclure MySQL
const toggleDoneOriginal = function(id) {
  const t = taches.find(t => t.id === id);
  if (t) {
    t.done = !t.done;
    sauvegarderLocalStorage();
    afficherTaches();
    mettreAJourStats();
    afficherToast(t.done ? 'Tâche terminée !' : 'Tâche réouverte');
    
    // Mettre à jour dans MySQL
    if (USE_DATABASE) {
      SyncManager.marquerTermineeMySQL(id, t.done);
    }
  }
};

// Redéfinir sauvegarderProfil pour inclure MySQL
const sauvegarderProfilOriginal = function() {
  profil.nom = document.getElementById('profil-nom').value.trim();
  profil.objectif = document.getElementById('profil-objectif').value.trim();
  profil.ville = document.getElementById('profil-ville').value.trim();

  localStorage.setItem('planning-profil', JSON.stringify(profil));
  afficherProfil();
  fermerModal('modal-profil');
  afficherToast('Profil sauvegardé !', '#4ade80');
  
  if (profil.ville) afficherMeteo(profil.ville);
  
  // Sauvegarder dans MySQL
  if (USE_DATABASE) {
    SyncManager.sauvegarderProfilMySQL(profil);
  }
};

console.log('API MySQL chargée. USE_DATABASE =', USE_DATABASE);

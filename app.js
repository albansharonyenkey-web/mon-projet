// ===== DONNÉES =====
let taches = [];
let filtreActif = 'tous';
let themeActuel = 'dark';
let tacheEnEdition = null;
let calDate = new Date();

const profil = {
  photo: '',
  avatar: 'default',
  nom: '',
  objectif: '',
  ville: ''
};

const repeatLabels = {
  none: 'Aucune',
  daily: 'Tous les jours',
  weekly: 'Chaque semaine',
  weekdays: 'Jours ouvrables',
  weekend: 'Week-end'
};

const categorieLabels = {
  travail: 'Travail', sport: 'Sport', perso: 'Personnel', sante: 'Santé', etudes: 'Études'
};

function getTaskDate(t) {
  if (t.date) return t.date;
  if (t.dateCreation) return t.dateCreation.slice(0, 10);
  return new Date().toISOString().slice(0, 10);
}

function formatDateDisplay(dateStr) {
  return dateStr ? new Date(dateStr).toLocaleDateString('fr-FR') : '';
}

function formatTimeDisplay(timeStr) {
  return timeStr || '';
}

// Service Worker pour les notifications persistantes
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  self.clients.claim();
});

self.addEventListener('push', (event) => {
  const data = event.data.json();
  const options = {
    body: data.body,
    tag: 'alarme-planning',
    requireInteraction: true,
    vibrate: [200, 100, 200],
    sound: 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }
      return clients.openWindow('/');
    })
  );
});

// URLs YouTube et IDs Spotify des artistes (gratuit et accessible)
const sons = {
  // Classiques
  "ameka zrai":    "1qXnDqsGqsI", // YouTube ID
  "fally ipupa":   "1TA5iikDuwQVNDwp4Iz1jw", // Spotify
  "himra":         "7fSqwkXgMVo7Z5ZSct2kmt", // Spotify
  "didi b":        "6eGPfRvMtXkP9yGT3KcXjV", // Spotify
  "joachim migos": "4vwtIqJJXoxn2XxF8xPTA8", // Spotify
  // Jeunes talents africains
  "dopelym":       "https://www.youtube.com/watch?v=gUsm8p8HqT4", // YouTube
  "jeune lion":    "https://www.youtube.com/watch?v=vXs92TF9K9k", // YouTube
  "tripa gninnin": "https://www.youtube.com/watch?v=n4aFlhSAjz4", // YouTube
  "tiakola":       "https://www.youtube.com/watch?v=S4YPvQpfQcY", // YouTube
  "gazo":          "https://www.youtube.com/watch?v=1y6smkAMH7M", // YouTube
  "la mano":       "https://www.youtube.com/watch?v=CaY4K2kkKpk", // YouTube
  "travis scott":  "7qiZfU4dY1cK0F0L0K0L0M", // Spotify ID
  "wizkid":        "4qyE8HBcwQS3l2NyiMvV0Q", // Spotify ID
  "amapiano":      "https://www.youtube.com/watch?v=VxIqMrXqKXU" // YouTube - Amapiano Mix
};

// ===== INITIALISATION =====
window.onload = function () {
  chargerDepuisLocalStorage();
  afficherDate();
  mettreAJourStats();
  setInterval(verifierAlarmes, 10000); // Vérifier toutes les 10 sec pour plus de réactivité
  demanderNotifications();

  const todayDate = new Date().toISOString().slice(0, 10);
  const dateInput = document.getElementById('date');
  if (dateInput && !dateInput.value) dateInput.value = todayDate;
  const editDateInput = document.getElementById('edit-date');
  if (editDateInput && !editDateInput.value) editDateInput.value = todayDate;
  
  // Enregistrer le service worker pour les notifications persistantes
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(err => {
      console.log('Service Worker enregistrement échoué:', err);
    });
  }

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function (e) {
      if (e.target === this) {
        fermerModal(this.id);
      }
    });
  });
};

// ===== DATE =====
function afficherDate() {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const date = new Date().toLocaleDateString('fr-FR', options);
  document.getElementById('date-today').textContent = date.charAt(0).toUpperCase() + date.slice(1);
}

// ===== THEME =====
function toggleTheme() {
  themeActuel = themeActuel === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', themeActuel === 'light' ? 'light' : '');
  document.getElementById('btn-theme').textContent = themeActuel === 'dark' ? 'Clair' : 'Sombre';
  localStorage.setItem('theme', themeActuel);
}

// ===== AJOUTER TÂCHE =====
function ajouterTache() {
  const tache    = document.getElementById('tache').value.trim();
  const heure    = document.getElementById('heure').value;
  const date     = document.getElementById('date').value;
  const categorie= document.getElementById('categorie').value;
  const artiste  = document.getElementById('artiste').value;
  const note     = document.getElementById('note').value.trim();
  const priorite = document.querySelector('input[name="priorite"]:checked')?.value || 'normal';
  const repetition = document.getElementById('repetition').value;

  if (!tache || !heure || !date) {
    afficherToast('Remplis le nom, la date et l\'heure !', '#f59e0b');
    return;
  }

  const nouvelleTache = {
    id: Date.now(),
    tache,
    heure,
    date,
    categorie,
    artiste,
    note,
    priorite,
    repetition,
    done: false,
    dateCreation: new Date().toISOString()
  };

  taches.push(nouvelleTache);
  sauvegarderLocalStorage();
  afficherTaches();
  mettreAJourStats();

  // Reset formulaire
  document.getElementById('tache').value = '';
  document.getElementById('heure').value = '';
  document.getElementById('date').value = new Date().toISOString().slice(0, 10);
  document.getElementById('note').value = '';
  document.getElementById('repetition').value = 'none';

  afficherToast('Tâche ajoutée avec succès !');
}

// ===== AFFICHER TÂCHES =====
function afficherTaches() {
  const liste = document.getElementById('liste-taches');
  const recherche = document.getElementById('recherche').value.toLowerCase();

  let tachesFiltrees = [...taches];

  // Filtre actif
  if (filtreActif === 'urgent') {
    tachesFiltrees = tachesFiltrees.filter(t => t.priorite === 'urgent' && !t.done);
  } else if (filtreActif === 'en-cours') {
    tachesFiltrees = tachesFiltrees.filter(t => !t.done);
  } else if (filtreActif === 'done') {
    tachesFiltrees = tachesFiltrees.filter(t => t.done);
  }

  // Recherche
  if (recherche) {
    tachesFiltrees = tachesFiltrees.filter(t =>
      t.tache.toLowerCase().includes(recherche) ||
      t.artiste.toLowerCase().includes(recherche) ||
      t.categorie.toLowerCase().includes(recherche)
    );
  }

  // Tri : urgent en premier, ensuite par heure
  tachesFiltrees.sort((a, b) => {
    if (!a.done && b.done) return -1;
    if (a.done && !b.done) return 1;
    const prio = { urgent: 0, normal: 1, faible: 2 };
    if (prio[a.priorite] !== prio[b.priorite]) return prio[a.priorite] - prio[b.priorite];
    return a.heure.localeCompare(b.heure);
  });

  if (tachesFiltrees.length === 0) {
    liste.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📋</div>
        <p>Aucune tâche trouvée</p>
        <span>${recherche ? 'Essaie un autre mot-clé' : 'Ajoute ta première tâche !'}</span>
      </div>
    `;
    return;
  }

  liste.innerHTML = tachesFiltrees.map(t => {
    const repeatBadge = t.repetition && t.repetition !== 'none'
      ? `<span class="badge badge-repeat">${repeatLabels[t.repetition] || ''}</span>`
      : '';

    return `
      <div class="tache-card ${t.done ? 'done' : ''} ${t.priorite}" id="card-${t.id}">
        <div class="tache-left">
          <div class="tache-checkbox" onclick="toggleDone(${t.id})"></div>
          <div class="tache-info">
            <h3>${t.tache}</h3>
            <div class="tache-meta">
              <span class="badge badge-date">Date ${formatDateDisplay(t.date)}</span>
              <span class="badge badge-heure">Heure ${t.heure}</span>
              <span class="badge badge-cat">${categorieLabels[t.categorie] || t.categorie}</span>
              <span class="badge badge-artiste">Artiste ${t.artiste}</span>
              ${repeatBadge}
            </div>
            ${t.note ? `<p class="tache-note">${t.note}</p>` : ''}
          </div>
        </div>
        <div class="tache-actions">
          <button class="btn-action complete" onclick="toggleDone(${t.id})" title="${t.done ? 'Rouvrir' : 'Terminer'}">
            ${t.done ? 'Rouvrir' : 'Terminer'}
          </button>
          <button class="btn-action edit" onclick="ouvrirModalEdit(${t.id})" title="Modifier">Modifier</button>
          <button class="btn-action" onclick="supprimerTache(${t.id})" title="Supprimer">Supprimer</button>
        </div>
      </div>
    `;
  }).join('');
}

// ===== TOGGLE DONE =====
function toggleDone(id) {
  const t = taches.find(t => t.id === id);
  if (t) {
    t.done = !t.done;
    sauvegarderLocalStorage();
    afficherTaches();
    mettreAJourStats();
    afficherToast(t.done ? 'Tâche terminée !' : 'Tâche réouverte');
  }
}

// ===== SUPPRIMER TÂCHE =====
function supprimerTache(id) {
  taches = taches.filter(t => t.id !== id);
  sauvegarderLocalStorage();
  afficherTaches();
  mettreAJourStats();
  afficherToast('Tâche supprimée', '#ef4444');
}

// ===== OUVRIR MODALE D'ÉDITION =====
function ouvrirModalEdit(id) {
  const t = taches.find(t => t.id === id);
  if (!t) return;

  tacheEnEdition = id;
  document.getElementById('edit-tache').value = t.tache;
  document.getElementById('edit-heure').value = t.heure;
  document.getElementById('edit-date').value = getTaskDate(t);
  document.getElementById('edit-note').value = t.note || '';
  document.getElementById('edit-categorie').value = t.categorie;
  document.getElementById('edit-artiste').value = t.artiste;
  document.getElementById('edit-repetition').value = t.repetition || 'none';

  const radioEditPrio = document.querySelector(`input[name="edit-priorite"][value="${t.priorite}"]`);
  if (radioEditPrio) radioEditPrio.checked = true;
  ouvrirModal('modal-edit');
}

function ouvrirModal(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.style.display = 'flex';
  setTimeout(() => overlay.classList.add('visible'), 10);
}

function fermerModal(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.remove('visible');
  setTimeout(() => {
    overlay.style.display = 'none';
    if (id === 'modal-edit') tacheEnEdition = null;
  }, 300);
}

function sauvegarderModification() {
  if (!tacheEnEdition) return;

  const t = taches.find(t => t.id === tacheEnEdition);
  if (!t) return;

  const nouvTache = document.getElementById('edit-tache').value.trim();
  const nouvHeure = document.getElementById('edit-heure').value;
  const nouvDate = document.getElementById('edit-date').value;
  const nouvCategorie = document.getElementById('edit-categorie').value;
  const nouvArtiste = document.getElementById('edit-artiste').value;
  const nouvNote = document.getElementById('edit-note').value.trim();
  const nouvPriorite = document.querySelector('input[name="edit-priorite"]:checked')?.value || 'normal';
  const nouvRepetition = document.getElementById('edit-repetition').value;

  if (!nouvTache || !nouvHeure || !nouvDate) {
    afficherToast('Remplis le nom, la date et l\'heure !', '#f59e0b');
    return;
  }

  t.tache = nouvTache;
  t.heure = nouvHeure;
  t.date = nouvDate;
  t.categorie = nouvCategorie;
  t.artiste = nouvArtiste;
  t.note = nouvNote;
  t.priorite = nouvPriorite;
  t.repetition = nouvRepetition;

  sauvegarderLocalStorage();
  afficherTaches();
  mettreAJourStats();
  fermerModal('modal-edit');
  afficherToast('Tâche modifiée avec succès !', '#22c55e');
}

// ===== FILTRES =====
function filtrer(filtre, btn) {
  filtreActif = filtre;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  afficherTaches();
}

// ===== RECHERCHE =====
function rechercherTaches() {
  afficherTaches();
}

// ===== STATS =====
function calculerStreak() {
  const dates = [...new Set(taches
    .filter(t => t.done)
    .map(t => new Date(t.dateCreation).toISOString().slice(0, 10))
  )];

  if (dates.length === 0) return 0;

  const jours = new Set(dates);
  let streak = 0;
  const jour = new Date();
  jour.setHours(0, 0, 0, 0);

  while (jours.has(jour.toISOString().slice(0, 10))) {
    streak += 1;
    jour.setDate(jour.getDate() - 1);
  }

  return streak;
}

function mettreAJourStats() {
  const total   = taches.length;
  const done    = taches.filter(t => t.done).length;
  const pending = total - done;
  const pct     = total > 0 ? Math.round((done / total) * 100) : 0;
  const streak  = calculerStreak();

  document.getElementById('stat-total').textContent   = total;
  document.getElementById('stat-done').textContent    = done;
  document.getElementById('stat-pending').textContent = pending;
  document.getElementById('stat-streak').textContent  = streak;
  document.getElementById('progress-pct').textContent = pct + '%';
  document.getElementById('progress-fill').style.width = pct + '%';
}

// ===== ALARMES =====
function verifierAlarmes() {
  const now = new Date();
  const heureActuelle = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
  const secondeActuelle = now.getSeconds();

  // Vérifier uniquement au début de la minute pour éviter les doublons
  if (secondeActuelle > 30) return;

  taches.forEach(t => {
    if (t.heure === heureActuelle && !t.done) {
      // Marquer comme terminé avec timestamp pour éviter les re-déclenchements
      t.done = true;
      t.alerteEnvoyeeA = now.getTime();
      sauvegarderLocalStorage();

      // Notification avec bruit et vibration (fonctionne même en arrière-plan)
      envoyerNotification(`${t.tache}`, `Il est ${t.heure} - ${t.artiste}.`, t);

      // Jouer la musique localement sans dépendre de YouTube/Spotify
      jouerMusiqueLocale(t.artiste);

      // Mettre à jour l'interface
      afficherTaches();
      mettreAJourStats();
      afficherToast(`Alarme : ${t.tache}`, '#a855f7');
    }
  });
}

// ===== AUDIO CONTEXT GLOBAL =====
let audioContextGlobal = null;

function getAudioContext() {
  if (!audioContextGlobal) {
    try {
      audioContextGlobal = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.log('Web Audio API non supportée');
      return null;
    }
  }
  return audioContextGlobal;
}

// ===== MUSIQUE (SPOTIFY/YOUTUBE) =====
function jouerMusique(artistName, trackId) {
  const container = document.getElementById('spotify-container');
  const player    = document.getElementById('spotify-player');
  
  // Si c'est un lien YouTube complet
  if (trackId && trackId.includes('youtube.com')) {
    const videoId = new URL(trackId).searchParams.get('v');
    player.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  } 
  // Si c'est juste un ID YouTube (pas d'espaces, lettres/chiffres)
  else if (trackId && trackId.length > 10 && trackId.includes('=')) {
    // C'est un URL, extraire le video ID
    const videoId = trackId.split('v=')[1];
    player.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  }
  // Sinon c'est un ID Spotify
  else {
    player.src = `https://open.spotify.com/embed/track/${trackId}`;
  }
  
  container.style.display = 'block';
}

function fermerSpotify() {
  document.getElementById('spotify-container').style.display = 'none';
  document.getElementById('spotify-player').src = '';
}

// ===== NOTIFICATIONS NAVIGATEUR =====
function demanderNotifications() {
  if ('Notification' in window) {
    if (Notification.permission === 'default') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          afficherToast('Notifications activées !', '#22c55e');
        }
      });
    }
  }
}

function envoyerNotification(titre, corps, alarmeData = {}) {
  if ('Notification' in window && Notification.permission === 'granted') {
    // Notification visuelle persistante
    const options = {
      body: corps,
      tag: 'alarme-planning',
      requireInteraction: true,
      vibrate: [200, 100, 200, 100, 200],
      timestamp: new Date().getTime(),
      silent: false
    };

    const notification = new Notification(titre, options);
    
    // Son + vibration immédiate
    jouerSonAlarme();
    vibrerTelephone([200, 100, 200, 100, 200, 100, 200]);
    
    // Relancer le son toutes les 5 secondes pendant 30 secondes
    let count = 0;
    const intervalSon = setInterval(() => {
      if (count < 6) {
        jouerSonAlarme();
        vibrerTelephone([200, 100, 200]);
        count++;
      } else {
        clearInterval(intervalSon);
      }
    }, 5000);
    
    // Garder la notification active
    notification.onclick = () => {
      notification.close();
      clearInterval(intervalSon);
      window.focus();
    };
  }
}

// Jouer un son d'alarme
function jouerSonAlarme() {
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      console.log('AudioContext non disponible');
      return;
    }

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Fréquence de l'alarme (800 Hz)
    oscillator.frequency.value = 800;
    
    // Volume avec fade in-out
    const now = ctx.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

    oscillator.type = 'sine';
    oscillator.start(now);
    oscillator.stop(now + 0.5);
  } catch (e) {
    console.log('Erreur son alarme:', e);
  }
}

// Jouer une mélodie unique pour chaque artiste (sans dépendre de YouTube/Spotify)
function jouerMusiqueLocale(artistName) {
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      console.log('AudioContext non disponible');
      return;
    }

    // Générer une "signature" numérique basée sur le nom de l'artiste
    const hash = Array.from(artistName.toLowerCase())
      .reduce((acc, char) => acc * 31 + char.charCodeAt(0), 0);
    
    // Notes d'une gamme majeure (plus mélodique)
    const notes = [262, 294, 330, 349, 392, 440, 494, 523]; // Do, Ré, Mi, Fa, Sol, La, Si, Do
    
    // Générer 8 notes basées sur le hash
    const melodie = [];
    let hashValue = Math.abs(hash);
    
    for (let i = 0; i < 8; i++) {
      const noteIdx = (hashValue + i) % notes.length;
      melodie.push({
        freq: notes[noteIdx],
        duration: 0.25 + (Math.sin(i) * 0.15) // Durée variable pour un son musical
      });
    }

    // Jouer la mélodie
    let time = ctx.currentTime;
    melodie.forEach((note) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, time);
      
      // Fade in-out pour un son plus naturel
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.15, time + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, time + note.duration);

      osc.start(time);
      osc.stop(time + note.duration);

      time += note.duration;
    });

  } catch (e) {
    console.log('Erreur lecture musique locale:', e);
  }
}

// Vibration du téléphone
function vibrerTelephone(pattern) {
  if ('vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
}

// ===== TOAST =====
function afficherToast(message, couleur = '#a855f7') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.style.background = couleur;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== PROFIL =====
function ouvrirProfil() {
  afficherProfil();
  ouvrirModal('modal-profil');
}

function choisirAvatar(style) {
  profil.avatar = style;
  profil.photo = '';
  const photoInput = document.getElementById('profil-photo');
  if (photoInput) photoInput.value = '';
  afficherProfil();
}

function gererPhotoProfil(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    afficherToast('Choisis une image valide.', '#f59e0b');
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    profil.photo = reader.result;
    afficherProfil();
  };
  reader.readAsDataURL(file);
}

function retirerPhotoProfil() {
  profil.photo = '';
  const photoInput = document.getElementById('profil-photo');
  if (photoInput) photoInput.value = '';
  afficherProfil();
}

function sauvegarderProfil() {
  profil.nom = document.getElementById('profil-nom').value.trim();
  profil.objectif = document.getElementById('profil-objectif').value.trim();
  profil.ville = document.getElementById('profil-ville').value.trim();

  localStorage.setItem('planning-profil', JSON.stringify(profil));
  afficherProfil();
  fermerModal('modal-profil');
  afficherToast('Profil sauvegardé !', '#4ade80');
  if (profil.ville) afficherMeteo(profil.ville);
}

function afficherProfil() {
  const avatarEl = document.getElementById('profil-avatar-display');
  const initials = profil.nom ? profil.nom.trim().charAt(0).toUpperCase() : 'P';

  if (profil.photo) {
    avatarEl.innerHTML = `<img src="${profil.photo}" alt="Photo de profil">`;
    avatarEl.className = 'profil-avatar profil-avatar-photo';
  } else {
    avatarEl.textContent = initials;
    avatarEl.className = `profil-avatar profil-avatar-${profil.avatar}`;
  }

  document.getElementById('profil-nom').value = profil.nom;
  document.getElementById('profil-objectif').value = profil.objectif;
  document.getElementById('profil-ville').value = profil.ville;
}

async function afficherMeteo(ville) {
  if (!ville) return;

  try {
    const geoResp = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`);
    const geoData = await geoResp.json();
    if (!geoData.results || !geoData.results.length) return;

    const { latitude, longitude, name } = geoData.results[0];
    const weatherResp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius`);
    const weatherData = await weatherResp.json();

    if (!weatherData.current_weather) return;
    const temperature = Math.round(weatherData.current_weather.temperature);

    document.getElementById('meteo-icon').textContent = 'Météo';
    document.getElementById('meteo-temp').textContent = `${temperature}°`;
    document.getElementById('meteo-ville').textContent = name;
  } catch (error) {
    console.warn('Impossible de récupérer la météo', error);
  }
}

// ===== STATS =====
function ouvrirStats() {
  const body = document.getElementById('stats-body');
  const total = taches.length;
  const done = taches.filter(t => t.done).length;
  const pending = total - done;
  const urgent = taches.filter(t => t.priorite === 'urgent').length;
  const today = new Date().toISOString().slice(0, 10);
  const todayTasks = taches.filter(t => t.dateCreation.startsWith(today));
  const todayDone = todayTasks.filter(t => t.done).length;

  body.innerHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; margin-bottom: 24px;">
      <div class="stat-card">
        <span class="stat-number">${total}</span>
        <span class="stat-label">Total tâches</span>
      </div>
      <div class="stat-card">
        <span class="stat-number">${done}</span>
        <span class="stat-label">Terminées</span>
      </div>
      <div class="stat-card">
        <span class="stat-number">${pending}</span>
        <span class="stat-label">En attente</span>
      </div>
      <div class="stat-card">
        <span class="stat-number">${urgent}</span>
        <span class="stat-label">Urgentes</span>
      </div>
    </div>
    <div style="margin-bottom: 24px;">
      <h4 style="color: var(--text-primary); margin-bottom: 12px;">Aujourd'hui</h4>
      <div style="display: flex; gap: 16px;">
        <div class="stat-card">
          <span class="stat-number">${todayTasks.length}</span>
          <span class="stat-label">Tâches créées</span>
        </div>
        <div class="stat-card">
          <span class="stat-number">${todayDone}</span>
          <span class="stat-label">Terminées</span>
        </div>
      </div>
    </div>
    <div>
      <h4 style="color: var(--text-primary); margin-bottom: 12px;">Répartition par catégorie</h4>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px;">
        ${['travail', 'sport', 'perso', 'sante', 'etudes'].map(cat => {
          const count = taches.filter(t => t.categorie === cat).length;
          return count > 0 ? `
            <div class="stat-card">
              <span class="stat-number">${count}</span>
              <span class="stat-label">${cat}</span>
            </div>
          ` : '';
        }).join('')}
      </div>
    </div>
  `;
  ouvrirModal('modal-stats');
}

// ===== VUES =====
function changerVue(vue, btn) {
  document.querySelectorAll('.vue-tab').forEach(tab => tab.classList.remove('active'));
  if (btn) btn.classList.add('active');

  document.getElementById('vue-liste').style.display = vue === 'liste' ? 'block' : 'none';
  document.getElementById('vue-calendrier').style.display = vue === 'calendrier' ? 'block' : 'none';
  document.getElementById('vue-playlist').style.display = vue === 'playlist' ? 'block' : 'none';
  document.getElementById('vue-historique').style.display = vue === 'historique' ? 'block' : 'none';

  if (vue === 'calendrier') afficherCalendrier();
  if (vue === 'playlist') afficherPlaylist();
  if (vue === 'historique') afficherHistorique();
}

// ===== CALENDRIER =====
function afficherCalendrier() {
  const calTitre = document.getElementById('cal-titre');
  const grid = document.getElementById('cal-grid');
  const year = calDate.getFullYear();
  const month = calDate.getMonth();

  calTitre.textContent = calDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;

  grid.innerHTML = '';
  for (let i = 0; i < startOffset; i += 1) {
    grid.innerHTML += '<div class="cal-cell cal-empty"></div>';
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const tasksDuJour = taches.filter(t => tachePourDate(t, date));
    const isToday = new Date().toDateString() === date.toDateString();

    grid.innerHTML += `
      <div class="cal-cell ${isToday ? 'cal-today' : ''}" onclick="afficherJourDetail(${day})">
        <span class="cal-day">${day}</span>
        ${tasksDuJour.length ? `<span class="cal-badge">${tasksDuJour.length} tâche${tasksDuJour.length > 1 ? 's' : ''}</span>` : ''}
      </div>
    `;
  }

  afficherJourDetail(new Date().getDate());
}

function afficherJourDetail(day) {
  const year = calDate.getFullYear();
  const month = calDate.getMonth();
  const date = new Date(year, month, day);
  const tasksDuJour = taches.filter(t => tachePourDate(t, date));
  const detail = document.getElementById('cal-detail');

  if (tasksDuJour.length === 0) {
    detail.innerHTML = `<p>Aucune tâche pour le ${date.toLocaleDateString('fr-FR')}</p>`;
    return;
  }

  detail.innerHTML = `
    <h3>Tâches du ${date.toLocaleDateString('fr-FR')}</h3>
    ${tasksDuJour.map(t => `
      <div class="cal-task-card ${t.done ? 'done' : ''}">
        <strong>${t.tache}</strong> — ${t.heure} • ${categorieLabels[t.categorie] || t.categorie}
        ${t.done ? ' terminé' : ''}
      </div>
    `).join('')}
  `;
}

function changerMois(direction) {
  calDate.setMonth(calDate.getMonth() + direction);
  afficherCalendrier();
}

function tachePourDate(t, date) {
  const taskDate = new Date(t.dateCreation);
  const dateString = date.toISOString().slice(0, 10);
  const taskDateString = taskDate.toISOString().slice(0, 10);
  const weekday = date.getDay();

  if (t.repetition === 'daily') return true;
  if (t.repetition === 'weekly') return weekday === taskDate.getDay();
  if (t.repetition === 'weekdays') return weekday >= 1 && weekday <= 5;
  if (t.repetition === 'weekend') return weekday === 0 || weekday === 6;
  return dateString === taskDateString;
}

// ===== PLAYLIST =====
function afficherPlaylist() {
  const content = document.getElementById('playlist-content');
  if (taches.length === 0) {
    content.innerHTML = '<p>Aucune tâche disponible pour le moment.</p>';
    return;
  }

  const categories = ['travail', 'sport', 'perso', 'sante', 'etudes'];
  content.innerHTML = categories.map(categorie => {
    const tasks = taches.filter(t => t.categorie === categorie);
    if (!tasks.length) return '';

    return `
      <div class="playlist-card">
        <h4>${categorieLabels[categorie] || categorie}</h4>
        ${tasks.map(t => `
          <div class="playlist-item">
            <span>${t.tache}</span>
            <small>${t.artiste} • ${t.heure}</small>
          </div>
        `).join('')}
      </div>
    `;
  }).join('') || '<p>Aucune tâche disponible pour le moment.</p>';
}

function afficherHistorique() {
  const historique = document.getElementById('historique-list');
  const sorted = [...taches].sort((a, b) => {
    const aDate = new Date(a.date || a.dateCreation).getTime();
    const bDate = new Date(b.date || b.dateCreation).getTime();
    return bDate - aDate;
  });

  if (sorted.length === 0) {
    historique.innerHTML = '<p>Aucune tâche enregistrée pour le moment.</p>';
    return;
  }

  historique.innerHTML = sorted.map(t => `
    <div class="history-task-card">
      <h4>${t.tache}</h4>
      <p>${formatDateDisplay(t.date || t.dateCreation.slice(0, 10))} • ${t.heure} • ${categorieLabels[t.categorie] || t.categorie}</p>
      <p>Status: ${t.done ? 'Terminée' : 'En cours'} - Artiste: ${t.artiste}</p>
    </div>
  `).join('');
}

// ===== IA =====
function traiterIA() {
  const prompt = document.getElementById('ia-input').value.trim();
  if (!prompt) {
    afficherToast('Écris une phrase pour l\'IA.', '#f59e0b');
    return;
  }

  const heureMatch = prompt.match(/(\d{1,2})(?:h|:)(\d{2})/);
  const artisteMatch = prompt.match(/ameka zrai|fally ipupa|himra|didi b|joachim migos|dopelym|jeune lion|tripa gninnin|tiakola|gazo|la mano|travis scott|wizkid|amapiano/i);
  const repetitionMatch = prompt.match(/tous les jours|chaque semaine|jours ouvrables|week-end|weekend|aucune/i);
  const categorieMatch = prompt.match(/travail|sport|personnel|perso|sant[eé]|études|etudes/i);
  const urgentMatch = prompt.match(/urgent|important|prioritaire/i);

  if (heureMatch) {
    const hours = heureMatch[1].padStart(2, '0');
    const minutes = heureMatch[2];
    document.getElementById('heure').value = `${hours}:${minutes}`;
  }
  if (artisteMatch) {
    document.getElementById('artiste').value = artisteMatch[0].toLowerCase();
  }
  if (categorieMatch) {
    const cat = categorieMatch[0].toLowerCase();
    if (cat.includes('travail')) document.getElementById('categorie').value = 'travail';
    else if (cat.includes('sport')) document.getElementById('categorie').value = 'sport';
    else if (cat.includes('perso') || cat.includes('personnel')) document.getElementById('categorie').value = 'perso';
    else if (cat.includes('sant')) document.getElementById('categorie').value = 'sante';
    else if (cat.includes('étud')) document.getElementById('categorie').value = 'etudes';
  }
  if (repetitionMatch) {
    const value = repetitionMatch[0].toLowerCase();
    if (value.includes('jours ouvrables')) document.getElementById('repetition').value = 'weekdays';
    else if (value.includes('week-end') || value.includes('weekend')) document.getElementById('repetition').value = 'weekend';
    else if (value.includes('chaque semaine')) document.getElementById('repetition').value = 'weekly';
    else if (value.includes('tous les jours')) document.getElementById('repetition').value = 'daily';
    else document.getElementById('repetition').value = 'none';
  }

  const priorite = urgentMatch ? 'urgent' : 'normal';
  const prioriteInput = document.querySelector(`input[name="priorite"][value="${priorite}"]`);
  if (prioriteInput) prioriteInput.checked = true;
  document.getElementById('tache').value = prompt;

  afficherToast('✨ Suggestion IA appliquée !', '#4ade80');
}

// ===== PARTAGE =====
function partagerPlanning() {
  const preview = document.getElementById('share-preview');
  const linkInput = document.getElementById('share-link');

  preview.textContent = genererTextePartage();
  linkInput.value = window.location.href;
  ouvrirModal('modal-partage');
}

function genererTextePartage() {
  if (taches.length === 0) {
    return 'Mon planning est vide pour l\'instant.';
  }

  return taches.map(t => `- ${t.tache} à ${t.heure} (${t.artiste})`).join('\n');
}

function copierLien() {
  const input = document.getElementById('share-link');
  input.select();
  input.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(input.value).then(() => {
    afficherToast('Lien copié !');
  }).catch(() => {
    afficherToast('Impossible de copier le lien.', '#ef4444');
  });
}

function partagerWhatsApp() {
  const text = encodeURIComponent(`${document.getElementById('share-preview').textContent}\n${window.location.href}`);
  window.open(`https://wa.me/?text=${text}`, '_blank');
  afficherToast('Partage WhatsApp ouvert !');
}

function partagerInstagram() {
  const text = document.getElementById('share-preview').textContent;
  const link = window.location.href;
  const message = encodeURIComponent(`${text}\n\nDécouvre ALBAN-LARM: ${link}`);
  // Instagram n'a pas d'API de partage direct, on copie et affiche un message
  navigator.clipboard.writeText(text).then(() => {
    afficherToast('Texte copié ! Ouvre Instagram et colle-le dans ta story.');
  }).catch(() => {
    afficherToast('Impossible de copier le texte.', '#ef4444');
  });
}

function partagerSnapchat() {
  const text = document.getElementById('share-preview').textContent;
  const link = window.location.href;
  navigator.clipboard.writeText(`${text}\n\nPlanning: ${link}`).then(() => {
    afficherToast('Texte copié ! Ouvre Snapchat pour partager.');
  }).catch(() => {
    afficherToast('Impossible de copier le texte.', '#ef4444');
  });
}

function partagerTikTok() {
  const text = document.getElementById('share-preview').textContent;
  const link = window.location.href;
  navigator.clipboard.writeText(`${text}\n${link}`).then(() => {
    afficherToast('Texte copié ! Ouvre TikTok et partage ton planning.');
  }).catch(() => {
    afficherToast('Impossible de copier le texte.', '#ef4444');
  });
}

// ===== LOCAL STORAGE =====
function sauvegarderLocalStorage() {
  localStorage.setItem('taches-planning', JSON.stringify(taches));
}

function chargerDepuisLocalStorage() {
  const data = localStorage.getItem('taches-planning');
  if (data) {
    taches = JSON.parse(data);
    afficherTaches();
    mettreAJourStats();
  }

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

  const theme = localStorage.getItem('theme');
  if (theme === 'light') {
    themeActuel = 'light';
    document.documentElement.setAttribute('data-theme', 'light');
    document.getElementById('btn-theme').textContent = 'Sombre';
  }
}
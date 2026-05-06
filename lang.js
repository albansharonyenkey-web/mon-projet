// ===== SYSTÈME MULTI-LANGUE =====

const LANGUES = {
  fr: {
    tasks: "Tâches", done: "Terminées", pending: "En attente", streak: "Jours consécutifs",
    progress: "Progression du jour", new_task: "Nouvelle tâche", task_name: "Tâche",
    task_placeholder: "Que dois-tu faire ?", time: "Heure", repeat: "Répétition",
    category: "Catégorie", priority: "Priorité", artist: "Artiste pour l'alarme",
    date: "Date", note: "Note (optionnel)", add_task: "Ajouter la tâche", share: "Partager mon planning",
    list_view: "Liste", cal_view: "Calendrier", playlist_view: "Playlist", history_view: "Historique",
    all: "Tous", ongoing: "En cours", completed: "Terminés",
    search_placeholder: "Rechercher une tâche...", no_task: "Aucune tâche pour l'instant",
    add_first: "Ajoute ta première tâche !", my_playlist: "Ma Playlist par Catégorie", history_title: "Historique des tâches",
    ia_placeholder: 'Ex: "Aller à la salle demain à 7h avec Fally Ipupa"',
    ia_btn: "Créer avec l'IA", app_title: "ALBAN-LARM"
  },
  en: {
    tasks: "Tasks", done: "Completed", pending: "Pending", streak: "Day streak",
    progress: "Today's progress", new_task: "New task", task_name: "Task",
    task_placeholder: "What do you need to do?", time: "Time", repeat: "Repeat",
    category: "Category", priority: "Priority", artist: "Artist for alarm",
    date: "Date", note: "Note (optional)", add_task: "Add task", share: "Share my planning",
    list_view: "List", cal_view: "Calendar", playlist_view: "Playlist", history_view: "History",
    all: "All", ongoing: "Ongoing", completed: "Completed",
    search_placeholder: "Search a task...", no_task: "No tasks yet",
    add_first: "Add your first task!", my_playlist: "My Playlist by Category", history_title: "Task history",
    ia_placeholder: 'Ex: "Go to the gym tomorrow at 7am with Drake"',
    ia_btn: "Create with AI", app_title: "My Musical Planner"
  },
  ln: {
    tasks: "Misala", done: "Esili", pending: "Ekosala", streak: "Mikolo",
    progress: "Progression ya lelo", new_task: "Mosala ya sika", task_name: "Mosala",
    task_placeholder: "Osengeli kosala nini?", time: "Ngonga", repeat: "Kosala lisusu",
    category: "Kategorie", priority: "Priority", artist: "Artiste ya alarme",
    date: "Ngonga", note: "Note (te obligatoire)", add_task: "Kozwa mosala", share: "Kokabola planning",
    list_view: "Liste", cal_view: "Kalenda", playlist_view: "Playlist", history_view: "Historique",
    all: "Nyonso", ongoing: "Ekosala", completed: "Esili",
    search_placeholder: "Koluka mosala...", no_task: "Mosala ezali te",
    add_first: "Yaka kosala mosala ya liboso!", my_playlist: "Playlist na ngai", history_title: "Historique ya misala",
    ia_placeholder: 'Ex: "Kokende salle lobi 7h na Fally Ipupa"',
    ia_btn: "Sáza na IA", app_title: "Planning ya Miziki"
  },
  es: {
    tasks: "Tareas", done: "Completadas", pending: "Pendientes", streak: "Días seguidos",
    progress: "Progreso del día", new_task: "Nueva tarea", task_name: "Tarea",
    task_placeholder: "¿Qué necesitas hacer?", time: "Hora", repeat: "Repetición",
    category: "Categoría", priority: "Prioridad", artist: "Artista para la alarma",
    date: "Fecha", note: "Nota (opcional)", add_task: "Agregar tarea", share: "Compartir mi planning",
    list_view: "Lista", cal_view: "Calendario", playlist_view: "Playlist", history_view: "Historial",
    all: "Todos", ongoing: "En progreso", completed: "Completados",
    search_placeholder: "Buscar tarea...", no_task: "Sin tareas por ahora",
    add_first: "Agrega tu primera tarea!", my_playlist: "Mi Playlist por Categoría", history_title: "Historial de tareas",
    ia_placeholder: 'Ej: "Ir al gimnasio mañana a las 7h con Drake"',
    ia_btn: "Crear con IA", app_title: "Mi Planning Musical"
  },
  ee: {
    tasks: "Aɖaŋu", done: "Dzɔ", pending: "Azɔ kpɔ", streak: "Eŋu",
    progress: "Egɔme ɖe yoo", new_task: "Aɖaŋu yeye", task_name: "Aɖaŋu",
    task_placeholder: "Nu ka ŋu wɔ?", time: "Gaƒo", repeat: "Kplɔ",
    category: "Nutome", priority: "Ahewu", artist: "Asitsofo na haɖi",
    date: "Gaƒo", note: "Mɔ (neti ba)", add_task: "Da aɖaŋu", share: "Kpɔ wɔwɔ",
    list_view: "Atsienu", cal_view: "Kalenda", playlist_view: "Sɔŋ-kplɔ", history_view: "Nnyɔnu",
    all: "Nyuwu", ongoing: "Abi", completed: "Dzɔ",
    search_placeholder: "Di aɖaŋu...", no_task: "Aɖaŋu mele o",
    add_first: "Na aɖaŋu gɔ̃ hã!", my_playlist: "Asɔŋ-kplɔ", history_title: "Nnyɔnu dzi na aɖaŋu",
    ia_placeholder: 'Aʋa: "Yi ƒoƒo me etsɔ 7 gaƒo kple Drake"',
    ia_btn: "Tu kple AI", app_title: "Wɔwɔ Sɔŋ"
  }
};

let langueActuelle = localStorage.getItem('langue') || 'fr';

function appliquerLangue(code) {
  langueActuelle = code;
  localStorage.setItem('langue', code);
  const t = LANGUES[code] || LANGUES['fr'];

  // Textes simples
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.placeholder = t[key];
  });

  // Titre app
  if (t.app_title) {
    const titleEl = document.getElementById('app-title');
    if (titleEl) titleEl.textContent = t.app_title;
  }
}

function changerLangue(code) {
  appliquerLangue(code);
  fermerModal('modal-langues');
  afficherToast('Langue changée !');
}

function ouvrirLangues() {
  ouvrirModal('modal-langues');
}

// Applique la langue au chargement
window.addEventListener('DOMContentLoaded', () => {
  appliquerLangue(langueActuelle);
});
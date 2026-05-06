# CONFIGURATION BASE DE DONNÉES MySQL - ALBAN-LARM

## 📋 Prérequis

- MySQL 5.7+ ou MariaDB
- PHP 7.2+
- Serveur web (Apache, Nginx, etc.)

## 🚀 Installation

### 1. Créer la base de données

Ouvrez `phpmyadmin` ou utilisez la ligne de commande MySQL :

```bash
mysql -u root -p < database.sql
```

Ou dans phpmyadmin :
- Allez dans l'onglet "Importer"
- Sélectionnez le fichier `database.sql`
- Cliquez sur "Exécuter"

### 2. Configurer la connexion (config.php)

Modifiez les paramètres dans `config.php` :

```php
define('DB_HOST', 'localhost');      // Serveur MySQL
define('DB_USER', 'root');           // Utilisateur MySQL
define('DB_PASS', 'votre_mdp');      // Mot de passe MySQL
define('DB_NAME', 'alban_larm');    // Nom de la base de données
```

### 3. Mettre le serveur web

Placez tous les fichiers dans le dossier `www` ou équivalent de votre serveur web.

Par exemple :
- **XAMPP** : `C:\xampp\htdocs\mon-planning\`
- **WAMP** : `C:\wamp\www\mon-planning\`

## 📡 API Endpoints

### Tâches

#### Récupérer toutes les tâches
```
GET api.php?action=getTaches
Response: { status: "success", data: [...] }
```

#### Ajouter une tâche
```
POST api.php?action=ajouterTache
Body: {
  "tache": "Faire du sport",
  "heure": "14:30",
  "date": "2026-04-30",
  "categorie": "sport",
  "artiste": "fally ipupa",
  "note": "À la salle",
  "priorite": "normal",
  "repetition": "daily"
}
```

#### Modifier une tâche
```
PUT api.php?action=modifierTache
Body: {
  "id": 1,
  "tache": "Faire du sport",
  ...
}
```

#### Supprimer une tâche
```
DELETE api.php?action=supprimerTache
Body: { "id": 1 }
```

#### Marquer une tâche comme terminée
```
PUT api.php?action=marquerTerminee
Body: { "id": 1, "done": 1 }
```

### Profil

#### Récupérer le profil
```
GET api.php?action=getProfil
```

#### Sauvegarder le profil
```
POST api.php?action=sauvegarderProfil
Body: {
  "avatar": "default",
  "nom": "Alban",
  "objectif": "Organiser mon temps",
  "ville": "Paris"
}
```

### Paramètres

#### Récupérer les paramètres
```
GET api.php?action=getParametres
```

#### Sauvegarder les paramètres
```
POST api.php?action=sauvegarderParametres
Body: {
  "theme": "dark",
  "langue": "fr",
  "notifications_activees": true
}
```

## 🗄️ Structure de la base de données

### Table `utilisateurs`
- `id` : ID unique
- `email` : Email unique
- `password_hash` : Mot de passe hashé
- `created_at` : Date de création
- `updated_at` : Date de mise à jour

### Table `taches`
- `id` : ID unique
- `user_id` : Lien vers utilisateur
- `tache` : Description de la tâche
- `heure` : Heure (HH:MM)
- `date` : Date (YYYY-MM-DD)
- `categorie` : travail, sport, perso, sante, etudes
- `artiste` : Artiste associé
- `note` : Notes additionnelles
- `priorite` : urgent, normal, faible
- `repetition` : none, daily, weekly, weekdays, weekend
- `done` : Tâche terminée (0/1)
- `alerte_envoyee_a` : Timestamp de l'alerte
- `date_creation` : Date de création
- `updated_at` : Date de mise à jour

### Table `profil`
- `id` : ID unique
- `user_id` : Lien vers utilisateur
- `avatar` : Style d'avatar
- `photo` : Photo de profil (BLOB)
- `nom` : Nom de l'utilisateur
- `objectif` : Objectif personnel
- `ville` : Ville

### Table `parametres`
- `id` : ID unique
- `user_id` : Lien vers utilisateur
- `theme` : dark/light
- `langue` : fr/en
- `notifications_activees` : 0/1

## 🔒 Sécurité

⚠️ **Important** : Les fichiers fournis sont à titre de démonstration. Pour la production :

1. **Authentification** : Implémentez un système d'authentification réel
2. **Prepared Statements** : Déjà utilisés pour prévenir l'injection SQL
3. **HTTPS** : Utilisez toujours HTTPS
4. **Validation** : Validez et nettoyez les données côté serveur
5. **Mot de passe** : Utilisez bcrypt pour hasher les mots de passe

Exemple avec bcrypt :
```php
$hashed = password_hash($password, PASSWORD_BCRYPT);
```

## 🧪 Test

Ouvrez votre navigateur et testez :
```
http://localhost/mon-planning/api.php?action=getTaches
```

Vous devriez voir la réponse JSON.

## 📝 Notes

- L'application peut toujours fonctionner avec LocalStorage en mode hors ligne
- Les données MySQL synchronisent automatiquement avec LocalStorage
- Chaque utilisateur a ses propres données isolées

## ❓ Troubleshooting

**Erreur de connexion** :
- Vérifiez que MySQL est en cours d'exécution
- Vérifiez les identifiants dans `config.php`

**Tables non créées** :
- Assurez-vous que `database.sql` a été importé correctement
- Vérifiez les permissions de l'utilisateur MySQL

**Erreur CORS** :
- Les headers CORS sont déjà configurés dans `api.php`
- Assurez-vous que votre domaine est autorisé

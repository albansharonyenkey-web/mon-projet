# 🎵 ALBAN-LARM - Configuration MySQL

Bienvenue ! Ce guide vous aidera à configurer la base de données MySQL pour votre application ALBAN-LARM.

## 📦 Fichiers fournis

- **database.sql** : Schéma de la base de données
- **config.php** : Configuration de la connexion MySQL
- **api.php** : API REST pour l'application
- **api-client.js** : Client JavaScript pour l'API
- **DATABASE_SETUP.md** : Documentation détaillée

## ⚡ Installation rapide (5 minutes)

### Étape 1 : Importer la base de données

#### Option A : Avec phpmyadmin
1. Ouvrez `http://localhost/phpmyadmin`
2. Allez dans **Importer**
3. Sélectionnez `database.sql`
4. Cliquez sur **Exécuter**

#### Option B : Ligne de commande
```bash
mysql -u root -p < database.sql
```

#### Option C : Directement dans MySQL
```bash
mysql -u root -p
mysql> source database.sql;
```

### Étape 2 : Configurer config.php

Ouvrez `config.php` et modifiez :
```php
define('DB_HOST', 'localhost');   // Votre serveur
define('DB_USER', 'root');        // Votre utilisateur MySQL
define('DB_PASS', '');            // Votre mot de passe
define('DB_NAME', 'alban_larm');  // Le nom de la BD
```

### Étape 3 : Activer dans api-client.js

Ouvrez `api-client.js` et vérifiez :
```javascript
const USE_DATABASE = true;  // Activé par défaut
```

### Étape 4 : Tester

Ouvrez votre navigateur :
```
http://localhost/mon-planning/api.php?action=getTaches
```

Vous devriez voir :
```json
{"status":"success","data":[]}
```

## 🗄️ Structure de la base de données

### Utilisateurs
```sql
id                -- Clé primaire
email             -- Email unique
password_hash     -- Mot de passe hashé
created_at        -- Date de création
updated_at        -- Date de modification
```

### Tâches
```sql
id                -- Clé primaire
user_id           -- Lien vers utilisateur
tache             -- Description
heure             -- HH:MM
date              -- YYYY-MM-DD
categorie         -- travail, sport, perso, sante, etudes
artiste           -- Nom de l'artiste
note              -- Notes additionnelles
priorite          -- urgent, normal, faible
repetition        -- none, daily, weekly, weekdays, weekend
done              -- 0/1
alerte_envoyee_a  -- Timestamp
date_creation     -- Date de création
updated_at        -- Date de modification
```

### Profil
```sql
id                -- Clé primaire
user_id           -- Lien vers utilisateur
avatar            -- Style d'avatar
photo             -- Photo (BLOB)
nom               -- Nom complet
objectif          -- Objectif personnel
ville             -- Ville
```

### Paramètres
```sql
id                -- Clé primaire
user_id           -- Lien vers utilisateur
theme             -- dark/light
langue            -- fr/en
notifications_activees -- 0/1
```

## 🔌 Utilisation de l'API

### Récupérer les tâches
```javascript
const result = await PlanningAPI.getTaches();
```

### Ajouter une tâche
```javascript
const result = await PlanningAPI.ajouterTache({
  tache: 'Ma tâche',
  heure: '14:30',
  date: '2026-04-30',
  categorie: 'sport',
  artiste: 'fally ipupa',
  note: 'Notes',
  priorite: 'normal',
  repetition: 'daily'
});
```

### Modifier une tâche
```javascript
const result = await PlanningAPI.modifierTache(1, {
  tache: 'Tâche modifiée',
  ...
});
```

### Supprimer une tâche
```javascript
const result = await PlanningAPI.supprimerTache(1);
```

### Marquer comme terminée
```javascript
const result = await PlanningAPI.marquerTerminee(1, true);
```

## 🔐 Mode hybride

L'application fonctionne en **mode hybride** :
- Les données sont sauvegardées dans MySQL
- Les données sont synchronisées avec LocalStorage
- L'app fonctionne hors ligne avec LocalStorage
- Les changements se synchronisent quand MySQL est accessible

### Activer/Désactiver MySQL
Dans `api-client.js` :
```javascript
const USE_DATABASE = true;   // Activer MySQL
const USE_DATABASE = false;  // Désactiver MySQL (LocalStorage uniquement)
```

## ⚙️ Configuration avancée

### Changer l'ID utilisateur
Dans `api.php` (ligne 20) :
```php
$user_id = 1;  // Changez ce numéro
```

### Implémenter l'authentification

Créez un fichier `auth.php` :
```php
<?php
session_start();

// Vérifier si l'utilisateur est connecté
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    die(json_encode(['error' => 'Non autorisé']));
}

$user_id = $_SESSION['user_id'];
?>
```

Incluez-le dans `api.php` :
```php
require_once 'auth.php';
```

## 🐛 Troubleshooting

### Erreur : "Impossible de se connecter"
- Vérifiez que MySQL est en cours d'exécution
- Vérifiez les identifiants dans `config.php`
- Vérifiez les permissions de l'utilisateur MySQL

### Erreur : "Tableau non trouvé"
- Importez `database.sql` à nouveau
- Vérifiez que vous utilisez la bonne base de données

### CORS Error
- Les headers CORS sont déjà configurés dans `api.php`
- Assurez-vous que le domaine est autorisé

### Pas de données affichées
- Vérifiez que `USE_DATABASE = true` dans `api-client.js`
- Vérifiez la console du navigateur pour les erreurs
- Testez directement : `http://localhost/mon-planning/api.php?action=getTaches`

## 📊 Exemple de requêtes SQL

### Voir toutes les tâches d'un utilisateur
```sql
SELECT * FROM taches WHERE user_id = 1 ORDER BY date DESC;
```

### Voir les tâches terminées aujourd'hui
```sql
SELECT * FROM taches 
WHERE user_id = 1 AND done = 1 AND date = CURDATE();
```

### Voir les tâches urgentes
```sql
SELECT * FROM taches 
WHERE user_id = 1 AND priorite = 'urgent' AND done = 0;
```

### Voir les statistiques
```sql
SELECT 
  COUNT(*) as total,
  SUM(done) as terminees,
  COUNT(*) - SUM(done) as en_attente
FROM taches WHERE user_id = 1;
```

## 🚀 Déploiement en production

### Avant de passer en production

1. **Sécurité**
   - ✅ Hashez les mots de passe avec bcrypt
   - ✅ Utilisez HTTPS
   - ✅ Validez les entrées serveur
   - ✅ Utilisez des prepared statements (déjà fait)

2. **Performances**
   - ✅ Ajoutez des indexes (déjà fait)
   - ✅ Limitez les résultats avec LIMIT
   - ✅ Utilisez un cache Redis

3. **Sauvegarde**
   - ✅ Sauvegardez régulièrement la BD
   - ✅ Testez la restauration

### Sauvegarder la base de données
```bash
mysqldump -u root -p alban_larm > backup.sql
```

### Restaurer la base de données
```bash
mysql -u root -p alban_larm < backup.sql
```

## 📞 Support

- Consultez `DATABASE_SETUP.md` pour plus de détails
- Vérifiez les logs PHP : `/var/log/php.log`
- Vérifiez les logs MySQL : `/var/log/mysql.log`

## 📝 Notes importantes

- **Utilisateur démo** : email `demo@alban-larm.com`
- **Mode hybride** : L'app synchronise MySQL + LocalStorage
- **Pas d'authentification** : À implémenter pour la production
- **Photos** : Stockées dans MySQL en BLOB (performance faible pour 1000+)

---

Bon développement ! 🎉

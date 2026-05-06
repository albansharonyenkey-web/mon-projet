<?php
// ===== CONFIGURATION BASE DE DONNÉES =====
// Informations de connexion MySQL
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', ''); // À remplacer par votre mot de passe MySQL
define('DB_NAME', 'alban_larm');

// Créer la connexion
$connection = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

// Vérifier la connexion
if ($connection->connect_error) {
    die(json_encode(['error' => 'Erreur de connexion: ' . $connection->connect_error]));
}

// Définir le charset
$connection->set_charset('utf8mb4');

// Activer le rapport d'erreurs
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

// Constantes
define('SUCCESS_RESPONSE', ['status' => 'success']);
define('ERROR_RESPONSE', ['status' => 'error']);
?>

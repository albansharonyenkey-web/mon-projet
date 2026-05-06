<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

// ID utilisateur pour le démo (à remplacer par un système d'authentification réel)
$user_id = 1;

// Traiter les OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];
$request = isset($_GET['action']) ? $_GET['action'] : '';

try {
    switch ($request) {
        // ===== TÂCHES =====
        case 'getTaches':
            getTaches($connection, $user_id);
            break;
        case 'ajouterTache':
            ajouterTache($connection, $user_id);
            break;
        case 'modifierTache':
            modifierTache($connection, $user_id);
            break;
        case 'supprimerTache':
            supprimerTache($connection, $user_id);
            break;
        case 'marquerTerminee':
            marquerTerminee($connection, $user_id);
            break;

        // ===== PROFIL =====
        case 'getProfil':
            getProfil($connection, $user_id);
            break;
        case 'sauvegarderProfil':
            sauvegarderProfil($connection, $user_id);
            break;

        // ===== PARAMÈTRES =====
        case 'getParametres':
            getParametres($connection, $user_id);
            break;
        case 'sauvegarderParametres':
            sauvegarderParametres($connection, $user_id);
            break;

        default:
            http_response_code(404);
            echo json_encode(['error' => 'Action non trouvée']);
            break;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

// ===== FONCTIONS TÂCHES =====
function getTaches($conn, $user_id) {
    $query = "SELECT id, tache, heure, date, categorie, artiste, note, priorite, repetition, done, alerte_envoyee_a, date_creation 
              FROM taches 
              WHERE user_id = ? 
              ORDER BY date DESC, heure DESC";
    
    $stmt = $conn->prepare($query);
    $stmt->bind_param('i', $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $taches = [];
    while ($row = $result->fetch_assoc()) {
        $row['id'] = intval($row['id']);
        $row['done'] = (bool)$row['done'];
        $taches[] = $row;
    }
    
    echo json_encode(['status' => 'success', 'data' => $taches]);
}

function ajouterTache($conn, $user_id) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $query = "INSERT INTO taches (user_id, tache, heure, date, categorie, artiste, note, priorite, repetition, done) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $conn->prepare($query);
    $done = isset($data['done']) ? (int)$data['done'] : 0;
    
    $stmt->bind_param(
        'issssssssi',
        $user_id,
        $data['tache'],
        $data['heure'],
        $data['date'],
        $data['categorie'],
        $data['artiste'],
        $data['note'],
        $data['priorite'],
        $data['repetition'],
        $done
    );
    
    if ($stmt->execute()) {
        $id = $conn->insert_id;
        echo json_encode(['status' => 'success', 'id' => $id]);
    } else {
        http_response_code(400);
        echo json_encode(['error' => $stmt->error]);
    }
}

function modifierTache($conn, $user_id) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $query = "UPDATE taches 
              SET tache = ?, heure = ?, date = ?, categorie = ?, artiste = ?, note = ?, priorite = ?, repetition = ? 
              WHERE id = ? AND user_id = ?";
    
    $stmt = $conn->prepare($query);
    $stmt->bind_param(
        'sssssssii',
        $data['tache'],
        $data['heure'],
        $data['date'],
        $data['categorie'],
        $data['artiste'],
        $data['note'],
        $data['priorite'],
        $data['repetition'],
        $data['id'],
        $user_id
    );
    
    if ($stmt->execute()) {
        echo json_encode(['status' => 'success']);
    } else {
        http_response_code(400);
        echo json_encode(['error' => $stmt->error]);
    }
}

function supprimerTache($conn, $user_id) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $query = "DELETE FROM taches WHERE id = ? AND user_id = ?";
    $stmt = $conn->prepare($query);
    $stmt->bind_param('ii', $data['id'], $user_id);
    
    if ($stmt->execute()) {
        echo json_encode(['status' => 'success']);
    } else {
        http_response_code(400);
        echo json_encode(['error' => $stmt->error]);
    }
}

function marquerTerminee($conn, $user_id) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $query = "UPDATE taches SET done = ?, alerte_envoyee_a = NOW() WHERE id = ? AND user_id = ?";
    $stmt = $conn->prepare($query);
    $done = isset($data['done']) ? (int)$data['done'] : 0;
    
    $stmt->bind_param('iii', $done, $data['id'], $user_id);
    
    if ($stmt->execute()) {
        echo json_encode(['status' => 'success']);
    } else {
        http_response_code(400);
        echo json_encode(['error' => $stmt->error]);
    }
}

// ===== FONCTIONS PROFIL =====
function getProfil($conn, $user_id) {
    $query = "SELECT avatar, nom, objectif, ville FROM profil WHERE user_id = ?";
    $stmt = $conn->prepare($query);
    $stmt->bind_param('i', $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($row = $result->fetch_assoc()) {
        echo json_encode(['status' => 'success', 'data' => $row]);
    } else {
        echo json_encode(['status' => 'success', 'data' => ['avatar' => 'default', 'nom' => '', 'objectif' => '', 'ville' => '']]);
    }
}

function sauvegarderProfil($conn, $user_id) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $query = "UPDATE profil SET avatar = ?, nom = ?, objectif = ?, ville = ? WHERE user_id = ?";
    $stmt = $conn->prepare($query);
    $stmt->bind_param('ssssi', $data['avatar'], $data['nom'], $data['objectif'], $data['ville'], $user_id);
    
    if ($stmt->execute()) {
        echo json_encode(['status' => 'success']);
    } else {
        http_response_code(400);
        echo json_encode(['error' => $stmt->error]);
    }
}

// ===== FONCTIONS PARAMÈTRES =====
function getParametres($conn, $user_id) {
    $query = "SELECT theme, langue, notifications_activees FROM parametres WHERE user_id = ?";
    $stmt = $conn->prepare($query);
    $stmt->bind_param('i', $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($row = $result->fetch_assoc()) {
        $row['notifications_activees'] = (bool)$row['notifications_activees'];
        echo json_encode(['status' => 'success', 'data' => $row]);
    } else {
        echo json_encode(['status' => 'success', 'data' => ['theme' => 'dark', 'langue' => 'fr', 'notifications_activees' => true]]);
    }
}

function sauvegarderParametres($conn, $user_id) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $query = "UPDATE parametres SET theme = ?, langue = ?, notifications_activees = ? WHERE user_id = ?";
    $stmt = $conn->prepare($query);
    $notifications = isset($data['notifications_activees']) ? (int)$data['notifications_activees'] : 1;
    
    $stmt->bind_param('ssii', $data['theme'], $data['langue'], $notifications, $user_id);
    
    if ($stmt->execute()) {
        echo json_encode(['status' => 'success']);
    } else {
        http_response_code(400);
        echo json_encode(['error' => $stmt->error]);
    }
}
?>

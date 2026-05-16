<?php
include '../conexion.php'; 

// Recibimos el ID de la mascota desde la URL
$id_mascota = isset($_GET['id']) ? $_GET['id'] : null;

if ($id_mascota) {
    // Consulta filtrada por mascota específica
    $query = "SELECT h.fecha, h.diagnostico, h.tratamiento, h.observaciones 
              FROM historial_medico h
              WHERE h.id_mascota = $id_mascota
              ORDER BY h.fecha DESC";
} else {
    // Si no hay ID, podemos devolver un error o una lista vacía
    echo json_encode([]);
    exit;
}

$resultado = mysqli_query($conexion, $query);
$historial = [];

while($row = mysqli_fetch_assoc($resultado)) {
    $historial[] = $row;
}

header('Content-Type: application/json');
echo json_encode($historial);
?>
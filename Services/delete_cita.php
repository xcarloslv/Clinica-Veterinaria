<?php
// Services/delete_cita.php
include '../conexion.php';

$id = isset($_POST['id_cita']) ? (int)$_POST['id_cita'] : 0;

if ($id > 0) {
    $query = "DELETE FROM citas WHERE id_cita = $id";
    
    if (mysqli_query($conexion, $query)) {
        echo json_encode(['status' => 'success', 'message' => 'Cita eliminada de la agenda.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Error al eliminar: ' . mysqli_error($conexion)]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'ID de cita no válido.']);
}
?>
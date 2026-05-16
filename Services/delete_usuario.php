<?php
// Services/delete_usuario.php
include '../conexion.php';

$id = isset($_POST['id_usuario']) ? (int)$_POST['id_usuario'] : 0;

if ($id > 0) {
    $query = "DELETE FROM usuarios WHERE id_usuario = $id";
    if (mysqli_query($conexion, $query)) {
        echo json_encode(['status' => 'success', 'message' => 'Acceso revocado. Usuario eliminado del sistema.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Error al eliminar: ' . mysqli_error($conexion)]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'ID inválido.']);
}
?>
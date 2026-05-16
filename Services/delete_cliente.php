<?php
include '../conexion.php';
$id = $_POST['id_cliente'];
$query = "DELETE FROM clientes WHERE id_cliente = $id";
if(mysqli_query($conexion, $query)) {
    echo json_encode(['message' => 'Cliente eliminado']);
} else {
    echo json_encode(['message' => 'Error al eliminar: ' . mysqli_error($conexion)]);
}
?>
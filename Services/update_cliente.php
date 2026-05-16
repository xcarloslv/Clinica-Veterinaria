<?php
include '../conexion.php';
$id = $_POST['id_cliente'];
$nom = mysqli_real_escape_string($conexion, $_POST['nombre']);
$tel = $_POST['telefono'];
$ema = $_POST['email'];
$dir = $_POST['direccion'];

$query = "UPDATE clientes SET nombre='$nom', telefono='$tel', email='$ema', direccion='$dir' WHERE id_cliente = $id";
if(mysqli_query($conexion, $query)) {
    echo json_encode(['message' => 'Cliente actualizado correctamente']);
} else {
    echo json_encode(['message' => 'Error al actualizar']);
}
?>
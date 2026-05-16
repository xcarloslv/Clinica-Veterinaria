<?php
include '../conexion.php';
$id = (int)$_POST['id_mascota'];
$idc = (int)$_POST['id_cliente'];
$nom = mysqli_real_escape_string($conexion, $_POST['nombre']);
$esp = mysqli_real_escape_string($conexion, $_POST['especie']);
$raz = mysqli_real_escape_string($conexion, $_POST['raza']);
$eda = filter_var($_POST['edad'], FILTER_SANITIZE_NUMBER_INT) . " años";
$pes = filter_var($_POST['peso'], FILTER_SANITIZE_NUMBER_FLOAT, FILTER_FLAG_ALLOW_FRACTION) . " kg";

$query = "UPDATE mascotas SET id_cliente=$idc, nombre='$nom', especie='$esp', raza='$raz', edad='$eda', peso='$pes' WHERE id_mascota=$id";

if(mysqli_query($conexion, $query)) {
    echo json_encode(['message' => 'Datos del paciente actualizados']);
} else {
    echo json_encode(['message' => 'Error al actualizar']);
}
?>
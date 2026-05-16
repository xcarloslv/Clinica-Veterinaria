<?php
// Services/insert_cliente.php
include '../conexion.php'; 

// Capturamos los datos del FormData
$nombre    = isset($_POST['nombre']) ? $_POST['nombre'] : '';
$telefono  = isset($_POST['telefono']) ? $_POST['telefono'] : '';
$email     = isset($_POST['email']) ? $_POST['email'] : '';
$direccion = isset($_POST['direccion']) ? $_POST['direccion'] : '';

$res = [];

if (!empty($nombre)) {
    // Escapamos los datos para evitar errores con comillas (ej. Juan L'Opez)
    $n = mysqli_real_escape_string($conexion, $nombre);
    $t = mysqli_real_escape_string($conexion, $telefono);
    $e = mysqli_real_escape_string($conexion, $email);
    $d = mysqli_real_escape_string($conexion, $direccion);

    $sql = "INSERT INTO clientes (nombre, telefono, email, direccion) VALUES ('$n', '$t', '$e', '$d')";

    if (mysqli_query($conexion, $sql)) {
        $res = ['status' => 'success', 'message' => '¡Cliente guardado con éxito!'];
    } else {
        $res = ['status' => 'error', 'message' => 'Error en BD: ' . mysqli_error($conexion)];
    }
} else {
    $res = ['status' => 'error', 'message' => 'El nombre es obligatorio'];
}

header('Content-Type: application/json');
echo json_encode($res);
?>
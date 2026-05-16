<?php
// Services/insert_mascota.php
include '../conexion.php';

$nombre = isset($_POST['nombre']) ? $_POST['nombre'] : '';
$especie = isset($_POST['especie']) ? $_POST['especie'] : '';
$raza = isset($_POST['raza']) ? $_POST['raza'] : '';
$id_cliente = isset($_POST['id_cliente']) ? $_POST['id_cliente'] : '';

// Limpiamos los valores para que sean solo números antes de concatenar
$edad_num = filter_var($_POST['edad'], FILTER_SANITIZE_NUMBER_INT);
$peso_num = filter_var($_POST['peso'], FILTER_SANITIZE_NUMBER_FLOAT, FILTER_FLAG_ALLOW_FRACTION);

$edad = !empty($edad_num) ? $edad_num . " años" : '';
$peso = !empty($peso_num) ? $peso_num . " kg" : '';

$response = [];

if (!empty($nombre) && !empty($id_cliente)) {
    $nombre = mysqli_real_escape_string($conexion, $nombre);
    $especie = mysqli_real_escape_string($conexion, $especie);
    $raza = mysqli_real_escape_string($conexion, $raza);
    $id_cliente = (int)$id_cliente;

    $query = "INSERT INTO mascotas (nombre, especie, raza, edad, peso, id_cliente) 
              VALUES ('$nombre', '$especie', '$raza', '$edad', '$peso', $id_cliente)";

    if (mysqli_query($conexion, $query)) {
        $response = ['status' => 'success', 'message' => '¡Mascota registrada con éxito!'];
    } else {
        $response = ['status' => 'error', 'message' => mysqli_error($conexion)];
    }
} else {
    $response = ['status' => 'error', 'message' => 'Faltan datos obligatorios'];
}

header('Content-Type: application/json');
echo json_encode($response);
?>
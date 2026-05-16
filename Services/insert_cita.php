<?php
// Services/insert_cita.php
include '../conexion.php';

// Capturamos los parámetros enviados por el FormData
$id_mascota = isset($_POST['id_mascota']) ? (int)$_POST['id_mascota'] : 0;
$id_cliente = isset($_POST['id_cliente']) ? (int)$_POST['id_cliente'] : 0; // NUEVO: Capturamos el ID del dueño
$fecha      = isset($_POST['fecha']) ? $_POST['fecha'] : '';
$hora       = isset($_POST['hora']) ? $_POST['hora'] : '';
$estado     = isset($_POST['estado']) ? $_POST['estado'] : 'Pendiente';

$response = [];

// Validamos que ambos identificadores de la base de datos sean correctos
if ($id_mascota > 0 && $id_cliente > 0 && !empty($fecha) && !empty($hora)) {
    
    $fecha_clean  = mysqli_real_escape_string($conexion, $fecha);
    $hora_clean   = mysqli_real_escape_string($conexion, $hora);
    $estado_clean = mysqli_real_escape_string($conexion, $estado);

    // NUEVO: Insertamos tanto id_mascota como id_cliente para cumplir las restricciones de MySQL
    $query = "INSERT INTO citas (id_mascota, id_cliente, fecha, hora, estado) 
              VALUES ($id_mascota, $id_cliente, '$fecha_clean', '$hora_clean', '$estado_clean')";

    if (mysqli_query($conexion, $query)) {
        $response = ['status' => 'success', 'message' => '¡Cita agendada correctamente!'];
    } else {
        $response = ['status' => 'error', 'message' => 'Error en la consulta SQL: ' . mysqli_error($conexion)];
    }
} else {
    $response = ['status' => 'error', 'message' => 'Todos los campos (Mascota, Dueño, Fecha y Hora) son obligatorios.'];
}

header('Content-Type: application/json');
echo json_encode($response);
?>
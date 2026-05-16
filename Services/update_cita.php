<?php
// Services/update_cita.php
include '../conexion.php';

$id     = isset($_POST['id_cita']) ? (int)$_POST['id_cita'] : 0;
$fecha  = isset($_POST['fecha']) ? $_POST['fecha'] : '';
$hora   = isset($_POST['hora']) ? $_POST['hora'] : '';
$estado = isset($_POST['estado']) ? $_POST['estado'] : 'Pendiente';

if ($id > 0 && !empty($fecha) && !empty($hora)) {
    $fecha_clean  = mysqli_real_escape_string($conexion, $fecha);
    $hora_clean   = mysqli_real_escape_string($conexion, $hora);
    $estado_clean = mysqli_real_escape_string($conexion, $estado);

    $query = "UPDATE citas 
              SET fecha = '$fecha_clean', hora = '$hora_clean', estado = '$estado_clean' 
              WHERE id_cita = $id";

    if (mysqli_query($conexion, $query)) {
        echo json_encode(['status' => 'success', 'message' => 'Cita actualizada con éxito.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Error al actualizar: ' . mysqli_error($conexion)]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Datos faltantes o inválidos.']);
}
?>
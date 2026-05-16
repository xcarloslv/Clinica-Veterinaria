<?php
// Services/insert_factura.php
include '../conexion.php';

date_default_timezone_set('America/Monterrey');

$id_cliente        = isset($_POST['id_cliente']) ? (int)$_POST['id_cliente'] : 0;
$id_mascota        = isset($_POST['id_mascota']) ? (int)$_POST['id_mascota'] : 0; // NUEVO: Captura el ID del paciente
$servicio_concepto = isset($_POST['servicio_concepto']) ? $_POST['servicio_concepto'] : '';
$monto_total       = isset($_POST['monto_total']) ? (float)$_POST['monto_total'] : 0.0;
$fecha_pago        = date('Y-m-d H:i:s'); 

$response = [];

if ($id_cliente > 0 && $id_mascota > 0 && !empty($servicio_concepto) && $monto_total >= 0) {
    $concepto_clean = mysqli_real_escape_string($conexion, $servicio_concepto);

    // NUEVO: Modificamos el INSERT para incluir la columna id_mascota
    $query = "INSERT INTO facturas (id_cliente, id_mascota, servicio_concepto, monto_total, fecha_pago) 
              VALUES ($id_cliente, $id_mascota, '$concepto_clean', $monto_total, '$fecha_pago')";

    if (mysqli_query($conexion, $query)) {
        $response = ['status' => 'success', 'message' => '¡Factura registrada con éxito!'];
    } else {
        $response = ['status' => 'error', 'message' => 'Error SQL: ' . mysqli_error($conexion)];
    }
} else {
    $response = ['status' => 'error', 'message' => 'Por favor, selecciona Cliente, Mascota, llene el concepto y monto.'];
}

header('Content-Type: application/json');
echo json_encode($response);
?>
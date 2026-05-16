<?php
// Services/delete_factura.php
include '../conexion.php';

$id = isset($_POST['id_factura']) ? (int)$_POST['id_factura'] : 0;

if ($id > 0) {
    $query = "DELETE FROM facturas WHERE id_factura = $id";
    
    if (mysqli_query($conexion, $query)) {
        echo json_encode(['status' => 'success', 'message' => 'Registro de facturación eliminado con éxito.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Error al eliminar de la BD: ' . mysqli_error($conexion)]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'ID de factura no válido.']);
}
?>
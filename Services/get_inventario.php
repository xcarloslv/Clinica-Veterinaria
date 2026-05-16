<?php
include '../conexion.php'; 

$query = "SELECT id_producto, nombre_producto, cantidad, precio AS precio_venta, alerta_stock FROM inventario ORDER BY nombre_producto ASC";
// Nota: Si no tienes las columnas 'categoria' o 'unidad_medida', el JS pondrá valores por defecto.

$resultado = mysqli_query($conexion, $query);
$productos = [];
while($row = mysqli_fetch_assoc($resultado)) {
    $productos[] = $row;
}
header('Content-Type: application/json');
echo json_encode($productos);
?>
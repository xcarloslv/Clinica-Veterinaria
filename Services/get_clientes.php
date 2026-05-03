<?php
include '../conexion.php'; 
$query = "SELECT * FROM clientes ORDER BY nombre ASC";
$resultado = mysqli_query($conexion, $query);
$clientes = [];
while($row = mysqli_fetch_assoc($resultado)) {
    $clientes[] = $row;
}
header('Content-Type: application/json');
echo json_encode($clientes);
?>
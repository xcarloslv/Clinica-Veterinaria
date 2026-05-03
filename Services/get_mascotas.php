<?php
include '../conexion.php'; 

// La consulta une mascotas (m) con clientes (c) usando el id_cliente
$query = "SELECT m.nombre, m.especie, m.raza, m.edad, m.peso, c.nombre AS dueno 
          FROM mascotas m 
          JOIN clientes c ON m.id_cliente = c.id_cliente 
          ORDER BY m.nombre ASC";

$resultado = mysqli_query($conexion, $query);
$mascotas = [];

while($row = mysqli_fetch_assoc($resultado)) {
    $mascotas[] = $row;
}

header('Content-Type: application/json');
echo json_encode($mascotas);
?>
<?php
// Services/get_mascotas.php
include '../conexion.php'; 

// Agregamos m.id_mascota y m.id_cliente para que los botones de acción tengan los IDs correspondientes
$query = "SELECT m.id_mascota, m.id_cliente, m.nombre, m.especie, m.raza, m.edad, m.peso, c.nombre AS dueno 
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
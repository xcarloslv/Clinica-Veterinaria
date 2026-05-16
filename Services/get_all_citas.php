<?php
include '../conexion.php'; 

// Agregamos c.id_cita a la consulta para poder usarlo en los botones de editar y borrar
$query = "SELECT c.id_cita, c.fecha, c.hora, m.nombre as mascota, cl.nombre as cliente, c.estado 
          FROM citas c 
          JOIN mascotas m ON c.id_mascota = m.id_mascota 
          JOIN clientes cl ON c.id_cliente = cl.id_cliente 
          ORDER BY c.fecha ASC";

$resultado = mysqli_query($conexion, $query);
$citas = [];

while($row = mysqli_fetch_assoc($resultado)) {
    $citas[] = $row;
}

header('Content-Type: application/json');
echo json_encode($citas);
?>
<?php
// Services/get_facturas.php
include '../conexion.php';

// Usamos LEFT JOIN para que traiga la factura aunque no tenga mascota vinculada
$query = "SELECT f.id_factura, f.fecha_pago, f.servicio_concepto, f.monto_total, f.id_cliente, f.id_factura,
                 cl.nombre as cliente, cl.telefono, cl.email,
                 m.nombre as mascota, m.especie
          FROM facturas f
          LEFT JOIN clientes cl ON f.id_cliente = cl.id_cliente
          LEFT JOIN mascotas m ON f.id_mascota = m.id_mascota
          ORDER BY f.id_factura DESC";

$resultado = mysqli_query($conexion, $query);
$facturas = [];

while($row = mysqli_fetch_assoc($resultado)) {
    // Si la mascota es NULL o vacía por el LEFT JOIN, le ponemos un texto genérico
    if (empty($row['mascota'])) {
        $row['mascota'] = 'Ninguna / Venta';
        $row['especie'] = 'N/A';
    }
    $facturas[] = $row;
}

header('Content-Type: application/json');
echo json_encode($facturas);
?>
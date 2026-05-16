<?php
// Services/get_dashboard_stats.php
include '../conexion.php'; 

date_default_timezone_set('America/Monterrey');
$hoy = date('Y-m-d'); 

$response = [];

// 1. Contar citas del día (Estrictamente las que caen HOY)
$queryCitas = "SELECT COUNT(*) as total FROM citas WHERE fecha = '$hoy'";
$resCitas = mysqli_query($conexion, $queryCitas);
$response['citas_dia'] = mysqli_fetch_assoc($resCitas)['total'];

// 2. Contar alertas de stock del inventario
$queryAlertas = "SELECT COUNT(*) as total FROM inventario WHERE cantidad <= alerta_stock";
$resAlertas = mysqli_query($conexion, $queryAlertas);
$response['alertas'] = mysqli_fetch_assoc($resAlertas)['total'];

// 3. Obtener tabla de citas PRÓXIMAS (Corregido con >= para incluir mañana y el futuro)
$queryLista = "SELECT c.hora, m.nombre as mascota, cl.nombre as cliente, c.estado 
               FROM citas c 
               JOIN mascotas m ON c.id_mascota = m.id_mascota 
               JOIN clientes cl ON c.id_cliente = cl.id_cliente 
               WHERE c.fecha >= '$hoy' 
               ORDER BY c.fecha ASC, c.hora ASC LIMIT 5";
               
$resLista = mysqli_query($conexion, $queryLista);

$citas = [];
if ($resLista) {
    while($row = mysqli_fetch_assoc($resLista)) { 
        $citas[] = $row; 
    }
}
$response['tabla_citas'] = $citas;

header('Content-Type: application/json');
echo json_encode($response);
?>
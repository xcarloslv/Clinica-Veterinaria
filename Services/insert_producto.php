<?php
// Services/insert_producto.php
include '../conexion.php';

$nombre    = isset($_POST['nombre_producto']) ? $_POST['nombre_producto'] : '';
$categoria = isset($_POST['categoria']) ? $_POST['categoria'] : 'General';
$cantidad  = isset($_POST['cantidad']) ? (int)$_POST['cantidad'] : 0;
$precio    = isset($_POST['precio_venta']) ? (float)$_POST['precio_venta'] : 0.0;
$alerta    = isset($_POST['alerta_stock']) ? (int)$_POST['alerta_stock'] : 0;

$response = [];

if (!empty($nombre) && $cantidad >= 0 && $precio >= 0) {
    $nombre_clean = mysqli_real_escape_string($conexion, $nombre);
    $categ_clean  = mysqli_real_escape_string($conexion, $categoria);

    try {
        // Intento 1: Inserción estructurada con las columnas correctas
        $query = "INSERT INTO inventario (nombre_producto, categoria, cantidad, precio_venta, alerta_stock) 
                  VALUES ('$nombre_clean', '$categ_clean', $cantidad, $precio, $alerta)";

        if (mysqli_query($conexion, $query)) {
            $response = ['status' => 'success', 'message' => '¡Producto registrado en el inventario!'];
        } else {
            $response = ['status' => 'error', 'message' => 'Error SQL: ' . mysqli_error($conexion)];
        }
    } catch (mysqli_sql_exception $e) {
        // Intento 2: Respaldo automático por si tu columna de dinero se llama 'precio' en vez de 'precio_venta'
        if (strpos($e->getMessage(), 'precio_venta') !== false || strpos($e->getMessage(), 'Unknown column') !== false) {
            try {
                $queryAlt = "INSERT INTO inventario (nombre_producto, categoria, cantidad, precio, alerta_stock) 
                             VALUES ('$nombre_clean', '$categ_clean', $cantidad, $precio, $alerta)";
                
                if (mysqli_query($conexion, $queryAlt)) {
                    $response = ['status' => 'success', 'message' => '¡Producto registrado en el inventario!'];
                } else {
                    $response = ['status' => 'error', 'message' => 'Error SQL en consulta alternativa.'];
                }
            } catch (mysqli_sql_exception $eAlt) {
                $response = ['status' => 'error', 'message' => 'Error en la estructura de la base de datos: ' . $eAlt->getMessage()];
            }
        } else {
            $response = ['status' => 'error', 'message' => 'Error de Base de Datos: ' . $e->getMessage()];
        }
    }
} else {
    $response = ['status' => 'error', 'message' => 'El nombre, el stock y el precio son campos obligatorios.'];
}

header('Content-Type: application/json');
echo json_encode($response);
?>
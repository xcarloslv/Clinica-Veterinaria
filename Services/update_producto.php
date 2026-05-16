<?php
// Services/update_producto.php
include '../conexion.php';

$id        = isset($_POST['id_producto']) ? (int)$_POST['id_producto'] : 0;
$nombre    = isset($_POST['nombre_producto']) ? $_POST['nombre_producto'] : '';
$categoria = isset($_POST['categoria']) ? $_POST['categoria'] : 'General';
$cantidad  = isset($_POST['cantidad']) ? (int)$_POST['cantidad'] : 0;
$precio    = isset($_POST['precio_venta']) ? (float)$_POST['precio_venta'] : 0.0;
$alerta    = isset($_POST['alerta_stock']) ? (int)$_POST['alerta_stock'] : 0;

if ($id > 0 && !empty($nombre)) {
    $nombre_clean = mysqli_real_escape_string($conexion, $nombre);
    $categ_clean  = mysqli_real_escape_string($conexion, $categoria);

    try {
        // Intento 1: Actualización estructurada usando 'precio_venta'
        $query = "UPDATE inventario 
                  SET nombre_producto = '$nombre_clean', categoria = '$categ_clean', cantidad = $cantidad, precio_venta = $precio, alerta_stock = $alerta 
                  WHERE id_producto = $id";

        if (mysqli_query($conexion, $query)) {
            echo json_encode(['status' => 'success', 'message' => '¡Producto actualizado correctamente!']);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Error SQL: ' . mysqli_error($conexion)]);
        }
    } catch (mysqli_sql_exception $e) {
        // Intento 2: Respaldo por si la columna de dinero se llama 'precio'
        try {
            $queryAlt = "UPDATE inventario 
                         SET nombre_producto = '$nombre_clean', categoria = '$categ_clean', cantidad = $cantidad, precio = $precio, alerta_stock = $alerta 
                         WHERE id_producto = $id";
            
            if (mysqli_query($conexion, $queryAlt)) {
                echo json_encode(['status' => 'success', 'message' => '¡Producto actualizado correctamente!']);
            } else {
                echo json_encode(['status' => 'error', 'message' => 'Error SQL en consulta alternativa.']);
            }
        } catch (mysqli_sql_exception $eAlt) {
            echo json_encode(['status' => 'error', 'message' => 'Error en la estructura de datos: ' . $eAlt->getMessage()]);
        }
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'El nombre del producto no puede quedar vacío.']);
}
?>
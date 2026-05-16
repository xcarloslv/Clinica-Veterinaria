<?php
// Services/delete_producto.php
include '../conexion.php';

$id = isset($_POST['id_producto']) ? (int)$_POST['id_producto'] : 0;

if ($id > 0) {
    $query = "DELETE FROM inventario WHERE id_producto = $id";
    
    if (mysqli_query($conexion, $query)) {
        echo json_encode(['status' => 'success', 'message' => 'Producto eliminado del inventario con éxito.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Error al eliminar: ' . mysqli_error($conexion)]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'ID de producto no válido.']);
}
?>
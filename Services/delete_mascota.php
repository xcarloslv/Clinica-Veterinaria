<?php
include '../conexion.php';

$id = isset($_POST['id_mascota']) ? intval($_POST['id_mascota']) : 0;

if ($id > 0) {
    // 1. Borramos registros dependientes para evitar el error de llave foránea
    mysqli_query($conexion, "DELETE FROM citas WHERE id_mascota = $id");
    mysqli_query($conexion, "DELETE FROM historial_medico WHERE id_mascota = $id");

    // 2. Ahora sí borramos la mascota
    $query = "DELETE FROM mascotas WHERE id_mascota = $id";
    
    if (mysqli_query($conexion, $query)) {
        echo json_encode(['status' => 'success', 'message' => 'Mascota y registros eliminados.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Error SQL: ' . mysqli_error($conexion)]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'ID no válido.']);
}
?>
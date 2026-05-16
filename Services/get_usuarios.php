<?php
// Services/get_usuarios.php
include '../conexion.php';

// CORREGIDO: Seleccionamos nombre_completo para que coincida con tu phpMyAdmin
$query = "SELECT id_usuario, nombre_completo, usuario, rol FROM usuarios ORDER BY id_usuario DESC";
$resultado = mysqli_query($conexion, $query);

$usuarios = [];
if ($resultado) {
    while($row = mysqli_fetch_assoc($resultado)) {
        $usuarios[] = $row;
    }
}

header('Content-Type: application/json');
echo json_encode($usuarios);
?>
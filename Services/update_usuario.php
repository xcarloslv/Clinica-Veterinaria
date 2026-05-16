<?php
// Services/update_usuario.php
include '../conexion.php';

$id       = isset($_POST['id_usuario']) ? (int)$_POST['id_usuario'] : 0;
$nombre   = isset($_POST['nombre']) ? $_POST['nombre'] : '';
$usuario  = isset($_POST['usuario']) ? $_POST['usuario'] : '';
$password = isset($_POST['password']) ? $_POST['password'] : '';
$rol      = isset($_POST['rol']) ? $_POST['rol'] : 'Veterinario';

if ($id > 0 && !empty($nombre) && !empty($usuario)) {
    $nombre_clean = mysqli_real_escape_string($conexion, $nombre);
    $user_clean   = mysqli_real_escape_string($conexion, $usuario);
    $rol_clean    = mysqli_real_escape_string($conexion, $rol);

    // CORREGIDO: Mapeo de columnas nombre_completo y password
    if (!empty($password)) {
        $pass_secure = password_hash($password, PASSWORD_DEFAULT);
        $query = "UPDATE usuarios SET nombre_completo='$nombre_clean', usuario='$user_clean', password='$pass_secure', rol='$rol_clean' WHERE id_usuario=$id";
    } else {
        $query = "UPDATE usuarios SET nombre_completo='$nombre_clean', usuario='$user_clean', rol='$rol_clean' WHERE id_usuario=$id";
    }

    if (mysqli_query($conexion, $query)) {
        echo json_encode(['status' => 'success', 'message' => 'Datos de usuario actualizados.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Error SQL: ' . mysqli_error($conexion)]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Nombre y Usuario son campos obligatorios.']);
}
?>
<?php
// Services/insert_usuario.php
include '../conexion.php';

$nombre   = isset($_POST['nombre']) ? $_POST['nombre'] : '';
$usuario  = isset($_POST['usuario']) ? $_POST['usuario'] : '';
$password = isset($_POST['password']) ? $_POST['password'] : '';
$rol      = isset($_POST['rol']) ? $_POST['rol'] : 'Veterinario';

$response = [];

if (!empty($nombre) && !empty($usuario) && !empty($password)) {
    $nombre_clean = mysqli_real_escape_string($conexion, $nombre);
    $user_clean   = mysqli_real_escape_string($conexion, $usuario);
    
    // NOTA: Almacenamos la contraseña con cifrado seguro estándar para tu login
    $pass_secure  = password_hash($password, PASSWORD_DEFAULT);
    $rol_clean    = mysqli_real_escape_string($conexion, $rol);

    // CORREGIDO: Nombres de columnas mapeados como nombre_completo y password
    $query = "INSERT INTO usuarios (nombre_completo, usuario, password, rol) 
              VALUES ('$nombre_clean', '$user_clean', '$pass_secure', '$rol_clean')";

    if (mysqli_query($conexion, $query)) {
        $response = ['status' => 'success', 'message' => '¡Usuario registrado correctamente!'];
    } else {
        $response = ['status' => 'error', 'message' => 'Error SQL: ' . mysqli_error($conexion)];
    }
} else {
    $response = ['status' => 'error', 'message' => 'Todos los campos son obligatorios para el registro.'];
}

header('Content-Type: application/json');
echo json_encode($response);
?>
<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "vetcare_db";

$conexion = mysqli_connect($host, $user, $pass, $db);

// Verificamos la conexión
if ($conexion) {
    echo "¡Conexión exitosa a la base de datos!";
} else {
    die("Error de conexión: " . mysqli_connect_error());
}
?>
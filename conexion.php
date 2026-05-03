<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "vetcare_db";

$conexion = mysqli_connect($host, $user, $pass, $db);

// Verificamos únicamente si hay error; no imprimas nada si tiene éxito
if (!$conexion) {
    die("Error de conexión: " . mysqli_connect_error());
}
?>
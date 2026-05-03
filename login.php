<?php
include('conexion.php'); // Asegura que la conexión a vetcare_db esté activa

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $user = $_POST['User'];
    $pass = $_POST['Password'];

    $sql = "SELECT * FROM usuarios WHERE usuario = '$user' AND password = '$pass'";
    $resultado = mysqli_query($conexion, $sql);

    if (mysqli_num_rows($resultado) > 0) {
        header("Location: ./Pages/Dashboard/Dashboard.html");
        exit(); // Detiene la ejecución del script tras la redirección
    } else {
        // Si no coinciden, mostrar alerta y recargar el login
        echo "<script>
                alert('Credenciales incorrectas. Intente de nuevo.');
                window.location.href='Pages/Login/Login.php';
              </script>";
    }
}
?>

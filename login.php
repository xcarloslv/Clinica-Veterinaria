<?php
include('conexion.php'); // Asegura que la conexión a vetcare_db esté activa

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Recibir los datos del formulario mediante el atributo 'name'
    $user = $_POST['User'];
    $pass = $_POST['Password'];

    // Consultar la tabla 'usuarios' buscando coincidencia exacta
    $sql = "SELECT * FROM usuarios WHERE usuario = '$user' AND password = '$pass'";

    $resultado = mysqli_query($conexion, $sql);

    if (mysqli_num_rows($resultado) > 0) {
        // Si el usuario existe (como el registro de admin/12345), redirigir
        header("Location: ./Pages/Dashboard/Dashboard.html");
        exit(); // Detiene la ejecución del script tras la redirección
    } else {
        // Si no coinciden, mostrar alerta y recargar el login
        echo "<script>
                alert('Credenciales incorrectas. Intente de nuevo.');
                window.location.href='Pages/Login/Login.html';
              </script>";
    }
}
?>

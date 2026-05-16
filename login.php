<?php
// login.php
include('conexion.php'); // Asegura que la conexión a vetcare_db esté activa

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Evitamos inyección SQL básica sanitizando el texto de usuario
    $user = mysqli_real_escape_string($conexion, $_POST['User']);
    $pass = $_POST['Password'];

    // Buscamos al usuario únicamente por su identificador de acceso
    $sql = "SELECT * FROM usuarios WHERE usuario = '$user'";
    $resultado = mysqli_query($conexion, $sql);

    if ($resultado && mysqli_num_rows($resultado) > 0) {
        $usuarioBD = mysqli_fetch_assoc($resultado);

        // COMPROBACIÓN HÍBRIDA INTELIGENTE:
        // 1. password_verify verifica el hash seguro ($2y$10...)
        // 2. El operador === mantiene acceso para tus usuarios antiguos en texto plano
        if (password_verify($pass, $usuarioBD['password']) || $pass === $usuarioBD['password']) {
            
            // Iniciamos sesión en el servidor para proteger tus pantallas
            session_start();
            $_SESSION['id_usuario'] = $usuarioBD['id_usuario'];
            $_SESSION['nombre']     = $usuarioBD['nombre_completo'];
            $_SESSION['rol']        = $usuarioBD['rol'];

            // Redirección exitosa al panel
            header("Location: ./Pages/Dashboard/Dashboard.html");
            exit(); 
        } else {
            // La contraseña no coincide con el hash ni con el texto plano
            echo "<script>
                    alert('Credenciales incorrectas. Intente de nuevo.');
                    window.location.href='Pages/Login/Login.php';
                  </script>";
        }
    } else {
        // El usuario no existe en la base de datos
        echo "<script>
                alert('Credenciales incorrectas. Intente de nuevo.');
                window.location.href='Pages/Login/Login.php';
              </script>";
    }
}
?>
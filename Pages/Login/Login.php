<?php
// Leer cookie si existe para prellenar el campo usuario
$usuarioRecordado = isset($_COOKIE['usuario_recordado']) ? htmlspecialchars($_COOKIE['usuario_recordado']) : '';
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Clínica Veterinaria</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body>

    <!-- Fondo de imagen -->
    <div id="bg-image">
        <img src="../../Assets/Images/Background-Login.png" alt="">
    </div>

    <!-- Contenedor del formulario -->
    <div class="contenedor">

        <!-- Logo -->
        <div class="logo-titulo">
            <div class="logo-area">
                <img src="../../Assets/Images/Logo.png" alt="Logo VetCare" class="logo-img">
            </div>
        </div>

        <!-- Bienvenida -->
        <h2 class="bienvenida">Iniciar Sesión</h2>
        <p class="subtitulo">Acceda a su cuenta de VetCare</p>

        <!-- Formulario -->
        <form id="form-login" action="../../login.php" method="POST">

            <!-- Campos trampa para el autocompletado del navegador -->
            <input type="text" style="display:none" name="fakeuser" tabindex="-1" aria-hidden="true">
            <input type="password" style="display:none" name="fakepass" tabindex="-1" aria-hidden="true">

            <!-- Campo de usuario -->
            <div class="campo">
                <i class="fas fa-envelope campo-icono"></i>
                <div class="campo-input">
                    <input
                        type="text"
                        id="email"
                        name="User"
                        placeholder=" "
                        value="<?php echo $usuarioRecordado; ?>"
                        autocomplete="off"
                        autocorrect="off"
                        autocapitalize="none"
                        spellcheck="false"
                        required
                    >
                    <label for="email">Usuario</label>
                </div>
            </div>
            <div id="error-email" class="mensaje-error"></div>

            <!-- Campo de contraseña con ojito -->
            <div class="campo">
                <i class="fas fa-lock campo-icono"></i>
                <div class="campo-input">
                    <input
                        type="password"
                        id="password"
                        name="Password"
                        placeholder=" "
                        autocomplete="new-password"
                        required
                    >
                    <label for="password">Contraseña</label>
                    <i class="fas fa-eye-slash password-toggle" id="toggle-password"></i>
                </div>
            </div>
            <div id="error-password" class="mensaje-error"></div>

            <!-- Recordar: marcado automáticamente si hay cookie activa -->
            <div class="opciones">
                <label class="recordar">
                    <input
                        type="checkbox"
                        name="recordar"
                        id="recordar"
                        <?php echo $usuarioRecordado !== '' ? 'checked' : ''; ?>
                    >
                    <span>Recordar</span>
                </label>
            </div>

            <!-- Botón -->
            <button type="submit" id="btn-login">Iniciar Sesión</button>

            <!-- Crear cuenta -->
            <div class="crear-cuenta">
                <p>¿No tienes una cuenta? <a href="#" id="crear-cuenta-link">Crear cuenta</a></p>
            </div>

        </form>
    </div>

    <script src="script.js"></script>
</body>
</html>

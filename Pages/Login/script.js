// script.js
document.addEventListener('DOMContentLoaded', function () {

    // label flotante, cuando hay valor precargado (cookie)
    setTimeout(function () {
        document.querySelectorAll('.campo-input input').forEach(function (input) {
            if (input.value !== '') {
                input.dispatchEvent(new Event('input'));
            }
        });
    }, 100);

    // OCULTAR CONTRASEÑA
    const togglePassword = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
        const newToggle = togglePassword.cloneNode(true);
        togglePassword.parentNode.replaceChild(newToggle, togglePassword);
        const finalToggle = document.getElementById('toggle-password');

        finalToggle.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            if (type === 'text') {
                this.classList.remove('fa-eye-slash');
                this.classList.add('fa-eye');
            } else {
                this.classList.remove('fa-eye');
                this.classList.add('fa-eye-slash');
            }
        });
    }

    // VALIDACIONES DEL FORMULARIO
    const form = document.getElementById('form-login');

    if (form) {
        form.addEventListener('submit', function (evento) {
            evento.preventDefault();
            limpiarErrores();

            const usuario = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            let formularioValido = true;

            if (formularioValido) {
                form.submit();
            }
        });
    }

    // FUNCIONES DE UTILIDAD
    function mostrarError(idElemento, mensaje) {
        const elementoError = document.getElementById(idElemento);
        if (elementoError) {
            elementoError.textContent = mensaje;
        }
    }

    function limpiarErrores() {
        document.querySelectorAll('.mensaje-error').forEach(function (error) {
            error.textContent = '';
        });
    }

    // CREAR CUENTA
    const crearCuentaLink = document.getElementById('crear-cuenta-link');
    if (crearCuentaLink) {
        crearCuentaLink.addEventListener('click', function (e) {
            e.preventDefault();
            alert('Función en desarrollo. FUCK REYNOSOOOOOO');
        });
    }

});

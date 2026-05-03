// ================================================================
// 1. FUNCIONES DE CARGA DE DATOS (API FETCH)
// ================================================================

// Actualiza las estadísticas y la mini-tabla del Dashboard[cite: 14, 24]
function actualizarDashboardReal() {
    fetch('../../Services/get_dashboard_stats.php')
        .then(response => response.json())
        .then(data => {
            // Actualizar tarjetas de conteo
            document.getElementById('stat-citas').innerText = data.citas_dia;
            document.getElementById('stat-alertas').innerText = data.alertas;

            // Actualizar tabla de citas de hoy
            const tbody = document.getElementById('tbody-citas-dashboard');
            if (tbody) {
                tbody.innerHTML = ''; 
                data.tabla_citas.forEach(cita => {
                    const clase = cita.estado.toLowerCase() === 'pendiente' ? 'pendiente' : 'ok';
                    tbody.innerHTML += `
                        <tr>
                            <td>${cita.hora}</td>
                            <td>${cita.mascota}</td>
                            <td>${cita.cliente}</td>
                            <td><span class="estado ${clase}">${cita.estado}</span></td>
                        </tr>`;
                });
            }
        })
        .catch(e => console.error("Error Dashboard:", e));
}

// Carga la lista completa de clientes[cite: 20, 23]
function cargarClientesDesdeBD() {
    fetch('../../Services/get_clientes.php')
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('tbody-clientes');
            if (tbody) {
                tbody.innerHTML = ''; 
                data.forEach(c => {
                    tbody.innerHTML += `
                        <tr>
                            <td>${c.nombre}</td>
                            <td>${c.telefono}</td>
                            <td>${c.email}</td>
                            <td>${c.direccion}</td>
                            <td>
                                <button class="btn-edit">✏️</button>
                                <button class="btn-delete">🗑️</button>
                            </td>
                        </tr>`;
                });
            }
        })
        .catch(e => console.error("Error Clientes:", e));
}

// Carga la lista de mascotas con sus dueños
function cargarMascotasDesdeBD() {
    fetch('../../Services/get_mascotas.php')
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('tbody-mascotas');
            if (tbody) {
                tbody.innerHTML = ''; 
                data.forEach(m => {
                    tbody.innerHTML += `
                        <tr>
                            <td>${m.nombre}</td>
                            <td>${m.especie}</td>
                            <td>${m.raza}</td>
                            <td>${m.edad}</td>
                            <td>${m.peso}</td>
                            <td>${m.dueno}</td>
                            <td>
                                <button class="btn-edit">✏️</button>
                                <button class="btn-delete">🗑️</button>
                            </td>
                        </tr>`;
                });
            }
        })
        .catch(e => console.error("Error Mascotas:", e));
}

// Carga la agenda completa de citas
function cargarCitasDesdeBD() {
    fetch('../../Services/get_all_citas.php')
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('tbody-citas-completo');
            if (tbody) {
                tbody.innerHTML = ''; // Limpia la tabla
                
                if (data.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No hay citas registradas</td></tr>';
                    return;
                }

                data.forEach(cita => {
                    const clase = cita.estado.toLowerCase() === 'pendiente' ? 'pendiente' : 'ok';
                    
                    // Asegúrate de que los nombres (cita.fecha, cita.mascota, etc.) 
                    // coincidan con los nombres del SELECT en el PHP
                    tbody.innerHTML += `
                        <tr>
                            <td>${cita.fecha}</td>
                            <td>${cita.hora}</td>
                            <td>${cita.mascota}</td>
                            <td>${cita.cliente}</td>
                            <td><span class="estado ${clase}">${cita.estado}</span></td>
                            <td>
                                <button class="btn-edit">✏️</button>
                                <button class="btn-delete">🗑️</button>
                            </td>
                        </tr>`;
                });
            }
        })
        .catch(e => console.error("Error cargando citas:", e));
}
// ================================================================
// 2. LÓGICA DE NAVEGACIÓN SPA
// ================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Carga inicial del Dashboard al abrir la página[cite: 14]
    actualizarDashboardReal();

    const main = document.getElementById('contenedor-principal');
    const itemsMenu = document.querySelectorAll('.barra-lat .menu .item');

    itemsMenu.forEach(item => {
        item.addEventListener('click', (e) => {
            const idModulo = e.currentTarget.id;
            
            // El Dashboard simplemente recarga para volver al estado inicial[cite: 14]
            if (idModulo === 'menu-dashboard') return; 

            e.preventDefault();
            
            // Actualizar estilo visual del menú[cite: 14]
            itemsMenu.forEach(i => i.classList.remove('active'));
            e.currentTarget.classList.add('active');

            // Definir qué archivo HTML cargar según el ID
            let urlFragmento = '';
            if (idModulo === 'menu-clientes') urlFragmento = '../Clientes/Clientes.html';
            else if (idModulo === 'menu-mascotas') urlFragmento = '../Mascotas/Mascotas.html';
            else if (idModulo === 'menu-citas') urlFragmento = '../Citas/Citas.html';

            if (urlFragmento) {
                fetch(urlFragmento)
                    .then(r => r.text())
                    .then(html => {
                        main.innerHTML = html; // Inyectar el HTML en el contenedor[cite: 14]
                        
                        // Disparar la carga de datos de la BD según el módulo
                        if (idModulo === 'menu-clientes') {
                            setTimeout(cargarClientesDesdeBD, 50); 
                        } else if (idModulo === 'menu-mascotas') {
                            setTimeout(cargarMascotasDesdeBD, 50); 
                        } else if (idModulo === 'menu-citas') {
                            // ESTA LÍNEA DEBE EXISTIR
                            setTimeout(cargarCitasDesdeBD, 50); 
                        }
                    })
                    .catch(err => console.error('Error al cargar fragmento:', err));
            }
        });
    });
});
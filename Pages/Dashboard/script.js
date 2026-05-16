// ================================================================
// 1. FUNCIONES DEL DASHBOARD (INICIO)
// ================================================================

function actualizarDashboardReal() {
    fetch('../../Services/get_dashboard_stats.php')
        .then(response => response.json())
        .then(data => {
            document.getElementById('stat-citas').innerText = data.citas_dia;
            document.getElementById('stat-alertas').innerText = data.alertas;
            const tbody = document.getElementById('tbody-citas-dashboard');
            if (tbody) {
                tbody.innerHTML = ''; 
                data.tabla_citas.forEach(cita => {
                    const clase = cita.estado.toLowerCase() === 'pendiente' ? 'pendiente' : 'ok';
                    tbody.innerHTML += `<tr><td>${cita.hora}</td><td>${cita.mascota}</td><td>${cita.cliente}</td><td><span class="estado ${clase}">${cita.estado}</span></td></tr>`;
                });
            }
        }).catch(e => console.error("Error Dashboard:", e));
}

// ================================================================
// 2. MÓDULO CLIENTES
// ================================================================

function cargarClientesDesdeBD() {
    fetch('../../Services/get_clientes.php')
        .then(r => r.json())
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
                                <button class="btn-edit" onclick="editarCliente(${c.id_cliente}, '${c.nombre}', '${c.telefono}', '${c.email}', '${c.direccion}')">✏️</button>
                                <button class="btn-delete" onclick="eliminarCliente(${c.id_cliente})">🗑️</button>
                            </td>
                        </tr>`;
                });
            }
        });
}

function agregarNuevoCliente() {
    // Reemplazamos los prompt() viejos por un modal estructurado con los estilos de VetCare
    const modalHTML = `
        <div id="modal-cliente" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">👤 Registrar Nuevo Cliente</h2>
                
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nombre Completo:</label>
                <input type="text" id="reg-cliente-nombre" placeholder="Ej: Juan Pérez López" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Teléfono:</label>
                <input type="text" id="reg-cliente-tel" placeholder="Ej: 8180123456" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Correo Electrónico:</label>
                <input type="email" id="reg-cliente-email" placeholder="Ej: juan.perez@gmail.com" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Dirección Residencial:</label>
                <input type="text" id="reg-cliente-dir" placeholder="Ej: Col. Centro, Guadalupe" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="document.getElementById('modal-cliente').remove()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Cancelar</button>
                    <button onclick="guardarClienteBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Guardar Cliente</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}
function guardarClienteBD() {
    const nombre = document.getElementById('reg-cliente-nombre').value.trim();
    const telefono = document.getElementById('reg-cliente-tel').value.trim();
    const email = document.getElementById('reg-cliente-email').value.trim();
    const direccion = document.getElementById('reg-cliente-dir').value.trim();

    // Validamos en caliente que al menos capturen el nombre del dueño
    if (!nombre) {
        alert("El nombre completo del cliente es obligatorio.");
        return;
    }

    const formData = new FormData();
    formData.append('nombre', nombre);
    formData.append('telefono', telefono);
    formData.append('email', email);
    formData.append('direccion', direccion);

    fetch('../../Services/insert_cliente.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success') {
            alert(data.message);
            
            // Removemos el modal flotante de la pantalla de forma limpia
            const modal = document.getElementById('modal-cliente');
            if (modal) modal.remove();
            
            cargarClientesDesdeBD(); // Refresca la tabla asíncronamente
        } else {
            alert("Error: " + data.message);
        }
    })
    .catch(error => console.error("Error al insertar cliente:", error));
}

function editarCliente(id, nombre, tel, email, dir) {
    const modalHTML = `
        <div id="modal-editar-cliente" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63;">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">✏️ Editar Cliente</h2>
                <input type="hidden" id="edit-id" value="${id}">
                <input type="text" id="edit-nombre" value="${nombre}" placeholder="Nombre" style="width:100%; padding:12px; margin-bottom:10px; border-radius:8px; border:1px solid #D7CCC8;">
                <input type="text" id="edit-tel" value="${tel}" placeholder="Teléfono" style="width:100%; padding:12px; margin-bottom:10px; border-radius:8px; border:1px solid #D7CCC8;">
                <input type="email" id="edit-email" value="${email}" placeholder="Email" style="width:100%; padding:12px; margin-bottom:10px; border-radius:8px; border:1px solid #D7CCC8;">
                <input type="text" id="edit-dir" value="${dir}" placeholder="Dirección" style="width:100%; padding:12px; margin-bottom:10px; border-radius:8px; border:1px solid #D7CCC8;">
                
                <div style="margin-top:20px; display:flex; gap:10px;">
                    <button onclick="document.getElementById('modal-editar-cliente').remove()" style="flex:1; background:#D7CCC8; border:none; padding:12px; border-radius:8px; cursor:pointer;">Cancelar</button>
                    <button onclick="actualizarClienteBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer;">Actualizar</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Enviar las modificaciones del cliente al servidor
function actualizarClienteBD() {
    const formData = new FormData();
    formData.append('id_cliente', document.getElementById('edit-id').value);
    formData.append('nombre', document.getElementById('edit-nombre').value);
    formData.append('telefono', document.getElementById('edit-tel').value);
    formData.append('email', document.getElementById('edit-email').value);
    formData.append('direccion', document.getElementById('edit-dir').value);

    fetch('../../Services/update_cliente.php', {
        method: 'POST',
        body: formData
    })
    .then(r => r.json())
    .then(data => {
        alert(data.message);
        document.getElementById('modal-editar-cliente').remove();
        cargarClientesDesdeBD();
    });
}

function eliminarCliente(id) {
    if (confirm("¿Estás seguro de eliminar este cliente? Esto también podría afectar a sus mascotas.")) {
        const formData = new FormData();
        formData.append('id_cliente', id);

        fetch('../../Services/delete_cliente.php', {
            method: 'POST',
            body: formData
        })
        .then(r => r.json())
        .then(data => {
            alert(data.message);
            cargarClientesDesdeBD(); 
        });
    }
}

// ================================================================
// 3. MÓDULO MASCOTAS
// ================================================================

function cargarMascotasDesdeBD() {
    fetch('../../Services/get_mascotas.php')
        .then(r => r.json())
        .then(data => {
            const tbody = document.getElementById('tbody-mascotas');
            if (tbody) {
                tbody.innerHTML = ''; 
                data.forEach(m => {
                    const edadNum = m.edad ? m.edad.replace(/\D/g,'') : '';
                    const pesoNum = m.peso ? m.peso.replace(/[^\d.]/g,'') : '';

                    tbody.innerHTML += `
                        <tr>
                            <td>${m.nombre}</td>
                            <td>${m.especie}</td>
                            <td>${m.raza}</td>
                            <td>${m.edad}</td>
                            <td>${m.peso}</td>
                            <td>${m.dueno}</td>
                            <td>
                                <button class="btn-edit" onclick="editarMascota(${m.id_mascota}, '${m.nombre}', '${m.especie}', '${m.raza}', '${edadNum}', '${pesoNum}', ${m.id_cliente}, '${m.dueno}')">✏️</button>
                                <button class="btn-delete" onclick="eliminarMascota(${m.id_mascota})">🗑️</button>
                            </td>
                        </tr>`;
                });
            }
        });
}

async function registrarNuevaMascota() {
    const res = await fetch('../../Services/get_clientes.php');
    const clientes = await res.json();

    const modalHTML = `
        <div id="modal-mascota" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">🐾 Nueva Mascota</h2>
                
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Buscar Dueño:</label>
                <div style="position:relative; margin-bottom:15px;">
                    <input type="text" id="busqueda-cliente" placeholder="Escribe el nombre del cliente..." 
                           style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;"
                           onkeyup="filtrarClientesBusqueda(this.value)">
                    <input type="hidden" id="reg-cliente-id"> 
                    <div id="lista-resultados-clientes" style="position:absolute; width:100%; max-height:150px; overflow-y:auto; background:white; border:1px solid #D7CCC8; border-radius:0 0 8px 8px; display:none; z-index:1001;"></div>
                </div>

                <input type="text" id="reg-nombre" placeholder="Nombre de la mascota" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">
                <input type="text" id="reg-especie" placeholder="Especie (Ej: Perro)" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">
                <input type="text" id="reg-raza" placeholder="Raza" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">
                
                <div style="display:flex; gap:15px;">
                    <div style="flex:1;">
                        <input type="number" id="reg-edad" placeholder="Edad" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;">
                    </div>
                    <div style="flex:1;">
                        <input type="number" step="0.1" id="reg-peso" placeholder="Peso (kg)" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;">
                    </div>
                </div>

                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="cerrarModalMascota()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer;">Cancelar</button>
                    <button onclick="guardarMascotaPro()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Registrar</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    window.listaClientesActual = clientes;
}

function cerrarModalMascota() {
    const modal = document.getElementById('modal-mascota');
    if (modal) modal.remove();
}

function guardarMascotaPro() {
    const idCliente = document.getElementById('reg-cliente-id').value;
    
    if (!idCliente) {
        alert("Por favor, selecciona un cliente de la lista de búsqueda.");
        return;
    }

    const formData = new FormData();
    formData.append('id_cliente', idCliente);
    formData.append('nombre', document.getElementById('reg-nombre').value);
    formData.append('especie', document.getElementById('reg-especie').value);
    formData.append('raza', document.getElementById('reg-raza').value);
    formData.append('edad', document.getElementById('reg-edad').value);
    formData.append('peso', document.getElementById('reg-peso').value);

    fetch('../../Services/insert_mascota.php', {
        method: 'POST',
        body: formData
    })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            alert(data.message);
            cerrarModalMascota();
            cargarMascotasDesdeBD(); 
        } else {
            alert("Error: " + data.message);
        }
    });
}

function filtrarClientesBusqueda(termino) {
    const listaDiv = document.getElementById('lista-resultados-clientes');
    if (termino.length < 1) {
        listaDiv.style.display = 'none';
        return;
    }

    const filtrados = window.listaClientesActual.filter(c => 
        c.nombre.toLowerCase().includes(termino.toLowerCase())
    );

    if (filtrados.length > 0) {
        listaDiv.innerHTML = filtrados.map(c => `
            <div onclick="seleccionarClienteBusqueda('${c.nombre}', ${c.id_cliente})" 
                 style="padding:10px; cursor:pointer; border-bottom:1px solid #eee;" 
                 onmouseover="this.style.background='#FAF3EF'" 
                 onmouseout="this.style.background='white'">
                ${c.nombre}
            </div>
        `).join('');
        listaDiv.style.display = 'block';
    } else {
        listaDiv.innerHTML = '<div style="padding:10px; color:#999;">No hay resultados</div>';
        listaDiv.style.display = 'block';
    }
}

function seleccionarClienteBusqueda(nombre, id) {
    document.getElementById('busqueda-cliente').value = nombre;
    document.getElementById('reg-cliente-id').value = id;
    document.getElementById('lista-resultados-clientes').style.display = 'none';
}

function editarMascota(id, nombre, especie, raza, edad, peso, idCliente, nombreDueno) {
    const modalHTML = `
        <div id="modal-editar-mascota" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">✏️ Editar Paciente</h2>
                
                <input type="hidden" id="edit-m-id" value="${id}">
                
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Dueño actual: ${nombreDueno}</label>
                <div style="position:relative; margin-bottom:15px;">
                    <input type="text" id="busqueda-cliente-edit" placeholder="Cambiar dueño (opcional)..." 
                           style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;"
                           onkeyup="filtrarClientesBusquedaEdit(this.value)">
                    <input type="hidden" id="edit-m-cliente-id" value="${idCliente}">
                    <div id="lista-edit-clientes" style="position:absolute; width:100%; max-height:150px; overflow-y:auto; background:white; border:1px solid #D7CCC8; border-radius:0 0 8px 8px; display:none; z-index:1001;"></div>
                </div>

                <input type="text" id="edit-m-nombre" value="${nombre}" placeholder="Nombre" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">
                <input type="text" id="edit-m-especie" value="${especie}" placeholder="Especie" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">
                <input type="text" id="edit-m-raza" value="${raza}" placeholder="Raza" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">
                
                <div style="display:flex; gap:15px;">
                    <div style="flex:1;">
                        <input type="number" id="edit-m-edad" value="${edad}" placeholder="Edad" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;">
                    </div>
                    <div style="flex:1;">
                        <input type="number" step="0.1" id="edit-m-peso" value="${peso}" placeholder="Peso (kg)" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;">
                    </div>
                </div>

                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="document.getElementById('modal-editar-mascota').remove()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Cancelar</button>
                    <button onclick="actualizarMascotaBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Guardar Cambios</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function actualizarMascotaBD() {
    const idMascota = document.getElementById('edit-m-id').value;
    const idCliente = document.getElementById('edit-m-cliente-id').value;
    
    const formData = new FormData();
    formData.append('id_mascota', idMascota);
    formData.append('id_cliente', idCliente);
    formData.append('nombre', document.getElementById('edit-m-nombre').value);
    formData.append('especie', document.getElementById('edit-m-especie').value);
    formData.append('raza', document.getElementById('edit-m-raza').value);
    formData.append('edad', document.getElementById('edit-m-edad').value);
    formData.append('peso', document.getElementById('edit-m-peso').value);

    fetch('../../Services/update_mascota.php', {
        method: 'POST',
        body: formData
    })
    .then(r => r.json())
    .then(data => {
        alert(data.message);
        const modal = document.getElementById('modal-editar-mascota');
        if (modal) modal.remove(); 
        cargarMascotasDesdeBD(); 
    })
    .catch(error => console.error("Error al actualizar:", error));
}

function filtrarClientesBusquedaEdit(val) {
    const lista = document.getElementById('lista-edit-clientes');
    if(val.length < 1) { lista.style.display = 'none'; return; }
    const filtrados = mascotasParaBusqueda.filter(m => m.dueno.toLowerCase().includes(val.toLowerCase()));
    
    lista.innerHTML = filtrados.map(f => `
        <div onclick="document.getElementById('busqueda-cliente-edit').value='${f.dueno}'; document.getElementById('edit-m-cliente-id').value='${f.id_cliente}'; document.getElementById('lista-edit-clientes').style.display='none';" 
             style="padding:10px; cursor:pointer; border-bottom:1px solid #eee;">${f.dueno}</div>
    `).join('');
    lista.style.display = 'block';
}

function eliminarMascota(id) {
    if (confirm("¿Estás seguro de eliminar a este paciente? Esta acción no se puede deshacer.")) {
        const formData = new FormData();
        formData.append('id_mascota', id);

        fetch('../../Services/delete_mascota.php', {
            method: 'POST',
            body: formData
        })
        .then(r => r.json())
        .then(data => {
            alert(data.message);
            cargarMascotasDesdeBD();
        })
        .catch(error => console.error("Error de red:", error));
    } 
}

// ================================================================
// 4. MÓDULO CITAS (CRUD COMPLETO BLINDADO)
// ================================================================

function cargarCitasDesdeBD() {
    fetch('../../Services/get_all_citas.php')
        .then(r => r.json())
        .then(data => {
            const tbody = document.getElementById('tbody-citas-completo');
            if (tbody) {
                tbody.innerHTML = '';
                data.forEach(cita => {
                    const clase = cita.estado.toLowerCase() === 'pendiente' ? 'pendiente' : 'ok';
                    tbody.innerHTML += `
                        <tr>
                            <td>${cita.fecha}</td>
                            <td>${cita.hora}</td>
                            <td>${cita.mascota}</td>
                            <td>${cita.cliente}</td>
                            <td><span class="estado ${clase}">${cita.estado}</span></td>
                            <td>
                                <button class="btn-edit" onclick="editarCita(${cita.id_cita}, '${cita.fecha}', '${cita.hora}', '${cita.estado}', '${cita.mascota}', '${cita.cliente}')">✏️</button> 
                                <button class="btn-delete" onclick="eliminarCita(${cita.id_cita})">🗑️</button>
                            </td>
                        </tr>`;
                });
            }
        });
}

async function agendarNuevaCita() {
    const res = await fetch('../../Services/get_mascotas.php');
    window.mascotasParaBusqueda = await res.json();

    const modalHTML = `
        <div id="modal-cita" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">📅 Agendar Nueva Cita</h2>
                
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Buscar Mascota / Paciente:</label>
                <div style="position:relative; margin-bottom:15px;">
                    <input type="text" id="busqueda-cita-mascota" placeholder="Escribe el nombre de la mascota..." 
                           style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;"
                           onkeyup="filtrarMascotasCita(this.value)">
                    <input type="hidden" id="reg-cita-mascota-id"> 
                    <div id="lista-resultados-citas" style="position:absolute; width:100%; max-height:150px; overflow-y:auto; background:white; border:1px solid #D7CCC8; border-radius:0 0 8px 8px; display:none; z-index:1001;"></div>
                </div>

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Fecha de la Cita:</label>
                <input type="date" id="reg-cita-fecha" style="width:100%; padding:12px; margin-bottom:15px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Hora de la Cita:</label>
                <input type="time" id="reg-cita-hora" style="width:100%; padding:12px; margin-bottom:15px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Estado Inicial:</label>
                <select id="reg-cita-estado" style="width:100%; padding:12px; margin-bottom:15px; border-radius:8px; border:1px solid #D7CCC8; background: white;">
                    <option value="Pendiente">Pendiente</option>
                    <option value="Completada">Completada</option>
                    <option value="Cancelada">Cancelada</option>
                </select>

                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="document.getElementById('modal-cita').remove()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Cancelar</button>
                    <button onclick="guardarCitaBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Agendar Cita</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function filtrarMascotasCita(termino) {
    const listaDiv = document.getElementById('lista-resultados-citas');
    if (termino.length < 1) {
        listaDiv.style.display = 'none';
        return;
    }

    const filtrados = window.mascotasParaBusqueda.filter(m => {
        const nombreMascota = m.nombre ? m.nombre.toLowerCase() : '';
        const nombreDueno = m.dueno ? m.dueno.toLowerCase() : '';
        const buscar = termino.toLowerCase();
        return nombreMascota.includes(buscar) || nombreDueno.includes(buscar);
    });

    if (filtrados.length > 0) {
        listaDiv.innerHTML = filtrados.map(m => `
            <div onclick="seleccionarMascotaCita('${m.nombre} (Dueño: ${m.dueno})', ${m.id_mascota})" 
                 style="padding:10px; cursor:pointer; border-bottom:1px solid #eee;" 
                 onmouseover="this.style.background='#FAF3EF'" 
                 onmouseout="this.style.background='white'">
                🐾 <strong>${m.nombre}</strong> - <span style="font-size:13px; color:#666;">Dueño: ${m.dueno}</span>
            </div>
        `).join('');
        listaDiv.style.display = 'block';
    } else {
        listaDiv.innerHTML = '<div style="padding:10px; color:#999;">No se encontraron mascotas</div>';
        listaDiv.style.display = 'block';
    }
}

function seleccionarMascotaCita(textoCompleto, idMascota) {
    document.getElementById('busqueda-cita-mascota').value = textoCompleto;
    document.getElementById('reg-cita-mascota-id').value = idMascota;
    document.getElementById('lista-resultados-citas').style.display = 'none';
}

function guardarCitaBD() {
    let idMascota = document.getElementById('reg-cita-mascota-id').value;
    const nombreIngresado = document.getElementById('busqueda-cita-mascota').value.trim().toLowerCase();
    const fecha = document.getElementById('reg-cita-fecha').value;
    const hora = document.getElementById('reg-cita-hora').value;
    const estado = document.getElementById('reg-cita-estado').value;

    if (!idMascota && nombreIngresado) {
        const coincidencia = window.mascotasParaBusqueda.find(m => {
            const opcionCorta = m.nombre.toLowerCase();
            const opcionLarga = `${m.nombre} (dueño: ${m.dueno})`.toLowerCase();
            return opcionCorta === nombreIngresado || opcionLarga === nombreIngresado;
        });
        
        if (coincidencia) {
            idMascota = coincidencia.id_mascota;
            document.getElementById('reg-cita-mascota-id').value = idMascota;
        }
    }

    if (!idMascota || parseInt(idMascota) <= 0) {
        alert("Por favor, selecciona una mascota válida haciendo clic en las opciones del buscador.");
        return;
    }
    if (!fecha || !hora) {
        alert("Debes asignar una fecha y hora para la cita.");
        return;
    }

    const infoMascota = window.mascotasParaBusqueda.find(m => m.id_mascota == idMascota);
    const idCliente = infoMascota ? infoMascota.id_cliente : 0;

    const formData = new FormData();
    formData.append('id_mascota', idMascota);
    formData.append('id_cliente', idCliente); 
    formData.append('fecha', fecha);
    formData.append('hora', hora);
    formData.append('estado', estado);

    fetch('../../Services/insert_cita.php', {
        method: 'POST',
        body: formData
    })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            alert(data.message);
            const modal = document.getElementById('modal-cita');
            if (modal) modal.remove(); 
            cargarCitasDesdeBD(); 
        } else {
            alert("Error: " + data.message);
        }
    })
    .catch(err => {
        console.error("Error al registrar cita:", err);
        alert("Ocurrió un problema de comunicación con el servidor.");
    });
}

function editarCita(id, fecha, hora, estado, mascota, cliente) {
    const modalHTML = `
        <div id="modal-editar-cita" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">✏️ Editar Cita</h2>
                <p style="color:#5D4037; font-size: 15px; margin-bottom: 15px; background: #EFEBE9; padding: 10px; border-radius: 8px;">
                    🐾 <strong>Paciente:</strong> ${mascota}<br>👤 <strong>Dueño:</strong> ${cliente}
                </p>
                <input type="hidden" id="edit-cita-id" value="${id}">
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nueva Fecha:</label>
                <input type="date" id="edit-cita-fecha" value="${fecha}" style="width:100%; padding:12px; margin-bottom:15px; border-radius:8px; border:1px solid #D7CCC8;">
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nueva Hora:</label>
                <input type="time" id="edit-cita-hora" value="${hora}" style="width:100%; padding:12px; margin-bottom:15px; border-radius:8px; border:1px solid #D7CCC8;">
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Estado:</label>
                <select id="edit-cita-estado" style="width:100%; padding:12px; margin-bottom:15px; border-radius:8px; border:1px solid #D7CCC8; background: white;">
                    <option value="Pendiente" ${estado === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                    <option value="Completada" ${estado === 'Completada' ? 'selected' : ''}>Completada</option>
                    <option value="Cancelada" ${estado === 'Cancelada' ? 'selected' : ''}>Cancelada</option>
                </select>
                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="document.getElementById('modal-editar-cita').remove()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Cancelar</button>
                    <button onclick="actualizarCitaBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Guardar Cambios</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function actualizarCitaBD() {
    const id = document.getElementById('edit-cita-id').value;
    const fecha = document.getElementById('edit-cita-fecha').value;
    const hora = document.getElementById('edit-cita-hora').value;
    const estado = document.getElementById('edit-cita-estado').value;

    if (!fecha || !hora) { alert("La fecha y la hora no pueden quedar vacías."); return; }

    const formData = new FormData();
    formData.append('id_cita', id);
    formData.append('fecha', fecha);
    formData.append('hora', hora);
    formData.append('estado', estado);

    fetch('../../Services/update_cita.php', { method: 'POST', body: formData })
    .then(r => r.json())
    .then(data => {
        alert(data.message);
        if (data.status === 'success') {
            document.getElementById('modal-editar-cita').remove();
            cargarCitasDesdeBD();
        }
    }).catch(err => console.error("Error al actualizar cita:", err));
}

function eliminarCita(id) {
    if (confirm("¿Estás seguro de cancelar y eliminar esta cita?")) {
        const formData = new FormData();
        formData.append('id_cita', id);
        fetch('../../Services/delete_cita.php', { method: 'POST', body: formData })
        .then(r => r.json())
        .then(data => {
            alert(data.message);
            if (data.status === 'success') cargarCitasDesdeBD();
        });
    }
}

// ================================================================
// 5. MÓDULO HISTORIAL (BÚSQUEDA DINÁMICA)
// ================================================================

let mascotasParaBusqueda = [];

function cargarBuscadorHistorial() {
    fetch('../../Services/get_mascotas.php')
        .then(r => r.json())
        .then(data => { mascotasParaBusqueda = data; });
}

function buscarPacienteHistorial() {
    const text = document.getElementById('input-busqueda-paciente').value.toLowerCase();
    const sugerencias = document.getElementById('lista-sugerencias');
    if (text === "") { sugerencias.innerHTML = ""; return; }

    const filtrados = mascotasParaBusqueda.filter(m => m.nombre.toLowerCase().includes(text));
    sugerencias.innerHTML = "";
    filtrados.forEach(m => {
        const div = document.createElement('div');
        div.className = "item-sugerencia";
        div.innerHTML = `<strong>${m.nombre}</strong> - ${m.dueno}`;
        div.onclick = () => seleccionarPacienteHistorial(m.id_mascota, m.nombre);
        sugerencias.appendChild(div);
    });
}

function seleccionarPacienteHistorial(id, nombre) {
    document.getElementById('input-busqueda-paciente').value = nombre;
    document.getElementById('lista-sugerencias').innerHTML = "";

    fetch(`../../Services/get_historial.php?id=${id}`)
        .then(r => r.json())
        .then(data => {
            const tbody = document.getElementById('tbody-historial');
            tbody.innerHTML = "";
            if (data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No hay registros para este paciente.</td></tr>';
                return;
            }
            data.forEach(h => {
                tbody.innerHTML += `<tr><td>${h.fecha}</td><td>${h.diagnostico}</td><td>${h.tratamiento}</td><td>${h.observaciones}</td></tr>`;
            });
        });
}

// ================================================================
// 6. MÓDULO INVENTARIO (CRUD COMPLETO BLINDADO CON SELECT)
// ================================================================

let productosInventario = [];

function cargarInventarioDesdeBD() {
    fetch('../../Services/get_inventario.php')
        .then(r => r.json())
        .then(data => {
            productosInventario = data;
            renderizarTablaInventario(productosInventario);
        });
}

function renderizarTablaInventario(lista) {
    const tbody = document.getElementById('tbody-inventario');
    if (!tbody) return;
    tbody.innerHTML = '';
    
    if (lista.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No se encontraron productos</td></tr>';
        return;
    }

    lista.forEach(p => {
        const esAlerta = parseInt(p.cantidad) <= parseInt(p.alerta_stock);
        const estiloStock = esAlerta ? 'style="color: red; font-weight: bold;"' : '';
        const iconoAlerta = esAlerta ? '⚠️' : '';
        const precioActual = p.precio_venta || p.precio || 0;

        tbody.innerHTML += `
            <tr>
                <td>${p.nombre_producto}</td>
                <td>${p.categoria || 'General'}</td>
                <td ${estiloStock}>${p.cantidad} ${iconoAlerta}</td>
                <td>${p.unidad_medida || 'Pza'}</td>
                <td>$${precioActual}</td>
                <td>
                    <button class="btn-edit" onclick="editarProducto(${p.id_producto}, '${p.nombre_producto}', '${p.categoria || 'General'}', ${p.cantidad}, ${precioActual}, ${p.alerta_stock})">✏️</button>
                    <button class="btn-delete" onclick="eliminarProducto(${p.id_producto})">🗑️</button>
                </td>
            </tr>`;
    });
}

function agregarNuevoProducto() {
    const modalHTML = `
        <div id="modal-producto" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">📦 Agregar Producto</h2>
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nombre del Producto:</label>
                <input type="text" id="inv-nombre" placeholder="Ej: Alimento ProPlan Adulto 3kg" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Categoría:</label>
                <select id="inv-categoria" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8; background: white; color: #5D4037; font-weight: bold;">
                    <option value="Alimento">Alimento</option>
                    <option value="Medicamento">Medicamento</option>
                    <option value="Accesorio">Accesorio</option>
                    <option value="Higiene">Higiene y Limpieza</option>
                    <option value="General" selected>General</option>
                </select>
                <div style="margin-bottom:12px;">
                    <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Stock Inicial:</label>
                    <input type="number" id="inv-cantidad" placeholder="0" min="0" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;">
                </div>
                <div style="display:flex; gap:15px; margin-bottom:12px;">
                    <div style="flex:1;">
                        <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Precio Venta ($):</label>
                        <input type="number" step="0.01" id="inv-precio" placeholder="0.00" min="0" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;">
                    </div>
                    <div style="flex:1;">
                        <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Stock Alerta (⚠️):</label>
                        <input type="number" id="inv-alerta" placeholder="Mínimo" min="0" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;">
                    </div>
                </div>
                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="document.getElementById('modal-producto').remove()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Cancelar</button>
                    <button onclick="guardarProductoBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Guardar Producto</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function guardarProductoBD() {
    const nombre = document.getElementById('inv-nombre').value.trim();
    const categoria = document.getElementById('inv-categoria').value; 
    const cantidad = document.getElementById('inv-cantidad').value;
    const precio = document.getElementById('inv-precio').value;
    const alerta = document.getElementById('inv-alerta').value;

    if (!nombre || cantidad === "" || precio === "") { alert("Por favor, llena los campos básicos."); return; }

    const formData = new FormData();
    formData.append('nombre_producto', nombre);
    formData.append('categoria', categoria);
    formData.append('cantidad', cantidad);
    formData.append('precio_venta', precio);
    formData.append('alerta_stock', alerta);

    fetch('../../Services/insert_producto.php', { method: 'POST', body: formData })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            alert(data.message);
            document.getElementById('modal-producto').remove(); 
            cargarInventarioDesdeBD(); 
            actualizarDashboardReal(); 
        } else { alert("Error: " + data.message); }
    });
}

function editarProducto(id, nombre, categoria, cantidad, precio, alerta) {
    const modalHTML = `
        <div id="modal-editar-producto" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">✏️ Editar Producto</h2>
                <input type="hidden" id="edit-inv-id" value="${id}">
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nombre del Producto:</label>
                <input type="text" id="edit-inv-nombre" value="${nombre}" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Categoría:</label>
                <select id="edit-inv-categoria" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8; background: white; color: #5D4037; font-weight: bold;">
                    <option value="Alimento" ${categoria === 'Alimento' ? 'selected' : ''}>Alimento</option>
                    <option value="Medicamento" ${categoria === 'Medicamento' ? 'selected' : ''}>Medicamento</option>
                    <option value="Accesorio" ${categoria === 'Accesorio' ? 'selected' : ''}>Accesorio</option>
                    <option value="Higiene" ${categoria === 'Higiene' ? 'selected' : ''}>Higiene y Limpieza</option>
                    <option value="General" ${categoria === 'General' ? 'selected' : ''}>General</option>
                </select>
                <div style="margin-bottom:12px;"><label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Stock Disponible:</label>
                    <input type="number" id="edit-inv-cantidad" value="${cantidad}" min="0" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;"></div>
                <div style="display:flex; gap:15px; margin-bottom:12px;">
                    <div style="flex:1;"><label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Precio ($):</label>
                        <input type="number" step="0.01" id="edit-inv-precio" value="${precio}" min="0" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;"></div>
                    <div style="flex:1;"><label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Stock Alerta (⚠️):</label>
                        <input type="number" id="edit-inv-alerta" value="${alerta}" min="0" style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;"></div>
                </div>
                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="document.getElementById('modal-editar-producto').remove()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Cancelar</button>
                    <button onclick="actualizarProductoBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Guardar Cambios</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function actualizarProductoBD() {
    const id = document.getElementById('edit-inv-id').value;
    const nombre = document.getElementById('edit-inv-nombre').value.trim();
    const categoria = document.getElementById('edit-inv-categoria').value;
    const cantidad = document.getElementById('edit-inv-cantidad').value;
    const precio = document.getElementById('edit-inv-precio').value;
    const alerta = document.getElementById('edit-inv-alerta').value;

    const formData = new FormData();
    formData.append('id_producto', id);
    formData.append('nombre_producto', nombre);
    formData.append('categoria', categoria);
    formData.append('cantidad', cantidad);
    formData.append('precio_venta', precio);
    formData.append('alerta_stock', alerta);

    fetch('../../Services/update_producto.php', { method: 'POST', body: formData })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            alert(data.message);
            document.getElementById('modal-editar-producto').remove();
            cargarInventarioDesdeBD();
            actualizarDashboardReal();
        }
    });
}

function eliminarProducto(id) {
    if (confirm("¿Estás seguro de eliminar este producto del almacén?")) {
        const formData = new FormData();
        formData.append('id_producto', id);
        fetch('../../Services/delete_producto.php', { method: 'POST', body: formData })
        .then(r => r.json())
        .then(data => {
            alert(data.message);
            if (data.status === 'success') { cargarInventarioDesdeBD(); actualizarDashboardReal(); }
        });
    }
}

function buscarEnInventario() {
    const text = document.getElementById('input-busqueda-inventario').value.toLowerCase();
    const filtrados = productosInventario.filter(p => 
        p.nombre_producto.toLowerCase().includes(text) || (p.categoria && p.categoria.toLowerCase().includes(text))
    );
    renderizarTablaInventario(filtrados);
}
// ================================================================
// 7. MÓDULO FACTURACIÓN (COMPLETO: ALTAS, DETALLES Y BAJAS)
// ================================================================

function cargarFacturasDesdeBD() {
    fetch('../../Services/get_facturas.php')
        .then(r => r.json())
        .then(data => {
            const tbody = document.getElementById('tbody-facturas');
            if (tbody) {
                tbody.innerHTML = '';
                data.forEach(f => {
                    // Empaquetamos de forma segura todo el JSON para pasarlo como parámetro al botón Ver
                    const stringData = jsonToStringParam(f);
                    
                    tbody.innerHTML += `
                        <tr>
                            <td>#${f.id_factura}</td>
                            <td>${f.fecha_pago}</td>
                            <td>${f.cliente}</td>
                            <td>${f.servicio_concepto}</td>
                            <td><strong>$${f.monto_total}</strong></td>
                            <td>
                                <button class="btn-edit" onclick="verDetalleFactura('${stringData}')" style="background: #E8F5E9; cursor: pointer;">👁️</button> 
                                <button class="btn-delete" onclick="eliminarFactura(${f.id_factura})" style="background: #FFEBEE; cursor: pointer;">🗑️</button>
                            </td>
                        </tr>`;
                });
            }
        }).catch(e => console.error("Error Facturación:", e));
}

// Función auxiliar indispensable para inyectar de forma segura el objeto de la fila en el atributo onclick HTML
function jsonToStringParam(obj) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
}

// Desempaqueta la fila seleccionada y monta un recibo digital en pantalla
function verDetalleFactura(encodedStr) {
    const f = JSON.parse(decodeURIComponent(escape(atob(encodedStr))));
    
    const modalHTML = `
        <div id="modal-ver-factura" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:white; padding:35px; border-radius:15px; width:450px; border-top: 8px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3); font-family: 'Courier New', Courier, monospace;">
                <div style="text-align:center; margin-bottom:15px;">
                    <h2 style="color:#5D4037; margin:0;">🐾 VETCARE CLINIC 🐾</h2>
                    <p style="font-size:13px; color:#666; margin:5px 0;">Nota de Venta / Comprobante de Cobro</p>
                    <p style="margin:0; font-weight:bold; color:#8D6E63;">Folio Transacción: #${f.id_factura}</p>
                </div>
                <hr style="border: 1px dashed #D7CCC8;">
                
                <p style="font-size:14px; margin:8px 0;"><strong>Fecha Pago:</strong> ${f.fecha_pago}</p>
                <p style="font-size:14px; margin:8px 0;"><strong>Cliente:</strong> ${f.cliente}</p>
                <p style="font-size:14px; margin:8px 0;"><strong>Contacto:</strong> ${f.telefono || 'N/A'} | ${f.email || 'N/A'}</p>
                <p style="font-size:14px; margin:8px 0;"><strong>Paciente:</strong> ${f.mascota || 'N/A'} (${f.especie || 'N/A'})</p>
                
                <hr style="border: 1px dashed #D7CCC8;">
                <div style="margin:20px 0; background:#FAF3EF; padding:15px; border-radius:8px; border-left:4px solid #8D6E63;">
                    <span style="font-size:13px; color:#777; display:block;">Concepto liquidado:</span>
                    <strong style="font-size:16px; color:#5D4037;">${f.servicio_concepto}</strong>
                </div>
                
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; font-size:18px;">
                    <strong>TOTAL NETO:</strong>
                    <strong style="color:#2E7D32; font-size:22px;">$${f.monto_total}</strong>
                </div>
                
                <div style="margin-top:30px; text-align:center;">
                    <button onclick="document.getElementById('modal-ver-factura').remove()" style="background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold; width:100%;">Cerrar Recibo</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Cancelar o eliminar un cobro asentado en el historial de ingresos
function eliminarFactura(id) {
    if (confirm("¿Estás seguro de eliminar permanentemente este registro de cobro? Esta acción modificará tus reportes financieros.")) {
        const formData = new FormData();
        formData.append('id_factura', id);

        fetch('../../Services/delete_factura.php', {
            method: 'POST',
            body: formData
        })
        .then(r => r.json())
        .then(data => {
            alert(data.message);
            if (data.status === 'success') {
                cargarFacturasDesdeBD(); // Refresca de inmediato la lista de fondo
            }
        })
        .catch(err => console.error("Error al borrar cobro:", err));
    }
}

async function abrirModalFactura() {
    const resClientes = await fetch('../../Services/get_clientes.php');
    window.listaClientesFactura = await resClientes.json();

    const resMascotas = await fetch('../../Services/get_mascotas.php');
    window.listaMascotasFactura = await resMascotas.json();

    const modalHTML = `
        <div id="modal-factura" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">💰 Registrar Nueva Factura</h2>
                
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Buscar Cliente (Dueño):</label>
                <div style="position:relative; margin-bottom:15px;">
                    <input type="text" id="busqueda-factura-cliente" placeholder="Escribe el nombre del cliente..." style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8;" onkeyup="filtrarClientesFactura(this.value)">
                    <input type="hidden" id="reg-factura-cliente-id"> 
                    <div id="lista-resultados-factura" style="position:absolute; width:100%; max-height:150px; overflow-y:auto; background:white; border:1px solid #D7CCC8; border-radius:0 0 8px 8px; display:none; z-index:1001;"></div>
                </div>

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Paciente / Mascota:</label>
                <div style="position:relative; margin-bottom:15px;">
                    <input type="text" id="busqueda-factura-mascota" placeholder="Selecciona primero al cliente..." style="width:100%; padding:12px; border-radius:8px; border:1px solid #D7CCC8; background:#F5F5F5;" readonly onkeyup="filtrarMascotasFactura(this.value)">
                    <input type="hidden" id="reg-factura-mascota-id">
                    <div id="lista-resultados-factura-mascota" style="position:absolute; width:100%; max-height:150px; overflow-y:auto; background:white; border:1px solid #D7CCC8; border-radius:0 0 8px 8px; display:none; z-index:1001;"></div>
                </div>

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Concepto / Servicio:</label>
                <input type="text" id="factura-concepto" placeholder="Ej: Consulta General" style="width:100%; padding:12px; margin-bottom:15px; border-radius:8px; border:1px solid #D7CCC8;">
                
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Monto Total ($):</label>
                <input type="number" step="0.01" id="factura-monto" placeholder="0.00" style="width:100%; padding:12px; margin-bottom:15px; border-radius:8px; border:1px solid #D7CCC8;">
                
                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="document.getElementById('modal-factura').remove()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Cancelar</button>
                    <button onclick="guardarFacturaBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Registrar Pago</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function filtrarClientesFactura(termino) {
    const listaDiv = document.getElementById('lista-resultados-factura');
    if (termino.length < 1) { listaDiv.style.display = 'none'; return; }

    const filtrados = window.listaClientesFactura.filter(c => c.nombre && c.nombre.toLowerCase().includes(termino.toLowerCase()));
    if (filtrados.length > 0) {
        listaDiv.innerHTML = filtrados.map(c => `<div onclick="seleccionarClienteFactura('${c.nombre}', ${c.id_cliente})" style="padding:10px; cursor:pointer; border-bottom:1px solid #eee;" onmouseover="this.style.background='#FAF3EF'" onmouseout="this.style.background='white'">👤 <strong>${c.nombre}</strong></div>`).join('');
        listaDiv.style.display = 'block';
    } else { listaDiv.innerHTML = '<div style="padding:10px; color:#999;">Sin resultados</div>'; listaDiv.style.display = 'block'; }
}

function seleccionarClienteFactura(nombre, id) {
    document.getElementById('busqueda-factura-cliente').value = nombre;
    document.getElementById('reg-factura-cliente-id').value = id;
    document.getElementById('lista-resultados-factura').style.display = 'none';

    const inputMascota = document.getElementById('busqueda-factura-mascota');
    inputMascota.removeAttribute('readonly');
    inputMascota.style.background = 'white';
    inputMascota.placeholder = "Escribe el nombre de su mascota...";
    inputMascota.value = "";
    document.getElementById('reg-factura-mascota-id').value = "";
}

function filtrarMascotasFactura(termino) {
    const listaDiv = document.getElementById('lista-resultados-factura-mascota');
    const idClienteSelected = document.getElementById('reg-factura-cliente-id').value;

    if (termino.length < 1) { listaDiv.style.display = 'none'; return; }

    const filtrados = window.listaMascotasFactura.filter(m => 
        m.id_cliente == idClienteSelected && m.nombre.toLowerCase().includes(termino.toLowerCase())
    );

    if (filtrados.length > 0) {
        listaDiv.innerHTML = filtrados.map(m => `
            <div onclick="seleccionarMascotaFactura('${m.nombre}', ${m.id_mascota})" style="padding:10px; cursor:pointer; border-bottom:1px solid #eee;" onmouseover="this.style.background='#FAF3EF'" onmouseout="this.style.background='white'">
                🐾 <strong>${m.nombre}</strong> <span style="font-size:12px; color:#777;">(${m.especie})</span>
            </div>
        `).join('');
        listaDiv.style.display = 'block';
    } else { 
        listaDiv.innerHTML = '<div style="padding:10px; color:#999;">No se encontraron mascotas de este dueño</div>'; 
        listaDiv.style.display = 'block'; 
    }
}

function seleccionarMascotaFactura(nombre, id) {
    document.getElementById('busqueda-factura-mascota').value = nombre;
    document.getElementById('reg-factura-mascota-id').value = id;
    document.getElementById('lista-resultados-factura-mascota').style.display = 'none';
}

function guardarFacturaBD() {
    const idCliente = document.getElementById('reg-factura-cliente-id').value;
    const idMascota = document.getElementById('reg-factura-mascota-id').value; 
    const concepto = document.getElementById('factura-concepto').value.trim();
    const monto = document.getElementById('factura-monto').value;

    if (!idCliente || !idMascota) { alert("Por favor, selecciona Cliente y Mascota usando los buscadores."); return; }
    if (!concepto || monto === "") { alert("Todos los campos son obligatorios."); return; }

    const formData = new FormData();
    formData.append('id_cliente', idCliente);
    formData.append('id_mascota', idMascota); 
    formData.append('servicio_concepto', concepto);
    formData.append('monto_total', monto);

    fetch('../../Services/insert_factura.php', { method: 'POST', body: formData })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            alert(data.message);
            
            const modal = document.getElementById('modal-factura');
            if (modal) modal.remove();
            
            cargarFacturasDesdeBD(); 
        } else {
            alert("Error: " + data.message);
        }
    }).catch(err => console.error("Error al guardar factura:", err));
}
// ================================================================
// 7.5 MÓDULO GESTIÓN DE USUARIOS (CRUD COMPLETO)
// ================================================================

function cargarUsuariosDesdeBD() {
    fetch('../../Services/get_usuarios.php')
        .then(r => r.json())
        .then(data => {
            const tbody = document.getElementById('tbody-usuarios');
            if (tbody) {
                tbody.innerHTML = '';
                if (data.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:20px;">No hay usuarios registrados.</td></tr>';
                    return;
                }
                data.forEach(u => {
                    // CORREGIDO: Cambiamos u.nombre por u.nombre_completo
                    tbody.innerHTML += `
                        <tr>
                            <td style="padding: 15px;"><strong>${u.nombre_completo}</strong></td>
                            <td style="padding: 15px;">@${u.usuario}</td>
                            <td style="padding: 15px;"><span class="estado ok" style="background:#E8F5E9; color:#2E7D32; padding:5px 10px; border-radius:15px; font-weight:bold; font-size:12px;">${u.rol}</span></td>
                            <td style="padding: 15px;">
                                <button class="btn-edit" onclick="editarUsuario(${u.id_usuario}, '${u.nombre_completo}', '${u.usuario}', '${u.rol}')" style="cursor:pointer;">✏️</button>
                                <button class="btn-delete" onclick="eliminarUsuario(${u.id_usuario})" style="cursor:pointer;">🗑️</button>
                            </td>
                        </tr>`;
                });
            }
        }).catch(err => console.error("Error al cargar usuarios:", err));
}

function agregarNuevoUsuario() {
    const modalHTML = `
        <div id="modal-usuario" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">👤 Registrar Nuevo Usuario</h2>
                
                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nombre Completo:</label>
                <input type="text" id="user-nombre" placeholder="Ej: Dr. Alejandro López" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nombre de Usuario (Login):</label>
                <input type="text" id="user-username" placeholder="Ej: alopez_vet" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Contraseña:</label>
                <input type="password" id="user-password" placeholder="Asigna una clave segura" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Rol del Sistema:</label>
                <select id="user-rol" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8; background: white; color: #5D4037; font-weight: bold;">
                    <option value="Administrador">Administrador</option>
                    <option value="Veterinario" selected>Veterinario</option>
                    <option value="Recepcionista">Recepcionista</option>
                </select>

                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="document.getElementById('modal-usuario').remove()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Cancelar</button>
                    <button onclick="guardarUsuarioBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Guardar Usuario</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function guardarUsuarioBD() {
    const nombre = document.getElementById('user-nombre').value.trim();
    const usuario = document.getElementById('user-username').value.trim();
    const password = document.getElementById('user-password').value;
    const rol = document.getElementById('user-rol').value;

    if (!nombre || !usuario || !password) {
        alert("Todos los campos de registro son obligatorios.");
        return;
    }

    const formData = new FormData();
    formData.append('nombre', nombre);
    formData.append('usuario', usuario);
    formData.append('password', password);
    formData.append('rol', rol);

    fetch('../../Services/insert_usuario.php', { method: 'POST', body: formData })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            alert(data.message);
            document.getElementById('modal-usuario').remove();
            cargarUsuariosDesdeBD();
        } else { alert("Error: " + data.message); }
    });
}

function editarUsuario(id, nombre, usuario, rol) {
    const modalHTML = `
        <div id="modal-editar-usuario" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; justify-content:center; align-items:center; z-index:1000; backdrop-filter: blur(2px);">
            <div style="background:#FAF3EF; padding:30px; border-radius:15px; width:400px; border: 2px solid #8D6E63; box-shadow: 0 15px 35px rgba(0,0,0,0.3);">
                <h2 style="color:#5D4037; margin-bottom:20px; text-align:center;">✏️ Editar Perfil de Usuario</h2>
                <input type="hidden" id="edit-user-id" value="${id}">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nombre Completo:</label>
                <input type="text" id="edit-user-nombre" value="${nombre}" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nombre de Usuario:</label>
                <input type="text" id="edit-user-username" value="${usuario}" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Nueva Contraseña (dejar vacío para conservar la actual):</label>
                <input type="password" id="edit-user-password" placeholder="••••••••" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8;">

                <label style="display:block; margin-bottom:5px; color:#5D4037; font-weight:bold;">Rol asignado:</label>
                <select id="edit-user-rol" style="width:100%; padding:12px; margin-bottom:12px; border-radius:8px; border:1px solid #D7CCC8; background: white; color: #5D4037; font-weight: bold;">
                    <option value="Administrador" ${rol === 'Administrador' ? 'selected' : ''}>Administrador</option>
                    <option value="Veterinario" ${rol === 'Veterinario' ? 'selected' : ''}>Veterinario</option>
                    <option value="Recepcionista" ${rol === 'Recepcionista' ? 'selected' : ''}>Recepcionista</option>
                </select>

                <div style="margin-top:25px; display:flex; justify-content:space-between; gap:10px;">
                    <button onclick="document.getElementById('modal-editar-usuario').remove()" style="flex:1; background:#D7CCC8; color:#5D4037; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Cancelar</button>
                    <button onclick="actualizarUsuarioBD()" style="flex:1; background:#8D6E63; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Guardar Cambios</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function actualizarUsuarioBD() {
    const id = document.getElementById('edit-user-id').value;
    const nombre = document.getElementById('edit-user-nombre').value.trim();
    const usuario = document.getElementById('edit-user-username').value.trim();
    const password = document.getElementById('edit-user-password').value;
    const rol = document.getElementById('edit-user-rol').value;

    const formData = new FormData();
    formData.append('id_usuario', id);
    formData.append('nombre', nombre);
    formData.append('usuario', usuario);
    formData.append('password', password);
    formData.append('rol', rol);

    fetch('../../Services/update_usuario.php', { method: 'POST', body: formData })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            alert(data.message);
            document.getElementById('modal-editar-usuario').remove();
            cargarUsuariosDesdeBD();
        } else { alert("Error: " + data.message); }
    });
}

function eliminarUsuario(id) {
    if (confirm("¿Estás seguro de revocar permanentemente los accesos de este usuario?")) {
        const formData = new FormData();
        formData.append('id_usuario', id);
        fetch('../../Services/delete_usuario.php', { method: 'POST', body: formData })
        .then(r => r.json())
        .then(data => {
            alert(data.message);
            if (data.status === 'success') cargarUsuariosDesdeBD();
        });
    }
}
// ================================================================
// 8. ESCUCHADOR DE CLICS Y SPA (ÚNICO Y CORREGIDO)
// ================================================================

document.addEventListener('click', (e) => {
    // Intercepta de forma estricta una sola vez el botón correcto
    const boton = e.target.closest('.btn-agregar') || 
                  (e.target.closest('button') && e.target.closest('button').innerText.includes('Nueva Factura')) ||
                  (e.target && e.target.id === 'btn-nuevo-usuario');
                  
    if (!boton) return; 

    if (document.getElementById('tbody-clientes')) { 
        agregarNuevoCliente(); 
    } 
    else if (document.getElementById('tbody-mascotas')) { 
        registrarNuevaMascota(); 
    }
    else if (document.getElementById('tbody-citas-completo')) { 
        agendarNuevaCita(); 
    }
    else if (document.getElementById('tbody-inventario')) { 
        agregarNuevoProducto(); 
    }
    else if (document.getElementById('tbody-facturas')) { 
        abrirModalFactura(); 
    }
    else if (document.getElementById('tbody-usuarios')) {
        agregarNuevoUsuario(); 
    }
});

// ================================================================
// 9. CONTROL DEL MENÚ DE PERFIL SUPERIOR (ENCABEZADO GLOBAL)
// ================================================================

function toggleMenuPerfil(event) {
    event.stopPropagation(); 
    const menu = document.getElementById('menu-desplegable-perfil');
    if (menu) {
        menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
    }
}

function irAMiPerfil() {
    const itemUsuario = document.getElementById('menu-usuarios');
    if (itemUsuario) {
        itemUsuario.click(); 
    }
}

function cerrarSesionSistema() {
    if (confirm("¿Estás seguro de que deseas salir del sistema VetCare?")) {
        window.location.href = "../Login/Login.php"; 
    }
}

document.addEventListener('click', function () {
    const menu = document.getElementById('menu-desplegable-perfil');
    if (menu) {
        menu.style.display = 'none';
    }
});

// Inicializador de las vistas del sistema SPA
document.addEventListener('DOMContentLoaded', () => {
    actualizarDashboardReal();
    const main = document.getElementById('contenedor-principal');
    const itemsMenu = document.querySelectorAll('.barra-lat .menu .item');

    itemsMenu.forEach(item => {
        item.addEventListener('click', (e) => {
            const idModulo = e.currentTarget.id;
            if (idModulo === 'menu-dashboard') return; 
            e.preventDefault();
            
            itemsMenu.forEach(i => i.classList.remove('active'));
            e.currentTarget.classList.add('active');

            let url = '';
            if (idModulo === 'menu-clientes') url = '../Clientes/Clientes.html';
            else if (idModulo === 'menu-mascotas') url = '../Mascotas/Mascotas.html';
            else if (idModulo === 'menu-citas') url = '../Citas/Citas.html';
            else if (idModulo === 'menu-historial') url = '../Historial/Historial-Medico.html';
            else if (idModulo === 'menu-facturacion') url = '../Facturacion/Facturacion.html';
            else if (idModulo === 'menu-inventario') url = '../Inventario/Inventario.html';
            else if (idModulo === 'menu-usuarios') url = '../Usuarios/Usuario.html'; 

            if (url) {
                fetch(url).then(r => r.text()).then(html => {
                    main.innerHTML = html;
                    if (idModulo === 'menu-clientes') setTimeout(cargarClientesDesdeBD, 50);
                    else if (idModulo === 'menu-mascotas') setTimeout(cargarMascotasDesdeBD, 50);
                    else if (idModulo === 'menu-citas') setTimeout(cargarCitasDesdeBD, 50);
                    else if (idModulo === 'menu-historial') setTimeout(cargarBuscadorHistorial, 50);
                    else if (idModulo === 'menu-facturacion') setTimeout(cargarFacturasDesdeBD, 50);
                    else if (idModulo === 'menu-inventario') setTimeout(cargarInventarioDesdeBD, 50);
                    else if (idModulo === 'menu-usuarios') setTimeout(cargarUsuariosDesdeBD, 50);
                });
            }
        });
    }); 
});
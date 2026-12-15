# 🐾 VetCare — Sistema Integral de Gestión Clínica Veterinaria

![PHP](https://img.shields.io/badge/PHP-7.4%2B-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-SPA_Architecture-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive_UI-1572B6?style=for-the-badge&logo=css3&logoColor=white)

> **Aplicación web full-stack diseñada para digitalizar y centralizar la operación diaria de una clínica veterinaria, abarcando desde la agenda médica y expedientes clínicos hasta el control de inventario con alertas automáticas y facturación digital.**

---

## 📋 Descripción del Proyecto

**VetCare** es una solución empresarial web construida bajo una arquitectura **SPA (Single Page Application)** ligera sin recargas de página mediante `Fetch API` y un backend modular RESTful en **PHP** conectado a **MySQL**. Permite a administradores, veterinarios y recepcionistas gestionar de forma ágil y segura propietarios, pacientes, citas, historiales médicos, suministros y comprobantes de cobro.

---

## 🚀 Módulos y Características Principales

* **🔐 Autenticación Híbrida y Gestión de Sesiones (`login.php`):**
  * Inicio de sesión con soporte dual mediante `password_verify()` (hashes `BCRYPT`) y compatibilidad retroactiva, gestión de sesiones PHP (`$_SESSION`), recordatorio de usuario mediante cookies (`usuario_recordado`), campos trampa anti-autocompletado y alternador de visibilidad de contraseña.
* **📊 Dashboard Operativo en Tiempo Real:**
  * Monitoreo dinámico de métricas clave del día: conteo exacto de **citas programadas para hoy**, **alertas de inventario** bajo stock mínimo y tabla de **próximas citas** ordenadas cronológicamente (`America/Monterrey`).
* **👥 Gestión de Clientes y 🐶 Pacientes (CRUD Relacional):**
  * Administración completa de dueños y mascotas vinculadas por llave foránea, con buscadores predictivos en tiempo real en los modales de alta/edición y borrado en cascada controlado (`delete_mascota.php`) para mantener la integridad referencial.
* **📅 Agenda de Citas Médicas:**
  * Programación, reagendamiento y seguimiento de estados (`Pendiente`, `Completada`, `Cancelada`) con autocompletado inteligente de paciente/dueño.
* **🩺 Expediente e Historial Médico:**
  * Buscador instantáneo de pacientes que despliega el historial cronológico de consultas, diagnósticos, tratamientos y observaciones médicas.
* **📦 Control de Inventario Inteligente:**
  * Gestión de productos por categoría (`Alimento`, `Medicamento`, `Accesorio`, `Higiene`, `General`), filtrado en vivo y **alertas visuales automáticas (⚠️)** cuando el stock alcanza o baja del umbral mínimo configurado (`cantidad <= alerta_stock`).
* **💰 Facturación y Comprobantes Digitales:**
  * Registro de cobros vinculados a cliente y paciente, con generación de **recibo/nota de venta digital** en modal y control de cancelaciones.
* **🛡️ Administración de Usuarios y Roles:**
  * Alta, edición y revocación de accesos para el personal clínico (`Administrador`, `Veterinario`, `Recepcionista`) con cifrado de contraseñas mediante `password_hash()`.

---

## 🏗️ Arquitectura del Proyecto

```text
Clinica-Veterinaria-main/
├── conexion.php                        # Configuración de conexión MySQLi (vetcare_db)
├── login.php                           # Controlador de autenticación, sesiones y validación
├── Assets/
│   ├── Icons/                          # Iconografía personalizada del menú lateral
│   │   ├── citas.png
│   │   ├── clientes.png
│   │   ├── dashboard.png
│   │   ├── facturacion.png
│   │   ├── historial.png
│   │   ├── inventario.png
│   │   ├── mascotas.png
│   │   └── usuarios.png
│   └── Images/                         # Recursos gráficos de marca y fondos
│       ├── Background-Login.png
│       └── Logo.png
├── Pages/                              # Vistas modulares (SPA) y lógica de interfaz
│   ├── Login/
│   │   ├── Login.php                   # Pantalla de acceso con soporte de cookies
│   │   ├── script.js                   # Validaciones y toggle de contraseña
│   │   └── style.css                   # Diseño glassmorphism y etiquetas flotantes
│   ├── Dashboard/
│   │   ├── Dashboard.html              # Layout principal fijo + contenedor dinámico SPA
│   │   ├── script.js                   # Lógica central SPA, modales CRUD y consumo de API
│   │   └── style.css                   # Sistema de diseño global y componentes UI
│   ├── Clientes/
│   │   └── Clientes.html               # Vista parcial de gestión de propietarios
│   ├── Mascotas/
│   │   └── Mascotas.html               # Vista parcial de pacientes
│   ├── Citas/
│   │   └── Citas.html                  # Vista parcial de agenda médica
│   ├── Historial/
│   │   └── Historial-Medico.html       # Vista parcial de expedientes clínicos
│   ├── Inventario/
│   │   └── inventario.html             # Vista parcial de control de suministros
│   ├── Facturacion/
│   │   └── Facturacion.html            # Vista parcial de ingresos y recibos
│   └── Usuarios/
│       └── usuario.html                # Vista parcial de gestión de personal
└── Services/                           # API RESTful interna (25 endpoints JSON en PHP)
    ├── get_dashboard_stats.php         # KPIs diarios y próximas citas
    ├── get_clientes.php / insert_cliente.php / update_cliente.php / delete_cliente.php
    ├── get_mascotas.php / insert_mascota.php / update_mascota.php / delete_mascota.php
    ├── get_all_citas.php / insert_cita.php / update_cita.php / delete_cita.php
    ├── get_historial.php               # Consulta filtrada por id_mascota
    ├── get_inventario.php / insert_producto.php / update_producto.php / delete_producto.php
    ├── get_facturas.php / insert_factura.php / delete_factura.php
    └── get_usuarios.php / insert_usuario.php / update_usuario.php / delete_usuario.php
```

---

## 🗄️ Modelo de Base de Datos (`vetcare_db`)

El sistema opera sobre **MySQL** con las siguientes entidades principales:

| Tabla | Descripción | Campos Clave |
| :--- | :--- | :--- |
| `usuarios` | Credenciales y roles del personal | `id_usuario`, `nombre_completo`, `usuario`, `password`, `rol` |
| `clientes` | Registro de propietarios | `id_cliente`, `nombre`, `telefono`, `email`, `direccion` |
| `mascotas` | Pacientes vinculados a un dueño | `id_mascota`, `id_cliente` (FK), `nombre`, `especie`, `raza`, `edad`, `peso` |
| `citas` | Agenda de consultas veterinarias | `id_cita`, `id_mascota` (FK), `id_cliente` (FK), `fecha`, `hora`, `estado` |
| `historial_medico` | Expediente clínico por mascota | `id_historial`, `id_mascota` (FK), `fecha`, `diagnostico`, `tratamiento`, `observaciones` |
| `inventario` | Catálogo y existencias de productos | `id_producto`, `nombre_producto`, `categoria`, `cantidad`, `precio_venta`, `alerta_stock` |
| `facturas` | Registro de pagos y servicios cobrados | `id_factura`, `id_cliente` (FK), `id_mascota` (FK), `servicio_concepto`, `monto_total`, `fecha_pago` |

---

## ⚙️ Instalación y Despliegue Local

1. **Clonar el repositorio** dentro de la carpeta raíz de tu servidor local (`htdocs` en XAMPP o `www` en Laragon/WAMP):
   ```bash
   git clone https://github.com/tu-usuario/Clinica-Veterinaria.git
   ```
2. **Configurar la base de datos:**
   * Inicia los servicios de **Apache** y **MySQL**.
   * Crea una base de datos llamada `vetcare_db` en **phpMyAdmin** e importa el esquema de tablas correspondiente.
3. **Verificar credenciales de conexión:**
   * Revisa el archivo `conexion.php` en la raíz del proyecto (por defecto configurado para entorno local: `host: localhost`, `user: root`, `pass: ""`, `db: vetcare_db`).
4. **Ejecutar la aplicación:**
   * Abre tu navegador y accede a:
     ```text
     http://localhost/Clinica-Veterinaria-main/Pages/Login/Login.php
     ```

---

## 💡 Competencias Técnicas Demostradas (Para CV)

* **Arquitectura Frontend Modular sin Frameworks:** Implementación de navegación dinámica tipo SPA inyectando fragmentos HTML vía `fetch()` y delegando eventos en JavaScript puro (`ES6+`).
* **Desarrollo Backend & APIs RESTful en PHP:** Diseño de 25 micro-endpoints desacoplados que devuelven respuestas estructuradas en JSON (`application/json`), sanitización de entradas (`mysqli_real_escape_string`, casteo de tipos) y manejo de excepciones SQL.
* **Diseño UX/UI Orientado a Productividad:** Creación de modales interactivos, buscadores predictivos en memoria y comprobantes digitales sin depender de librerías externas.

---

Desarrollado con 💼 por **Carlos Emanuel López Villanueva** — [LinkedIn](https://linkedin.com) | [Portafolio](https://tuportafolio.com)
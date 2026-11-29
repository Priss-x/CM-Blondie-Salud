# 🏥 Centro Médico Blondie-Salud

Proyecto desarrollado para la asignatura **Fullstack II - Ingeniería en Informática, Duoc UC**, correspondiente a la Evaluación Parcial 3.

Blondie-Salud es una aplicación web que permite gestionar pacientes y reservas de atención médica mediante una interfaz sencilla y conectada a una API REST, con acceso diferenciado según el rol del usuario.

## 🛠️ Tecnologías utilizadas

- React + Vite
- JavaScript
- HTML y CSS
- Bootstrap
- React Router
- Fetch API
- Git y GitHub

## 📋 Funcionalidades

### Gestión de usuarios
- Registro de pacientes con validaciones.
- Inicio de sesión con autenticación JWT.
- Acceso según roles: administrador, recepcionista y paciente.
- Gestión de pacientes mediante operaciones CRUD.
- Persistencia de sesión al recargar la página.
- Cierre de sesión y eliminación del token.
- Protección de rutas según el rol del usuario.

### Agendamientos
- Reserva de horas médicas por especialidad y profesional.
- Agendamiento de tomas de muestras de laboratorio.
- Reagendamiento de horas médicas.
- Cancelación de horas médicas.
- Validación de disponibilidad de horarios.
- Generación de números de orden para las reservas.

### Panel del paciente
- Visualización de información personal.
- Consulta de horas médicas agendadas.
- Consulta de reservas de laboratorio.
- Visualización del estado de las reservas.
- Cancelación de horas médicas propias.

### Panel del administrador
- Consulta de pacientes registrados.
- Actualización de datos de pacientes.
- Eliminación de pacientes.
- Consulta de citas médicas.
- Consulta de profesionales médicos.
- Consulta de reservas de laboratorio.

### Panel del recepcionista
- Consulta de citas médicas.
- Consulta de reservas de laboratorio.
- Actualización del estado de las tomas de muestras.

## 🩺 Especialidades y servicios

- Medicina General.
- Pediatría.
- Neurología.
- Toma de muestras de laboratorio.

## 🔐 Autenticación y seguridad

- Autenticación mediante JSON Web Token (JWT).
- Almacenamiento del token en `sessionStorage`.
- Almacenamiento del rol y RUN del paciente en `localStorage`.
- Restricción de acceso a páginas según el rol del usuario.
- Verificación de permisos desde el backend.
- Contraseñas de pacientes protegidas mediante bcryptjs en el backend.

## 👥 Usuarios de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@blondiesalud.cl | 9999 |
| Recepcionista | recepcionista@blondiesalud.cl | 9999 |

Para ingresar como paciente, se debe crear una cuenta mediante el formulario de registro.

Las credenciales corresponden únicamente al entorno académico de demostración.

## 📅 Estados de las reservas

### Horas médicas
- Agendada.
- Reagendada.
- Cancelada.

### Tomas de muestras
- Agendado.
- Muestra tomada.
- Finalizado.

Los estados de laboratorio pueden ser actualizados por el recepcionista y consultados por el paciente y el administrador.

## 🚀 Instalación y ejecución

Clonar el repositorio:

    git clone -b ep3-fullstack https://github.com/Priss-x/CM-Blondie-Salud.git

Ingresar al proyecto:

    cd CM-Blondie-Salud

Instalar dependencias:

    npm install

Ejecutar la aplicación:

    npm run dev

El frontend estará disponible en:

http://localhost:5173/CM-Blondie-Salud/

Para utilizar todas las funcionalidades, el backend debe estar funcionando en `http://localhost:3000`.

## 🔗 Backend

La aplicación se conecta a una API REST desarrollada con Node.js y Express, que incluye autenticación JWT, gestión de pacientes, servicios médicos, agendamientos y documentación Swagger.

La comunicación entre frontend y backend se realiza mediante Fetch API, utilizando solicitudes HTTP y datos en formato JSON.

| Método HTTP | Función |
|---|---|
| GET | Consultar información. |
| POST | Registrar pacientes, iniciar sesión y crear reservas. |
| PUT | Actualizar pacientes y reagendar horas médicas. |
| PATCH | Cancelar reservas y actualizar estados de laboratorio. |
| DELETE | Eliminar pacientes. |

Repositorio del backend:

https://github.com/Priss-x/Blondie-Salud-Backend

## 📚 Documentación de la API

La API REST cuenta con 17 endpoints documentados mediante Swagger.

Swagger:

http://localhost:3000/api-docs

Documentación OpenAPI en formato JSON:

http://localhost:3000/api-docs.json

La documentación puede importarse en Postman para realizar pruebas de los endpoints.

## 🧪 Pruebas funcionales y de integración

Se realizaron pruebas manuales para verificar:

- Registro e inicio de sesión.
- Validación de formularios.
- Persistencia y cierre de sesión.
- Restricción de acceso según roles.
- Agendamiento de horas médicas.
- Reagendamiento y cancelación de reservas.
- Agendamiento de tomas de muestras.
- Consulta de pacientes y reservas.
- Actualización de estados de laboratorio.
- Comunicación entre frontend y backend.
- Validación de permisos mediante Swagger.

## 📌 Consideraciones

- Los datos se gestionan mediante el backend.
- Actualmente, el almacenamiento del servidor es temporal y utiliza arreglos de JavaScript en memoria.
- Los datos registrados durante la ejecución se pierden al reiniciar el servidor.
- El frontend y el backend deben estar ejecutándose simultáneamente.
- Proyecto desarrollado con fines académicos.

---

**Desarrollado por:** Priscila Contreras

**Institución:** Duoc UC

**Asignatura:** Fullstack II - DSY1104

**Evaluación:** Evaluación Parcial 3

**Año:** 2026


import { useState } from "react"
import { Link, Navigate } from "react-router"
import {
    obtenerPacientes,
    actualizarPaciente,
    eliminarPaciente
} from "../data/pacientes"

function Administrador() {
    const [seccion, setSeccion] = useState("")
    const [pacientes, setPacientes] = useState([])
    const [pacienteEditando, setPacienteEditando] = useState(null)
    const [mensaje, setMensaje] = useState("")
    const [cargando, setCargando] = useState(false)

    const rolUsuario = localStorage.getItem("rol_usuario")
    const token = sessionStorage.getItem("token")

    const medicos = [
        "Dr. Leorio Paladiknight",
        "Dr. Chanandler Bong",
        "Dra. Louise Ciccone",
        "Dr. Michael Myers",
        "Dr. Thomas Wilis",
        "Dra. Rita Levi-Montalcini"
    ]

    const [citas, setCitas] = useState([])
    const [muestras, setMuestras] = useState([])
    async function cargarReservas() {
        setCargando(true)
        setMensaje("")

        try {
            const respuesta = await fetch("http://localhost:3000/api/agendamientos/reservas",
                { headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` } })

            if (!respuesta.ok) { throw new Error("Error al obtener reservas") }
            const datos = await respuesta.json()

            setCitas(datos.horasMedicas || [])
            setMuestras(datos.examenes || [])

        } catch (error) {
            setMensaje("No se pudieron cargar las reservas.")
        } finally {
            setCargando(false)
        }
    }
    async function cargarPacientes() {
        setCargando(true)
        try {
            const datos = await obtenerPacientes()
            setPacientes(datos)
            return true

        } catch (error) {
            setMensaje("No se pudieron cargar los pacientes.")
            return false

        } finally { setCargando(false) }
    }

    function editarPaciente(paciente) {
        setPacienteEditando({ ...paciente })
        setMensaje("")
    }

    async function guardarCambios(evento) {
        evento.preventDefault()
        if (!pacienteEditando.nombre.trim() || !pacienteEditando.apellidos.trim() || !pacienteEditando.email.trim()
        ) {
            setMensaje("Complete todos los campos.")
            return
        }

        const email = pacienteEditando.email.trim().toLowerCase()
        const correoExiste = pacientes.some((p) => p.email === email && p.run !== pacienteEditando.run)

        if (correoExiste) {
            setMensaje("El correo ya pertenece a otro paciente.")
            return
        }

        setCargando(true)

        try {
            const guardado = await actualizarPaciente(
                pacienteEditando.run,
                {
                    nombre: pacienteEditando.nombre.trim(),
                    apellidos: pacienteEditando.apellidos.trim(),
                    email: email,
                    comuna: pacienteEditando.comuna.trim()
                }
            )

            if (guardado) {
                const datos = await obtenerPacientes()
                setPacientes(datos)
                setPacienteEditando(null)
                setMensaje("Paciente actualizado correctamente.")
            } else {
                setMensaje("No se pudo actualizar el paciente.")
            }

        } catch (error) {
            setMensaje("Error al conectar con el servidor.")

        } finally {
            setCargando(false)
        }
    }

    async function borrarPaciente(run) {
        const confirmar = window.confirm("¿Estás seguro de que deseas eliminar este paciente?")
        if (!confirmar) { return }
        setCargando(true)

        try {
            const eliminado = await eliminarPaciente(run)
            if (eliminado) {
                const datos = await obtenerPacientes()
                setPacientes(datos)
                setPacienteEditando(null)
                setMensaje("Paciente eliminado correctamente.")
            } else {
                setMensaje("No se pudo eliminar el paciente.")
            }

        } catch (error) {
            setMensaje("Error al conectar con el servidor.")

        } finally { setCargando(false) }
    }

    if (!token || !rolUsuario) { return <Navigate to="/inicio-sesion" replace /> }
    if (rolUsuario === "paciente") { return <Navigate to="/paciente" replace /> }
    if (rolUsuario === "recepcionista") { return <Navigate to="/recepcionista" replace /> }
    if (rolUsuario !== "admin") { return <Navigate to="/" replace /> }


    return (
        <main className="container mt-5 mb-5">

            <section className="text-center mb-5">
                <h1>Panel Administrador</h1>
                <p> Bienvenido al sistema administrativo del
                    Centro Médico Blondie-Salud.
                </p>
            </section>

            <section>
                <h2 className="mb-4">Resumen del sistema</h2>

                <div className="row g-4">
                    <div className="col-md-3">
                        <div className="card shadow-sm h-100">
                            <div className="card-body text-center">
                                <h3>Pacientes</h3>
                                <p>Revisa los pacientes registrados
                                    en el centro médico.
                                </p>

                                <button
                                    className="btn btn-blondie"
                                    onClick={() => {
                                        setSeccion("pacientes")
                                        setPacienteEditando(null)
                                        setMensaje("")
                                        cargarPacientes()
                                    }}
                                >
                                    Ver pacientes
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="card shadow-sm h-100">
                            <div className="card-body text-center">
                                <h3>Citas médicas</h3>
                                <p>
                                    Consulta las horas médicas
                                    registradas en el sistema.
                                </p>

                                <button
                                    className="btn btn-blondie"
                                    onClick={() => {
                                        setSeccion("citas")
                                        cargarReservas()
                                    }}
                                > Ver citas
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="card shadow-sm h-100">
                            <div className="card-body text-center">
                                <h3>Médicos</h3>
                                <p>
                                    Consulta los profesionales
                                    disponibles en Blondie-Salud.
                                </p>

                                <button
                                    className="btn btn-blondie"
                                    onClick={() => setSeccion("medicos")}
                                >
                                    Ver médicos
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="card shadow-sm h-100">
                            <div className="card-body text-center">
                                <h3>Laboratorio clínico</h3>
                                <p>
                                    Consulta las reservas de toma
                                    de muestras y su estado.
                                </p>

                                <button
                                    className="btn btn-blondie"
                                    onClick={() => {
                                        setSeccion("laboratorio")
                                        cargarReservas()
                                    }}
                                > Ver reservas
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {seccion !== "" && (
                <section className="mt-5">
                    <div className="card shadow-sm">
                        <div className="card-body">

                            {seccion === "pacientes" && (
                                <>
                                    <h2>Pacientes registrados</h2>

                                    {mensaje !== "" && (
                                        <div className="alert alert-info">
                                            {mensaje}
                                        </div>
                                    )}

                                    {cargando ? (
                                        <p>Cargando pacientes...</p>
                                    ) : pacientes.length === 0 ? (
                                        <p>No hay pacientes registrados.</p>
                                    ) : (
                                        <div className="table-responsive">
                                            <table className="table table-striped">
                                                <thead>
                                                    <tr>
                                                        <th>RUN</th>
                                                        <th>Nombre</th>
                                                        <th>Apellidos</th>
                                                        <th>Correo</th>
                                                        <th>Comuna</th>
                                                        <th>Acciones</th>
                                                    </tr>
                                                </thead>

                                                <tbody>
                                                    {pacientes.map((paciente) => (
                                                        <tr key={paciente.run}>
                                                            <td>{paciente.run}</td>
                                                            <td>{paciente.nombre}</td>
                                                            <td>{paciente.apellidos}</td>
                                                            <td>{paciente.email}</td>
                                                            <td>{paciente.comuna}</td>

                                                            <td>
                                                                <div className="d-flex gap-2">
                                                                    <button
                                                                        className="btn btn-warning btn-sm"
                                                                        disabled={cargando}
                                                                        onClick={() => editarPaciente(paciente)}
                                                                    >
                                                                        Editar
                                                                    </button>

                                                                    <button
                                                                        className="btn btn-danger btn-sm"
                                                                        disabled={cargando}
                                                                        onClick={() => borrarPaciente(paciente.run)}
                                                                    >
                                                                        Eliminar
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}

                                    {pacienteEditando !== null && (
                                        <div className="card mt-4">
                                            <div className="card-body">
                                                <h3>Editar paciente</h3>
                                                <form onSubmit={guardarCambios}>
                                                    <div className="row g-3">

                                                        <div className="col-md-6">
                                                            <label className="form-label">Nombre</label>
                                                            <input
                                                                className="form-control"
                                                                value={pacienteEditando.nombre}
                                                                onChange={(e) => setPacienteEditando({
                                                                    ...pacienteEditando,
                                                                    nombre: e.target.value
                                                                })}
                                                                required
                                                            />
                                                        </div>

                                                        <div className="col-md-6">
                                                            <label className="form-label">Apellidos</label>
                                                            <input
                                                                className="form-control"
                                                                value={pacienteEditando.apellidos}
                                                                onChange={(e) => setPacienteEditando({
                                                                    ...pacienteEditando,
                                                                    apellidos: e.target.value
                                                                })}
                                                                required
                                                            />
                                                        </div>

                                                        <div className="col-md-6">
                                                            <label className="form-label">Correo</label>
                                                            <input
                                                                type="email"
                                                                className="form-control"
                                                                value={pacienteEditando.email}
                                                                onChange={(e) => setPacienteEditando({
                                                                    ...pacienteEditando,
                                                                    email: e.target.value
                                                                })}
                                                                required
                                                            />
                                                        </div>

                                                        <div className="col-md-6">
                                                            <label className="form-label">Comuna</label>
                                                            <input
                                                                className="form-control"
                                                                value={pacienteEditando.comuna}
                                                                onChange={(e) => setPacienteEditando({
                                                                    ...pacienteEditando,
                                                                    comuna: e.target.value
                                                                })}
                                                            />
                                                        </div>

                                                    </div>

                                                    <div className="d-flex gap-2 mt-3">
                                                        <button
                                                            type="submit"
                                                            className="btn btn-blondie"
                                                            disabled={cargando}
                                                        >
                                                            Guardar cambios
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="btn btn-secondary"
                                                            onClick={() => {
                                                                setPacienteEditando(null)
                                                                setMensaje("")
                                                            }}
                                                        >
                                                            Cancelar
                                                        </button>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {seccion === "citas" && (
                                <>
                                    <h2>Citas médicas</h2>

                                    {citas.length === 0 ? (
                                        <p>No hay citas registradas.</p>
                                    ) : (
                                        <div className="table-responsive">
                                            <table className="table table-striped">
                                                <thead>
                                                    <tr>
                                                        <th> N° Orden </th>
                                                        <th>RUN</th>
                                                        <th>Especialidad</th>
                                                        <th>Médico</th>
                                                        <th>Fecha</th>
                                                        <th>Hora</th>
                                                        <th>Estado</th>
                                                    </tr>
                                                </thead>

                                                <tbody>
                                                    {citas.map((cita) => (
                                                        <tr key={cita.numeroOrden}>
                                                            <td>{cita.numeroOrden}</td>
                                                            <td>{cita.run}</td>
                                                            <td>{cita.especialidad}</td>
                                                            <td>{cita.medico}</td>
                                                            <td>{cita.fecha}</td>
                                                            <td>{cita.hora}</td>
                                                            <td>{cita.estado}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </>
                            )}
                            {seccion === "medicos" && (
                                <>
                                    <h2>Médicos disponibles</h2>
                                    <ul className="list-group">
                                        {medicos.map((medico) => (
                                            <li key={medico} className="list-group-item">
                                                {medico}
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}

                            {seccion === "laboratorio" && (
                                <>
                                    <h2>Reservas de laboratorio clínico</h2>
                                    <p>
                                        Consulta las horas de toma de muestras
                                        y el estado de atención de cada paciente.</p>

                                    {muestras.length === 0 ? (
                                        <p>No hay reservas registradas.</p>
                                    ) : (
                                        <div className="table-responsive">
                                            <table className="table table-striped">
                                                <thead>
                                                    <tr>
                                                        <th>N° Orden</th>
                                                        <th>RUN</th>
                                                        <th>Examen</th>
                                                        <th>Fecha</th>
                                                        <th>Hora</th>
                                                        <th>Estado</th>
                                                    </tr>
                                                </thead>

                                                <tbody>
                                                    {muestras.map((muestra) => (
                                                        <tr key={muestra.numeroOrden}>
                                                            <td>{muestra.numeroOrden}</td>
                                                            <td>{muestra.run}</td>
                                                            <td>{muestra.examen}</td>
                                                            <td>{muestra.fecha}</td>
                                                            <td>{muestra.hora}</td>
                                                            <td>{muestra.estado}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </>
                            )}

                        </div>
                    </div>
                </section>
            )}

            <section className="mt-5">
                <h2 className="mb-4">Gestión administrativa</h2>

                <div className="card shadow-sm">
                    <div className="card-body">
                        <p> Desde este panel puedes gestionar los pacientes, consultar las citas médicas y revisar las reservas
                            de laboratorio del centro médico.
                        </p>

                        <div className="d-flex flex-wrap gap-3">
                            <Link to="/" className="btn btn-outline-dark"> Volver al inicio </Link>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    )
}
export default Administrador

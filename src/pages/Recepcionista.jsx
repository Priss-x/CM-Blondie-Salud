
import { Link, Navigate } from "react-router"
import { useState } from "react"

function Recepcionista() {
    const [mostrarCitas, setMostrarCitas] = useState(false)
    const [mostrarMuestras, setMostrarMuestras] = useState(false)
    const [muestras, setMuestras] = useState([])
    const [citas, setCitas] = useState([])
    const [mensaje, setMensaje] = useState("")
    const [cargando, setCargando] = useState(false)

    const rolUsuario = localStorage.getItem("rol_usuario")
    const token = sessionStorage.getItem("token")

    async function cargarReservas() {setCargando(true) 
        setMensaje("")

    try {
        const respuesta = await fetch("http://localhost:3000/api/agendamientos/reservas",
            {headers: {Authorization: `Bearer ${token}`}})

        if (!respuesta.ok) {throw new Error("Error al obtener reservas")}
        const datos = await respuesta.json()

        setCitas(datos.horasMedicas || [])
        setMuestras(datos.examenes || [])

    } catch (error) {setMensaje("No se pudieron cargar las reservas.")
    } finally {
        setCargando(false)
    }
}
    async function cambiarEstado(numeroOrden, nuevoEstado) {
    setCargando(true)
    setMensaje("")

    try {
        const respuesta = await fetch(`http://localhost:3000/api/agendamientos/examenes/${numeroOrden}/estado`,
            {method: "PATCH", headers: {"Content-Type": "application/json", Authorization: `Bearer ${token}`},
                body: JSON.stringify({estado: nuevoEstado})
            }
        )
        const datos = await respuesta.json()
        if (!respuesta.ok) {throw new Error(datos.mensaje || "Error al actualizar el estado")}

        setMuestras(previas => previas.map(muestra => muestra.numeroOrden === numeroOrden ? datos.reserva : muestra))
        setMensaje("Estado actualizado correctamente.")

    } catch (error) {setMensaje(error.message)
    } finally {setCargando(false)}
}

    if (!token || !rolUsuario) {return <Navigate to="/inicio-sesion" replace />}
    if (rolUsuario === "admin") {return <Navigate to="/admin" replace />}
    if (rolUsuario === "paciente") {return <Navigate to="/paciente" replace />}
    if (rolUsuario !== "recepcionista") {return <Navigate to="/" replace />}

    return (
        <main className="container mt-5 mb-5">
            <section className="text-center mb-5">
                <h1>Panel Recepcionista</h1>
                <p>Bienvenida al sistema de recepción del Centro Médico Blondie-Salud.</p>
            </section>

            {mensaje !== "" && (
                <div className="alert alert-info"> {mensaje}</div>
            )}
            {cargando && <p>Cargando reservas...</p>}

            <section>
                <h2 className="mb-4">Gestión de horas médicas</h2>
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card shadow-sm h-100">
                            <div className="card-body text-center">
                                <h3>Agendar hora</h3>
                                <p>Registra una nueva hora médicapara un paciente.</p>
                                <Link to="/agendar-hora" className="btn btn-blondie">
                                    Agendar hora
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm h-100">
                            <div className="card-body text-center">
                                <h3>Reagendar hora</h3>
                                <p>Modifica la fecha u hora deuna cita existente.</p>
                                <Link to="/reagendar-hora" className="btn btn-blondie">
                                    Reagendar hora
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm h-100">
                            <div className="card-body text-center">
                                <h3>Citas médicas</h3>
                                <p>Consulta las horas médicas registradas en el sistema.</p>

                                <button
                                    className="btn btn-blondie"
                                    onClick={() => {setMostrarCitas(!mostrarCitas)
                                        if (!mostrarCitas) {cargarReservas()}}}
                                    >
                                        {mostrarCitas ? "Ocultar citas" : "Ver citas"}
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {mostrarCitas && (
                <section className="mt-5">
                    <h2>Citas registradas</h2>

                    {citas.length === 0 ? (
                        <p>No hay citas registradas.</p>
                    ) : (
                        <ul className="list-group"> {citas.map((cita) => (
                                <li className="list-group-item" key={cita.numeroOrden}>
                                    Orden: {cita.numeroOrden} - RUN: {cita.run} -
                                    {cita.medico} - {cita.fecha} - {cita.hora} - {cita.estado}
                                    
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            )}

            <section className="mt-5">
                <h2 className="mb-4">Laboratorio Clínico</h2>
                <div className="row g-4">

                    <div className="col-md-6">
                        <div className="card shadow-sm h-100">
                            <div className="card-body text-center">
                                <h3>Agendar toma de muestras</h3>
                                <p>Registra una nueva reserva para toma de muestras.
                                </p>

                                <Link to="/agendar-examen" className="btn btn-blondie">
                                    Agendar toma de muestras
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="card shadow-sm h-100">
                            <div className="card-body text-center">
                                <h3>Reservas de laboratorio</h3>
                                <p>Consulta las reservas y actualiza el estado de atención.</p>

                                <button className="btn btn-blondie" onClick={() => {
                                    setMostrarMuestras(!mostrarMuestras)
                                        if(!mostrarMuestras){cargarReservas()}}}
                                    >
                                        {mostrarMuestras ? "Ocultar reservas" : "Ver reservas"}
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {mostrarMuestras && (
                <section className="mt-5">
                    <h2 className="mb-4"> Reservas de toma de muestras </h2>
                    {muestras.length === 0 ? (
                        <p>No hay reservas de laboratorio registradas.</p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-bordered table-striped">
                                <thead>
                                    <tr>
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
                                            <td>{muestra.run}</td>
                                            <td>{muestra.examen}</td>
                                            <td>{muestra.fecha}</td>
                                            <td>{muestra.hora}</td>

                                            <td>
                                                <select className="form-select" value={muestra.estado || "Agendado"} disabled ={cargando}
                                                    onChange={(e) => cambiarEstado(muestra.numeroOrden, e.target.value)}
                                                >
                                                    <option value="Agendado">Agendado</option>
                                                    <option value="Muestra tomada">Muestra tomada</option>
                                                    <option value="Finalizado">Finalizado</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            )}

            <section className="mt-5">
                <div className="card shadow-sm">
                    <div className="card-body">
                        <h2 className="mb-3">Atención de pacientes</h2>
                        <p>Desde este panel puedes gestionar las horas
                            médicas y las reservas de toma de muestras
                            del Centro Médico Blondie-Salud.</p>

                        <Link to="/" className="btn btn-outline-dark">
                            Volver al inicio
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    )
}

export default Recepcionista

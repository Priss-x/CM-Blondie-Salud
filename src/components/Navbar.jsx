
import { useState, useEffect } from "react"
import { Link, useNavigate, useLocation } from "react-router"

function Navbar({ nombreClinica = "Blondie-Salud" }) {
    const navigate = useNavigate()
    const location = useLocation()

    const [rol, setRol] = useState(
        localStorage.getItem("rol_usuario")
    )

    useEffect(() => {setRol(localStorage.getItem("rol_usuario"))}, [location])

    function cerrarSesion() {
    localStorage.removeItem("rol_usuario")
    localStorage.removeItem("paciente_actual")
    sessionStorage.removeItem("token")
    setRol(null)
    navigate("/")
}

    return (
        <nav className="navbar navbar-expand-lg navbar-dark navbar-blondie">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    <img src={`${import.meta.env.BASE_URL}assets/img/logo.png`}
                        alt={`Logo ${nombreClinica}`}
                        style={{ width: "100px", height: "auto" }}
                    />
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarBlondie"
                    aria-controls="navbarBlondie"
                    aria-expanded="false"
                    aria-label="Abrir menú"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarBlondie">
                    <div className="navbar-nav ms-auto">
                        <Link className="nav-link" to="/"> Inicio </Link>
                        <Link className="nav-link" to="/agendar-hora">Agendar hora</Link>
                        <Link className="nav-link" to="/agendar-examen">Laboratorio clínico</Link>
                        <Link className="nav-link" to="/reagendar-hora">Reagendar</Link>
                        <Link className="nav-link" to="/#nosotros">Nosotros </Link>
                        
                        {rol ? (
                            <>
                                <span className="nav-link">
                                    Hola, {rol === "admin"
                                        ? "Administrador"
                                        : rol === "recepcionista"
                                        ? "Recepcionista"
                                        : "Paciente"}
                                </span>

                                {rol === "paciente" && (
                                    <Link className="nav-link" to="/paciente">Mi panel</Link>)}

                                <button className="btn btn-blondie ms-lg-3" onClick={cerrarSesion}>
                                    Cerrar sesión
                                </button>
                            </>
                        ) : (
                            <>
                                <Link className="nav-link" to="/inicio-sesion">Iniciar sesión </Link>
                                <Link className="btn btn-blondie ms-lg-3"to="/registro">Registrarse</Link>
                            </>
                        )}

                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar

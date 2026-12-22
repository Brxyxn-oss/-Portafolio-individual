import { Link } from 'react-router'
import { FaUserPlus } from 'react-icons/fa'
import './Pages.css'

const Register = () => {
    return (
        <main className="cuenta registro">
            <section className="panel">
                <FaUserPlus className="simbolo" />
                <h1>Registro</h1>

                <p>Nombre <span className="campo">Brayan Cruz</span></p>
                <p>Correo electrónico <span className="campo">brayan@example.com</span></p>
                <p>Contraseña <span className="campo">••••••••</span></p>

                <p className="boton-visual">Continuar al inicio de sesión</p>
                <Link className="regresar" to="/">Regresar</Link>
            </section>
        </main>
    )
}

export default Register

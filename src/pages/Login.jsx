import { Link } from 'react-router'
import { FaSignInAlt } from 'react-icons/fa'
import './Pages.css'

const Login = () => {
    return (
        <main className="cuenta login">
            <section className="panel">
                <FaSignInAlt className="simbolo" />
                <h1>Iniciar sesión</h1>

                <p>Correo electrónico <span className="campo">brayan@example.com</span></p>
                <p>Contraseña <span className="campo">••••••••</span></p>

                <p className="boton-visual">Ingresar</p>
                <Link className="regresar" to="/">Regresar</Link>
            </section>
        </main>
    )
}

export default Login

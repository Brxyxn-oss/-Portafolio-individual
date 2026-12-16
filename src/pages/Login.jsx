import { Link } from 'react-router'

const Login = () => {
    return (
        <div className="pagina">
            <h1>Iniciar sesión</h1>
            <Link className="button-primary" to="/">Regresar</Link>
        </div>
    )
}

export default Login

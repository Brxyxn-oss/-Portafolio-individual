import { Link } from 'react-router'

const NotFound = () => {
    return (
        <div className="pagina">
            <h1>Página no encontrada</h1>
            <Link className="button-primary" to="/">Regresar</Link>
        </div>
    )
}

export default NotFound

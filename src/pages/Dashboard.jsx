import { Link } from 'react-router'

const Dashboard = () => {
    return (
        <div className="pagina">
            <h1>Panel de administración</h1>
            <Link className="button-primary" to="/">Regresar</Link>
        </div>
    )
}

export default Dashboard

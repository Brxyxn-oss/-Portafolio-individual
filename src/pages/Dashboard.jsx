import { Link } from 'react-router'
import { FaUser, FaCode, FaBullseye, FaEnvelope } from 'react-icons/fa'
import avatar from '../assets/avatar-brayan.png'
import './Pages.css'

const Dashboard = () => {
    return (
        <main className="dashboard">
            <Link to="/">← Volver al portafolio</Link>
            <section className="panel perfil">
                <img src={avatar} alt="Avatar de Brayan Cruz" />
                <div>
                    <p className="eyebrow">BRAYAN CRUZ</p>
                    <h1>Dashboard</h1>
                    <p>Desarrollador de software en formación</p>
                </div>
            </section>
            <h2>Secciones del portafolio</h2>
            <nav className="accesos">
                <Link className="panel" to="/#sobre-mi"><FaUser /> Sobre mí</Link>
                <Link className="panel" to="/#habilidades"><FaCode /> Mis conocimientos</Link>
                <Link className="panel" to="/#objetivos"><FaBullseye /> Mis objetivos</Link>
                <Link className="panel" to="/#contacto"><FaEnvelope /> Contacto</Link>
            </nav>
            <Link className="button-primary" to="/login">Volver al inicio de sesión</Link>
        </main>
    )
}

export default Dashboard

import { Main } from '../main/Main'
import { Link } from 'react-router'
import './Header.css'

const Header = () => {
    return (
        <header id="inicio">
            <nav className="navbar">
                <p className="navbar__logo">BC.</p>
                <ul className="navbar__menu">
                    <li><a href="#inicio">Inicio</a></li>
                    <li><a href="#sobre-mi">Sobre mí</a></li>
                    <li><a href="#habilidades">Habilidades</a></li>
                    <li><a href="#objetivos">Objetivos</a></li>
                    <li><a href="#contacto">Contacto</a></li>
                    <li><Link to="/login">Ingresar</Link></li>
                    <li><Link to="/register">Registrarse</Link></li>
                    <li><Link to="/dashboard">Dashboard</Link></li>
                </ul>
            </nav>
            <Main />
        </header>
    )
}

export default Header

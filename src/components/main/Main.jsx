import avatar from '../../assets/avatar-brayan.png'
import './Main.css'

export const Main = () => {
  return (
    <main className="hero">
      <div className="hero-copy">
        <span className="tag">DISPONIBLE PARA APRENDER</span>
        <p className="hero-greeting">HOLA, SOY</p>
        <h1>Brayan Cruz</h1>
        <p className="hero-role">Desarrollador de software en formación</p>
        <p className="hero-description">Aprendiendo, creando y mejorando. Me interesa explorar nuevas tecnologías y desarrollar mis habilidades en programación.</p>
        <a className="button-primary" href="#contacto">Contáctame</a>
      </div>
      <div className="hero-art">
        <img className="hero-avatar" src={avatar} alt="Avatar ilustrado de un estudiante de programación trabajando con su portátil" />
      </div>
    </main>
  )
}

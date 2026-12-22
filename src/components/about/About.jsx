import { FaGithub, FaHtml5, FaCss3Alt, FaPython } from 'react-icons/fa'
import { SiCplusplus } from 'react-icons/si'
import './About.css'

const About = () => {
  return (
    <>
      <section id="sobre-mi" className="section">
        <div className="section-heading">
          <p className="eyebrow">01 / PERFIL</p>
          <h2>Sobre mí</h2>
        </div>
        <div className="about-content">
          <div>
            <p className="about-description">Soy una persona tranquila, responsable y con facilidad para adaptarme. Me gusta investigar temas que desconozco y adquirir nuevos conocimientos. Además, disfruto mucho del fútbol.</p>
            <a className="button-primary github" href="https://github.com/Brxyxn-oss" target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> Ver mi GitHub
            </a>
          </div>
          <ul className="panel qualities">
            <li>Responsabilidad</li>
            <li>Facilidad de adaptación</li>
            <li>Curiosidad y aprendizaje</li>
            <li>Fútbol · Pasatiempo favorito</li>
          </ul>
        </div>
      </section>
      <section id="habilidades" className="section conocimientos">
        <div className="section-heading">
          <p className="eyebrow">02 / TECNOLOGÍAS</p>
          <h2>Mis conocimientos</h2>
        </div>
        <p className="section-description">Lenguajes y tecnologías que he utilizado durante mi formación.</p>
        <div className="technology-grid">
          <article className="technology-card">
            <FaHtml5 size={46} color="#ff693d" aria-hidden="true" />
            <h3>HTML</h3>
            <p>Estructura web</p>
          </article>
          <article className="technology-card">
            <FaCss3Alt size={46} color="#51b9ff" aria-hidden="true" />
            <h3>CSS</h3>
            <p>Diseño y estilos</p>
          </article>
          <article className="technology-card">
            <SiCplusplus size={46} color="#87baff" aria-hidden="true" />
            <h3>C++</h3>
            <p>Programación</p>
          </article>
          <article className="technology-card">
            <FaPython size={46} color="#ffda54" aria-hidden="true" />
            <h3>Python</h3>
            <p>Lógica y código</p>
          </article>
        </div>
      </section>
        <section id="objetivos" className="section">
          <div className="section-heading">
            <p className="eyebrow">03 / FUTURO</p>
            <h2>Mis objetivos</h2>
          </div>
          <article className="panel goal-card">
            <p className="eyebrow">MI META</p>
            <h3>Estudiar Ingeniería de Software</h3>
            <p className="section-description">Quiero ampliar mis conocimientos y seguir creciendo como desarrollador, aprendiendo nuevas herramientas y enfrentando nuevos desafíos.</p>
            <div className="goal-tags">
              <span className="tag">Java</span>
              <span className="tag">Rust</span>
            </div>
          </article>
        </section>
    </>
  )
}

export default About

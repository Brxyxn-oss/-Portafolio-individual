import { useEffect } from "react"
import About from "../components/about/About"
import Footer from "../components/footer/Footer"
import Header from "../components/header/Header"

const Landing = () => {
    // Al volver desde el Dashboard, esperamos a que React muestre las secciones.
    useEffect(() => {
        const seccion = document.getElementById(window.location.hash.slice(1))
        if (seccion) seccion.scrollIntoView()
    }, [])

    return (
        <>
            <Header />
            <About />
            <Footer/>
        </>
    )
}

export default Landing

# Portafolio personal de Brayan Cruz

## Ejecutar en VS Code

Abre la carpeta que contiene package.json. En su terminal ejecuta:

```bash
npm install
npm run dev
```

Abre la dirección Local que indique Vite. La instalación crea node_modules e incluye react-icons y las fuentes.

## Recorrido para el laboratorio

1. En Inicio, usa los enlaces del encabezado para visitar Sobre mí, Habilidades, Objetivos y Contacto. El botón Contáctame también lleva a Contacto.
2. Desde Sobre mí, abre Ver mi GitHub. El enlace abre el perfil Brxyxn-oss en otra pestaña.
3. En Mis conocimientos, revisa los logos de HTML, CSS, C++ y Python. About.jsx importa los iconos de react-icons. About.css aplica una capa oscura sobre src/assets/codigo.webp para facilitar la lectura.
4. Abre Ingresar o Registrarse desde el menú. Los datos de ejemplo y los botones de color son texto con estilos CSS. El enlace Regresar devuelve al portafolio.
5. Abre Dashboard desde el menú principal y prueba sus accesos a las secciones.

## Cómo funciona

App.jsx define las rutas. Login.jsx y Register.jsx usan párrafos y etiquetas span para mostrar los datos. Pages.css les da apariencia de formulario. No se pueden editar ni enviar datos. El enlace Link de React Router permite regresar al inicio.

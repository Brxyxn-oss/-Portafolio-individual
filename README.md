# Portafolio personal de Brayan Cruz

Abre esta carpeta en VS Code. En la terminal ejecuta:

```cmd
npm install
npm run dev
```

Abre el enlace Local de la terminal. Para detener Vite, pulsa Ctrl+C.

## Orden para leer el código

1. main.jsx carga React y los estilos.
2. App.jsx define las rutas con react-router.
3. Landing.jsx reúne Header, About y Footer.
4. Header.jsx contiene el menú y llama a Main.jsx para mostrar la presentación y el avatar.
5. About.jsx muestra el perfil, los conocimientos y los objetivos.
6. Footer.jsx muestra el correo y los créditos.

Cada componente tiene su propio CSS. Los colores y las fuentes se definen en src/index.css.

Las rutas /login, /register y /dashboard son páginas de práctica con un título y un enlace para regresar. La ruta * muestra la página para direcciones desconocidas. No se guardan datos.

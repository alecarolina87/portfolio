# Portfolio · Alejandra Ramos

Landing personal de una página para presentar mi trabajo como desarrolladora web
y postular a ofertas de empleo.

🔗 **[alejandra-ramos.vercel.app](https://alejandra-ramos.vercel.app/)**

## Estructura

```
index.html            Toda la página
assets/styles.css     Sistema de diseño (índigo · coral · fondo claro)
assets/main.js        Menú móvil, reveal al scroll y envío del formulario
media/perfil/         Retrato
media/proyectos/      Capturas de los proyectos y páginas de la guía
favicon.svg
```

Secciones: hero, sobre mí, proyectos, habilidades, proceso y contacto.

## Decisiones

- **Hero editorial**: tipografía a gran tamaño sobre gris cálido, composición
  asimétrica y un solo acento violeta. Inspirado en portfolios como el de
  Marcel Apitty y Brittany Chiang, donde el protagonista es el tipo, no la foto.
- **Dos interacciones en el hero**: un foco radial que sigue al cursor (solo en
  dispositivos con ratón) y el titular que se compone letra a letra al cargar.
  Ambas se anulan con `prefers-reduced-motion`.
- **Sitio estático**, sin dependencias ni proceso de compilación. Se abre
  `index.html` y funciona.
- **Mobile-first**, con dos puntos de ruptura (600 px y 900 px). El menú pasa a
  hamburguesa por debajo de 900 px.
- **El formulario no tiene backend**: compone un mensaje y abre WhatsApp con el
  texto ya escrito. Mismo patrón que uso en las webs de clientes, para no
  depender de un servidor de correo.
- **Animaciones con `IntersectionObserver`**, desactivadas por completo si el
  sistema pide `prefers-reduced-motion`.
- Las capturas de los proyectos se generaron con Chrome en modo headless y se
  redimensionaron a 1200 px de ancho; el peso total de las imágenes ronda los
  600 KB.

## Sobre lo que se afirma aquí

Cada proyecto indica si es propio, de práctica o material de un curso. En la
plataforma de agentes de WhatsApp se distingue de forma explícita el código
original de su autor de lo que hice yo, que fue la puesta en marcha en
producción.

## Pendiente

- [ ] Añadir el perfil de LinkedIn cuando esté listo
- [ ] Sustituir el retrato por una foto orientada al perfil de desarrolladora

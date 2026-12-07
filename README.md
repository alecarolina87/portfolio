# Portfolio · Alejandra Ramos

Landing personal de una página para presentar mi trabajo como especialista en sistemas de captación y
automatización con IA:
webs con reservas, contenido y UGC con IA, y agentes de WhatsApp. Tiene dos
públicos: negocios que pueden ser clientes de MasClicks IA y empresas que
buscan este perfil.

🔗 **[alejandraramos.dev](https://alejandraramos.dev/)**

## Estructura

```
index.html            Toda la página
assets/styles.css     Sistema de diseño (índigo · coral · fondo claro)
assets/main.js        Menú móvil, reveal al scroll y envío del formulario
media/perfil/         Retrato
media/proyectos/      Capturas de los proyectos y páginas de la guía
favicon.svg
```

Secciones: hero, proyectos (agrupados en webs, contenido y agentes), proyectos
conceptuales (enlazan a las demos publicadas en agenciamasclicks.com), cómo
trabajo, sobre mí, para empresas y contacto.

## Decisiones

- **Hero con abanico de vídeos**: titular centrado y debajo un abanico de
  tarjetas verticales con vídeos hechos con IA (Mola, Marta, UGC, Valdora,
  simulación), para que el trabajo se vea en el primer segundo. Basado en el
  componente "Hero Section with Cards" de ScrollX UI (21st.dev), reescrito en
  HTML y CSS. Los vídeos se cargan después de la página, solo los visibles, y
  se pausan al salir del hero; con `prefers-reduced-motion` se queda el póster.
- **Foco radial** que sigue al cursor en el hero (solo con ratón).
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

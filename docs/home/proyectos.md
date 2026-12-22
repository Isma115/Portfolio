# Sección Proyectos

La sección presenta Noduvia, Trazuvia y Proyecto Ada en tarjetas con portadas basadas en sus iconos existentes, descripciones y enlaces de contacto o repositorio de igual anchura. Los colores azules y turquesas, las superficies translúcidas y los bordes rectos siguen el estilo de Sobre mí.

En escritorio se muestran tres columnas, dos en pantallas medianas y una en móvil. Sin JavaScript, las tarjetas se muestran en una cuadrícula de dos columnas, o una en móvil.

El contenido comparte el ancho máximo de 1200 px de las demás secciones. Las portadas miden entre 112 y 144 px de alto, los iconos entre 72 y 96 px y los títulos entre 1,2 y 1,5 rem; el espaciado de la cabecera coincide con los demás bloques. Estas dimensiones se definen en `styles/proyectos.css` y `shared/cyberpunk.css`.

Las tarjetas comienzan compactas y centradas. Al pulsar una tarjeta o activar su botón con teclado, solo esa tarjeta muestra su descripción y una luz intensa de su color; las otras dos quedan al 50 % de opacidad. Elegir otra cierra la anterior y volver a pulsar la seleccionada cierra el texto y recupera la opacidad de todas. Los enlaces de contacto y GitHub no cambian la selección. Las tarjetas crecen dentro del flujo normal al abrir su descripción, sin reservar espacio vacío mientras están cerradas. En móvil se seleccionan mediante toque. Se respeta el movimiento reducido. Sin JavaScript, las descripciones permanecen visibles y los botones de selección ocultos.

El contenido está en `index.html`; la presentación se encuentra en `styles/proyectos.css` y la activación del carrusel en `scripts/proyectos.js`. El carrusel se abre directamente desde el archivo HTML y no necesita servidor.

Las tarjetas conservan su tamaño compacto dentro de una sección cuya altura depende del contenido, entre Tecnologías y Experiencia. La flecha inferior lleva a Experiencia desde su borde superior.

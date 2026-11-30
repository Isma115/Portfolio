# Sección Proyectos

La sección presenta Noduvia, Trazuvia y Proyecto Ada en tarjetas con portadas basadas en sus iconos existentes, descripciones y enlaces de contacto o repositorio de igual anchura. Los colores azules y turquesas, las superficies translúcidas y los bordes rectos siguen el estilo de Sobre mí.

En escritorio se muestran tres columnas, dos en pantallas medianas y una en móvil. Sin JavaScript, las tarjetas se muestran en una cuadrícula de dos columnas, o una en móvil.

Las tarjetas comienzan compactas y centradas. Al pulsar una tarjeta o activar su bot?n con teclado, solo esa tarjeta muestra su descripci?n y una luz intensa de su color; las otras dos quedan al 50 % de opacidad. Elegir otra cierra la anterior y volver a pulsar la seleccionada cierra el texto y recupera la opacidad de todas. Los enlaces de contacto y GitHub no cambian la selecci?n. En escritorio la expansi?n de 850 ms crece desde el centro hacia arriba y abajo, con espacio reservado para la altura completa mediante ResizeObserver, sin desplazar las vecinas ni tapar la flecha. En m?vil la selecci?n funciona mediante toque y la tarjeta crece en el flujo normal. Se respeta el movimiento reducido. Sin JavaScript, las descripciones permanecen visibles y los botones de selecci?n ocultos.

El contenido está en `index.html`; la presentación se encuentra en `styles/proyectos.css` y la activación del carrusel en `scripts/proyectos.js`. El carrusel se abre directamente desde el archivo HTML y no necesita servidor.

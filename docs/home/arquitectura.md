# Organización de Home

La página sigue siendo HTML estático y puede abrirse directamente desde el sistema de archivos. `index.html` contiene las secciones y carga los archivos en orden; no requiere compilación ni servidor.

- `home.css`: base visual y menú.
- `styles/secciones.css`: estilos generales y de las secciones.
- `styles/presentacion.css`: Inicio, Sobre mí, espaciado compacto común y flechas entre secciones.
- `styles/perfil.css`: estilos compactos de Experiencia, Tecnologías y Contacto, y sus desplegables.
- `styles/proyectos.css`: presentación y selección de proyectos.
- `styles/animaciones.css`: presentación, indicador y transiciones de secciones.
- `styles/adaptacion.css`: ajustes responsive y movimiento reducido.
- `home.js`: estado inicial, presentación y navegación.
- `scripts/secciones.js`: entrada de secciones y pausa de animaciones fuera de pantalla. El desplazamiento es libre, sin ajuste automático a secciones.
- `scripts/proyectos.js`: activación del carrusel de proyectos.
- `scripts/inicio.js` y `styles/inicio.css`: introducción con el fondo animado, zoom hacia afuera y cursor parpadeante antes de revelar el contenido.

Los archivos JavaScript se cargan como scripts clásicos; las secciones consultan directamente su propio DOM. El orden de las hojas conserva la cascada necesaria.

La portada precarga Orbitron y Space Mono en formato WOFF2. El subtítulo se revela con `clip-path`, sin medir `scrollWidth` ni animar su ancho.

Todas las secciones se renderizan desde el inicio, sin `content-visibility: auto`. Las imágenes se solicitan sin carga diferida y la introducción espera también a su decodificación, además de la página y las fuentes. Una imagen fallida no bloquea la entrada; se conserva la salida de seguridad de 8 segundos.

Las cinco secciones son `#home`, `#skills`, `#projects`, `#experience` y `#contact`, en ese orden. Inicio reúne el nombre, la especialidad, las acciones y los enlaces sociales. Se conserva `#about` como ancla interna en la presentación. Cada una tiene su entrada en el menú, su título y el ambiente de fondo correspondiente. Solo la portada ocupa al menos la altura visible (`100dvh`, con alternativa `100vh`); Tecnologías, Proyectos, Experiencia y Contacto se ajustan a su contenido para evitar espacios vacíos. Comparten un ancho máximo de 1200 px y crecen sin recortar el contenido al abrir los desplegables.

Las primeras cuatro incluyen una flecha hacia el siguiente apartado. Son enlaces nativos accesibles con teclado que funcionan sin JavaScript, con desplazamiento suave salvo si se prefiere movimiento reducido. Se colocan después del contenido, sin superponerlo. Permanecen visibles en móvil y se pausan fuera de pantalla. Las secciones tienen `scroll-margin-top: 0` para encuadrarlas desde su borde superior sin dejar asomar la anterior. El espacio superior del contenido protege el menú fijo.

La navegación detecta la sección cerca de la parte superior de la ventana y marca Contacto al llegar al final. Cuando se elige un destino desde el menú o una flecha, este permanece activo hasta otra interacción. El desplazamiento manual sigue siendo libre, sin ajuste automático a secciones.

Las secciones se revelan una sola vez al intersectar la ventana, independientemente de su altura. Las tarjetas de Experiencia, los grupos de tecnologías tienen entradas breves; la presentación conserva la entrada del nombre y del subtítulo.

El efecto de holograma está activo mediante `shared/hologram.js` y su observador de tarjetas.

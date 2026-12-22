# Organización de Home

La página sigue siendo HTML estático y puede abrirse directamente desde el sistema de archivos. `index.html` contiene las secciones y carga los archivos en orden; no requiere compilación ni servidor.

- `home.css`: base visual y menú.
- `styles/secciones.css`: estilos generales y de las secciones.
- `styles/presentacion.css`: Inicio, Sobre mí, espaciado compacto común y flechas entre secciones.
- `styles/perfil.css`: estilos compactos de Experiencia, Tecnologías y Contacto, y sus desplegables.
- `styles/proyectos.css`: presentación y selección de proyectos.
- `styles/fondo.css`: topografía, partículas, código y estelas.
- `styles/animaciones.css`: presentación, indicador y transiciones de secciones.
- `styles/adaptacion.css`: ajustes responsive y movimiento reducido.
- `home.js`: estado inicial, presentación y navegación.
- `scripts/fondo.js`: topografía, partículas, luz y estelas.
- `scripts/secciones.js`: entrada de secciones y pausa de animaciones fuera de pantalla. El desplazamiento es libre, sin ajuste automático a secciones.
- `scripts/proyectos.js`: activación del carrusel de proyectos.
- `scripts/codigo-fondo.js`: escritura progresiva y fundido de fragmentos decorativos, posicionados sin medir geometría.
- `scripts/inicio.js` y `styles/inicio.css`: introducción con el fondo animado, zoom hacia afuera y cursor parpadeante antes de revelar el contenido.

Los archivos JavaScript se cargan como scripts clásicos; las secciones consultan directamente su propio DOM. El orden de las hojas conserva la cascada necesaria.

El canvas decorativo limita el ancho interno a 1280 px y usa 20 fps en móvil y 30 en escritorio. Las luces, partículas, ilustraciones y la escritura de código vuelven a animarse; al ocultar la pestaña se pausan y se respeta movimiento reducido. Las animaciones originales de la portada comienzan después de una introducción mínima de 1,25 segundos, sincronizada con la carga de página y fuentes, con salida de seguridad a los 8 segundos. Se mantienen la fuente WOFF2 precargada y el subtítulo sin mediciones de ancho.

Las pruebas de estos cambios se ejecutan con `node --test frontend/home/scripts/fondo.test.cjs frontend/home/scripts/codigo-fondo.test.cjs`.

La portada precarga las dos fuentes locales. Chakra Petch se sirve en WOFF2 (sin quitar caracteres) y bloquea brevemente el texto mientras carga para evitar mostrar otra tipografía. El subtítulo se revela con `clip-path`, sin medir `scrollWidth` ni animar su ancho.

Todas las secciones se renderizan desde el inicio, sin `content-visibility: auto`. Las imágenes se solicitan sin carga diferida y la introducción espera también a su decodificación, además de la página y las fuentes. Una imagen fallida no bloquea la entrada; se conserva la salida de seguridad de 8 segundos.

Las cinco secciones son `#home`, `#skills`, `#projects`, `#experience` y `#contact`, en ese orden. Inicio reúne nombre, especialidad, descripción, formación, acciones, enlaces sociales y fotografía. Se conserva `#about` como ancla interna en la presentación. Cada una tiene su entrada en el menú, su título y el ambiente de fondo correspondiente. Solo la portada ocupa al menos la altura visible (`100dvh`, con alternativa `100vh`); Tecnologías, Proyectos, Experiencia y Contacto se ajustan a su contenido para evitar espacios vacíos. Comparten un ancho máximo de 1200 px y crecen sin recortar el contenido al abrir los desplegables.

Las primeras cuatro incluyen una flecha hacia el siguiente apartado. Son enlaces nativos accesibles con teclado que funcionan sin JavaScript, con desplazamiento suave salvo si se prefiere movimiento reducido. Se colocan después del contenido, sin superponerlo. Permanecen visibles en móvil y se pausan fuera de pantalla. Las secciones tienen `scroll-margin-top: 0` para encuadrarlas desde su borde superior sin dejar asomar la anterior. El espacio superior del contenido protege el menú fijo.

La navegación detecta la sección cerca de la parte superior de la ventana y marca Contacto al llegar al final. Cuando se elige un destino desde el menú o una flecha, este permanece activo hasta otra interacción. El desplazamiento manual sigue siendo libre, sin ajuste automático a secciones.

Las secciones se revelan una sola vez al intersectar la ventana, independientemente de su altura. Las tarjetas de Experiencia, los grupos de tecnologías tienen entradas breves; la presentación conserva la entrada del nombre y del subtítulo.

La iluminación ambiental del fondo cambia con `body[data-section]`, igual que las estelas. Los dos colores del halo se interpolan en 900 ms y cambian directamente si se prefiere movimiento reducido.

El código decorativo del fondo está activo: `scripts/codigo-fondo.js` escribe y renueva los fragmentos de su capa.

El efecto de holograma está activo mediante `shared/hologram.js` y su observador de tarjetas.

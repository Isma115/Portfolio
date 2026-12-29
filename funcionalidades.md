# Funcionalidades

## Vista Proyectos: carrusel

- «Hablemos del proyecto» abre Gmail en una pestaña nueva con destinatario y asunto del proyecto predefinidos.

- region Componente Home | Seccion | Proyectos
- region Componente Home | Estilos | Carrusel de proyectos
- region Estilos compartidos: identidad cyberpunk
- Ancho máximo de 1200 px compartido con las demás secciones, con portadas, iconos y títulos compactos en las tarjetas de proyectos.
- region Componente Home | Funcionalidad | Carrusel de proyectos
- region Componente Home | Estilos | Seleccion de proyectos
- region Componente Home | Funcionalidad | Seleccion de proyectos
- Las tarjetas crecen con su descripción al seleccionarlas, sin reservar espacio vacío mientras están cerradas.
- Selección exclusiva por clic o teclado: muestra la descripción y la luz del proyecto elegido, y atenúa los otros dos al 50 %. Un segundo clic cierra la selección. Funciona también en móvil y conserva la acción de los enlaces externos.
- Carrusel desplazable para Noduvia, Trazuvia y Ada, con descripciones y enlaces existentes. Sin JavaScript se muestran todas las tarjetas. Fondos SVG estáticos propios: agentes y fábrica de software, interfaces y diagramas de flujo, y circuitos con voz, respectivamente.

## Vista Home: Inicio y Sobre mí

Nombre, especialidad, descripción, formación, acciones, enlaces sociales y fotografía en una única presentación compacta. Se mantiene el ancla interna `#about`, la entrada original del nombre y una sola flecha hacia Tecnologías y herramientas.

- region Componente Home | Seccion | Presentacion unificada
- region Componente Home | Estilos | Inicio y Sobre mi compactos
- region Componente Home | Estilos | Hero central con nombre y subtitulo

## Vista Home: Tecnologías y herramientas

Sección `#skills` con nombres e iconos. Herramientas en «Ver todas las herramientas», accesible con teclado y sin JavaScript.

- region Componente Home | Seccion | Tecnologias y herramientas compactas
- region Componente Home | Estilos | Tecnologias ampliadas
- region Componente Home | Funcionalidad | Entrada escalonada de componentes

## Vista Home: Experiencia

Sección `#experience` con dos tarjetas que muestran empresa, puesto, fechas y resumen. La tarjeta elegida se amplía dentro de la sección y revela sus aportaciones por bloques. La otra se compacta para poder cambiar entre empleos.

- region Componente Home | Seccion | Experiencia
- region Componente Home | Estilos | Experiencia
- region Componente Home | Funcionalidad | Entrada escalonada de componentes
- region Componente Home | Funcionalidad | Fichas de experiencia
- region Componente Home | Funcionalidad | Navegacion por rueda y gestos

## Vista Home: Contacto

Última sección independiente, `#contact`, con correo, LinkedIn y GitHub bajo su propio título.

- region Componente Home | Seccion | Contacto compacto
- region Componente Home | Estilos | Contacto compacto

## Vista Home: navegación y flechas

Cinco apartados: Inicio y Sobre mí juntos, Tecnologías, Proyectos, Experiencia y Contacto. Todos tienen un ancho máximo de 1200 px. Solo Inicio mantiene una altura mínima igual a la pantalla visible; los demás apartados se ajustan al contenido para evitar espacios vacíos. Las primeras cuatro secciones tienen flechas nativas accesibles para avanzar, visibles también en móvil y funcionales sin JavaScript. El menú y las flechas llevan al inicio de cada apartado. El desplazamiento manual es libre. El menú marca el destino elegido y vuelve a seguir el desplazamiento al interactuar manualmente.

- region Componente Home | Estilos | Secciones con altura ajustada
- region Componente Home | Estilos | Flechas entre secciones compactas
- region Componente Home | Funcionalidad | Estado inicial de navegacion
- region Componente Home | Funcionalidad | Menu hamburguesa y navegacion
- region Componente Home | Funcionalidad | Ocultar menu superpuesto al contenido
- region Componente Home | Funcionalidad | Animacion de secciones al hacer scroll
- region Componente Home | Funcionalidad | Pausa de secciones fuera de pantalla
- region Tests Home | Navegacion | Secciones independientes compactas

## Inicio de la web en Windows

- region Inicio web: abrir la pagina principal (`abrir-web.bat`)

## Vista Home: fragmentos de código de fondo

- Escritura por letras, cambio de fragmento y fundido recuperados, con posiciones relativas sin medir el layout.

- region Componente Home | Codigo de Componente | Fragmentos de codigo de fondo
- region Componente Home | Estilos | Fragmentos de codigo de fondo
- region Componente Home | Funcionalidad | Escritura de codigo de fondo

## Vista Home: dibujos de fondo por sección

- Movimiento de luces, partículas e ilustraciones recuperado; canvas limitado a 1280 px y pausado solo al ocultar la pestaña o reducir movimiento.

- region Componente Home | Codigo de Componente | Atmosfera por seccion
- region Componente Home | Estilos | Atmosfera por seccion
- region Componente Home | Estilos | Ilustraciones de trazo por seccion
- El dibujo de Proyectos se reutiliza en las portadas de los iconos desde `frontend/home/assets/projects-background.svg`, con estilos en `frontend/shared/cyberpunk.css`.

## Vista Home: introducción de carga

- region Componente Home | Funcionalidad | Inicio de la introduccion
- region Componente Home | Codigo de Componente | Introduccion de carga
- region Componente Home | Estilos | Introduccion de carga
- region Componente Home | Funcionalidad | Introduccion de carga
- Fondo animado con zoom hacia afuera y un cursor parpadeante durante al menos 1,25 segundos, mientras se cargan la página, las fuentes y las imágenes de todas las secciones detrás. Se espera a la decodificación de las imágenes y las secciones se renderizan desde el inicio. El contenido aparece después; salida de seguridad a los 8 segundos y sin bloqueo si JavaScript está desactivado.

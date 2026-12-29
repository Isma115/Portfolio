# Experiencia, tecnologías y contacto

Estos contenidos se muestran en secciones independientes. `#skills` presenta las tecnologías agrupadas en Frontend y móvil, Backend y servicios e IA y datos, con iconos y nombres siempre visibles. «Ver todas las herramientas» muestra las herramientas de desarrollo, despliegue, IA y productividad. Su flecha lleva a Proyectos.

`#experience` muestra los dos empleos en paralelo en escritorio y apilados en móvil. Al seleccionar una tarjeta, gana espacio y revela sus aportaciones por bloques. La otra empresa queda disponible para cambiar de ficha. Pulsar de nuevo la tarjeta abierta o usar Escape devuelve la vista comparativa. La preferencia de movimiento reducido desactiva la transición.

El desplegable de herramientas usa `details` y `summary` y funciona con ratón, teclado y sin JavaScript. `#contact` es la última sección y ofrece correo, LinkedIn y GitHub en una franja adaptable bajo su propio título.

En `index.html` están las regiones `Componente Home | Seccion | Tecnologias y herramientas compactas`, `Experiencia` y `Contacto compacto`. Sus estilos están en `styles/perfil.css`.

La navegación se verifica con `node --test frontend/home/home.navigation.test.cjs`. La entrada de contenido más alto que la ventana se verifica en `frontend/home/scripts/secciones.test.cjs`.

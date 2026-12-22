# Experiencia, tecnologías y contacto

Estos contenidos se muestran en secciones independientes. `#skills` presenta las tecnologías agrupadas en Frontend y móvil, Backend y servicios e IA y datos, con iconos y nombres siempre visibles. «Ver todas las herramientas» muestra las herramientas de desarrollo, despliegue, IA y productividad. Su flecha lleva a Proyectos.

`#experience` muestra empresa, puesto, fechas y dos aportaciones breves por empleo. «Ver detalles» abre las descripciones completas conservadas. Su flecha lleva a Contacto.

Los tres desplegables usan `details` y `summary`: funcionan con ratón, teclado y sin JavaScript. `#contact` es la última sección y ofrece correo, LinkedIn y GitHub en una franja adaptable bajo su propio título.

Regiones de `index.html`: `Componente Home | Seccion | Tecnologias y herramientas compactas`, `Experiencia resumida` y `Contacto compacto`. Los estilos específicos están en `Componente Home | Estilos | Experiencia y tecnologias compactas` y `Contacto compacto` de `styles/perfil.css`.

La navegación se verifica con `node --test frontend/home/home.navigation.test.cjs`. La entrada de contenido más alto que la ventana se verifica en `frontend/home/scripts/secciones.test.cjs`.

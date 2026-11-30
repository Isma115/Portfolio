// region Componente Home | Funcionalidad | Carrusel de proyectos
const projectsCarousel = document.querySelector(".projects-carousel");
if (projectsCarousel) {
  projectsCarousel.classList.add("is-enhanced");

  const projectsTrack = projectsCarousel.querySelector(".projects-track");
  projectsTrack?.addEventListener("wheel", (event) => {
    if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

    event.preventDefault();
    const multiplier = event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? window.innerHeight
        : 1;
    window.scrollBy({ top: event.deltaY * multiplier, behavior: "instant" });
  }, { passive: false });
}
// endregion

// region Componente Home | Funcionalidad | Seleccion de proyectos
const selectableProjects = projectsCarousel?.querySelectorAll(".project-preview") ?? [];
if (selectableProjects.length) projectsCarousel.classList.add("is-selectable");
function selectProject(selected) {
  selectableProjects.forEach((project) => {
    const active = project === selected;
    project.classList.toggle("is-selected", active);
    const button = project.querySelector(".project-preview__toggle");
    button.setAttribute("aria-expanded", String(active));
    button.firstElementChild.textContent = active ? "Ocultar descripción" : "Ver descripción";
  });
}

selectableProjects.forEach((card) => {
  const toggle = card.querySelector(".project-preview__toggle");
  toggle.hidden = false;
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    selectProject(card.classList.contains("is-selected") ? null : card);
  });
});

// Un clic fuera de los proyectos o salir de la sección los deselecciona.
if (selectableProjects.length) {
  document.addEventListener("click", (event) => {
    if (event.target.closest?.(".project-preview")) return;
    selectProject(null);
  });
  const projectsSection = document.querySelector("#projects");
  if (projectsSection && typeof IntersectionObserver !== "undefined") {
    new IntersectionObserver((entries) => {
      if (entries.some((entry) => !entry.isIntersecting)) selectProject(null);
    }).observe(projectsSection);
  }
}
// endregion

// region Componente Home | Funcionalidad | Descripcion palabra por palabra
// Cada palabra recibe su indice para escalonar el fade in una vez abierta la tarjeta.
if (typeof document.createElement === "function") {
  selectableProjects.forEach((card) => {
    const description = card.querySelector(".project-preview__description");
    if (!description || typeof description.textContent !== "string") return;
    const words = description.textContent.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    description.setAttribute("aria-label", words.join(" "));
    description.textContent = "";
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "project-preview__word";
      span.setAttribute("aria-hidden", "true");
      span.style.setProperty("--word-index", String(index));
      span.textContent = word;
      description.append(span, index < words.length - 1 ? " " : "");
    });
  });
}
// endregion

// region Componente Home | Funcionalidad | Expansion independiente de proyectos
if (typeof ResizeObserver !== "undefined") {
  document.querySelectorAll(".project-slot").forEach((slot) => {
    const card = slot.querySelector(".project-preview");
    const reveal = card.querySelector(".project-preview__reveal");
    const anchor = () => {
      // Reserva la altura completa para que la tarjeta no invada el título ni la flecha.
      const expandedHeight = card.offsetHeight - reveal.offsetHeight + reveal.firstElementChild.scrollHeight;
      slot.style.setProperty("--project-expanded-height", `${expandedHeight}px`);
      slot.classList.add("is-anchored");
    };
    const observer = new ResizeObserver(anchor);
    observer.observe(card);
    anchor();
  });
}
// endregion

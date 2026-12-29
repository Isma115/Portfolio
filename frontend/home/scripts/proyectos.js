// region Componente Home | Funcionalidad | Carrusel de proyectos
const projectsCarousel = document.querySelector(".projects-carousel");
if (projectsCarousel) {
  projectsCarousel.classList.add("is-enhanced");
}
// endregion

// region Componente Home | Funcionalidad | Seleccion de proyectos
const selectableProjects = projectsCarousel?.querySelectorAll(".project-preview") ?? [];
if (selectableProjects.length) projectsCarousel.classList.add("is-selectable");
function selectProject(selected) {
  if (!selected && ![...selectableProjects].some(card => card.classList.contains("is-selected"))) return;
  const animate = globalThis.matchMedia?.("(min-width: 651px) and (prefers-reduced-motion: no-preference)").matches;
  const cards = animate ? [...selectableProjects] : [];
  const before = cards.map(card => card.getBoundingClientRect());

  selectableProjects.forEach((project) => {
    const active = project === selected;
    project.classList.toggle("is-selected", active);
    const button = project.querySelector(".project-preview__toggle");
    button.setAttribute("aria-expanded", String(active));
    button.firstElementChild.textContent = active ? "Ocultar descripción" : "Ver descripción";
  });

  cards.forEach(card => {
    for (const animation of card.parentElement.getAnimations({ subtree: true })) {
      if (animation.id === "project-move") animation.cancel();
    }
  });
  const after = cards.map(card => card.getBoundingClientRect());
  cards.forEach((card, index) => {
    const from = before[index];
    const to = after[index];
    if (!to.width || !to.height) return;
    const timing = { id: "project-move", duration: 950, easing: "cubic-bezier(0.35, 0, 0.15, 1)" };
    // Mantener la cuadrícula estable mientras cambia el tamaño real de la tarjeta.
    card.parentElement.animate({ height: [`${to.height}px`, `${to.height}px`] }, timing);
    card.animate([
      { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`, width: `${from.width}px`, height: `${from.height}px` },
      { transform: "none", width: `${to.width}px`, height: `${to.height}px` }
    ], timing);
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

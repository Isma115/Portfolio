// region Componente Home | Funcionalidad | Estado inicial de navegacion
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

// endregion

// region Componente Home | Funcionalidad | Menu hamburguesa y navegacion
const menuToggle = document.querySelector(".menu-toggle");
const menuButtons = Array.from(document.querySelectorAll(".top-menu__item"));
const sections = Array.from(document.querySelectorAll(".portfolio-container > section"));
function closeMenu() {
  document.body.classList.remove("is-menu-open");
  menuToggle.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
}

menuToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("is-menu-open");
  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

let transitioning = false;

function sectionBands(edges, side) {
  const x = edge => `${side > 0 ? 100 - edge : edge}%`;
  const points = edges.flatMap((edge, index) => {
    const top = index === 0 ? "-20px" : `${index * 20}%`;
    const bottom = index === edges.length - 1 ? "calc(100% + 20px)" : `${(index + 1) * 20}%`;
    return [`${x(edge)} ${top}`, `${x(edge)} ${bottom}`];
  });
  return `polygon(${x(-12)} -20px, ${points.join(", ")}, ${x(-12)} calc(100% + 20px))`;
}

function animateSectionContent(section, direction, entering = true) {
  const parts = section.querySelectorAll(".hero-center > *, .section-content > *");
  return Array.from(parts, (part, index) => {
    const side = direction * (index % 2 ? -1 : 1) * (entering ? 1 : -1);
    const titleGlow = part.matches("h1, h2, .projects-header") ? {
      filter: `drop-shadow(${side * 3}px 0 #00ffff) drop-shadow(${-side * 3}px 0 #ff006e)`
    } : {};
    return part.animate([
      { clipPath: sectionBands([-12, -12, -12, -12, -12], side), translate: `${side * 32}px`, opacity: 0 },
      { offset: .24, clipPath: sectionBands([41, 12, 56, 22, 32], side), translate: `${side * 13}px`, opacity: .94, ...titleGlow },
      { offset: .58, clipPath: sectionBands([96, 68, 109, 80, 105], side), translate: `${side * -5}px` },
      { clipPath: sectionBands([112, 112, 112, 112, 112], side), translate: "0px", opacity: 1 }
    ], {
      direction: entering ? "normal" : "reverse",
      duration: entering ? 390 : 230,
      delay: entering ? index * 42 : (parts.length - 1 - index) * 24,
      easing: entering ? "cubic-bezier(.22, .72, .24, 1)" : "cubic-bezier(.42, 0, .66, 1)",
      fill: entering ? "backwards" : "both"
    });
  });
}

function sectionFromHash() {
  return sections.find(section => section.id === location.hash.slice(1)) || sections[0];
}

async function showSection() {
  closeMenu();
  if (transitioning) return;
  const current = sections.find(section => section.id === document.body.dataset.section);
  let selected = sectionFromHash();
  if (current === selected) return;

  const motion = current && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const currentIndex = sections.indexOf(current);
  if (motion) {
    transitioning = true;
    const outgoing = animateSectionContent(current, sections.indexOf(selected) >= currentIndex ? 1 : -1, false);
    await Promise.allSettled(outgoing.map(animation => animation.finished));
    outgoing.forEach(animation => animation.cancel());
    selected = sectionFromHash();
  }

  sections.forEach(section => { section.hidden = section !== selected; });
  document.body.dataset.section = selected.id;
  document.body.classList.toggle("is-home-active", selected.id === "home");
  menuButtons.forEach(button => {
    const active = button.dataset.section === selected.id;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "location");
    else button.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "instant" });

  if (!motion) return;
  const incoming = animateSectionContent(selected, sections.indexOf(selected) >= currentIndex ? 1 : -1);
  await Promise.allSettled(incoming.map(animation => animation.finished));
  transitioning = false;
  if (sectionFromHash() !== selected) showSection();
}

menuButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (location.hash === "#" + button.dataset.section) showSection();
    else location.hash = button.dataset.section;
  });
});

document.addEventListener("click", event => {
  if (!event.target.closest(".portfolio-top-menu, .menu-toggle")) closeMenu();
});
window.addEventListener("hashchange", showSection);
showSection();
// endregion

// region Componente Home | Funcionalidad | Fichas de experiencia
const experienceCards = Array.from(document.querySelectorAll(".experience-template > .experience-card"), card => ({
  card,
  cover: card.querySelector(".experience-card__cover"),
  details: card.querySelector(".experience-card__details"),
}));

let experienceResizeTimer;
function selectExperienceCard(selected) {
  const previous = experienceCards.find(entry => !entry.details.hidden) ?? null;
  const template = experienceCards[0]?.card?.parentElement;
  clearTimeout(experienceResizeTimer);
  template?.classList?.remove?.("is-resizing");
  if (previous !== selected && template?.classList?.add && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const duration = (typeof getComputedStyle === "function" ? Number.parseInt(getComputedStyle(template).getPropertyValue("--experience-resize-duration"), 10) : NaN) || 720;
    template.classList.add("is-resizing");
    experienceResizeTimer = setTimeout(() => template.classList.remove("is-resizing"), duration);
  }
  for (const entry of experienceCards) {
    const active = entry === selected;
    entry.card.classList.toggle("is-selected", active);
    entry.cover.setAttribute("aria-expanded", String(active));
    entry.details.hidden = !active;
    if (active) entry.details.scrollTop = 0;
  }
}

for (const entry of experienceCards) {
  entry.cover.addEventListener("click", () => {
    selectExperienceCard(entry.details.hidden ? entry : null);
  });
}

document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !event.target.closest?.(".experience-template")) return;
  const selected = experienceCards.find(entry => !entry.details.hidden);
  if (!selected) return;
  selectExperienceCard(null);
  selected.cover.focus({ preventScroll: true });
});
// endregion

function atSectionEdge(direction) {
  return direction < 0 ? window.scrollY <= 1 :
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
}

function stepSection(direction) {
  const index = sections.findIndex(section => !section.hidden);
  const next = sections[index + direction];
  if (!next || document.body.classList.contains("is-menu-open")) return;
  history.replaceState(null, "", "#" + next.id);
  showSection();
}

// region Componente Home | Funcionalidad | Navegacion por rueda y gestos
function isScrollableExperienceDetails(target) {
  const details = target?.closest?.(".experience-card__details");
  return details && details.scrollHeight > details.clientHeight;
}

// Agrupa la inercia del trackpad para que cada gesto cambie una sola pantalla.
let wheelDistance = 0;
let wheelLocked = false;
let wheelEnd;
window.addEventListener("wheel", event => {
  if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
      document.body.classList.contains("is-menu-open") || isScrollableExperienceDetails(event.target)) return;
  clearTimeout(wheelEnd);
  wheelEnd = setTimeout(() => {
    wheelDistance = 0;
    wheelLocked = false;
  }, 220);
  const direction = Math.sign(event.deltaY);
  if (!wheelLocked && !atSectionEdge(direction)) return;
  event.preventDefault();
  if (wheelLocked) return;
  wheelDistance += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
  if (Math.abs(wheelDistance) >= 40) {
    wheelLocked = true;
    stepSection(direction);
  }
}, { passive: false, capture: true });

let swipe;
window.addEventListener("touchstart", event => {
  swipe = event.touches.length === 1 && !isScrollableExperienceDetails(event.target) ? {
    start: event.touches[0], top: atSectionEdge(-1), bottom: atSectionEdge(1)
  } : null;
}, { passive: true });

window.addEventListener("touchend", event => {
  if (!swipe || event.touches.length) return;
  const end = event.changedTouches[0];
  const dy = swipe.start.clientY - end.clientY;
  if (Math.abs(dy) > 55 && Math.abs(dy) > Math.abs(swipe.start.clientX - end.clientX) &&
      (dy > 0 ? swipe.bottom : swipe.top)) stepSection(Math.sign(dy));
  swipe = null;
});
// endregion

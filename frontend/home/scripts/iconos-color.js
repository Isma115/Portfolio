// region Componente Home | Funcionalidad | Iconos de tecnologias a color al pasar el cursor
// Cada icono tiene una copia con los colores de su marca en ../shared/icons/color/.
document.querySelectorAll(".skills-list li .skill-icon").forEach((icon) => {
  const mono = icon.getAttribute("src");
  if (!mono.endsWith(".svg")) return; // Hermes es PNG y no tiene version de color
  const color = mono.replace("/icons/", "/icons/color/") + "?v=3";
  new Image().src = color; // precarga para que el cambio sea instantaneo
  const item = icon.closest("li");
  item.addEventListener("mouseenter", () => { icon.src = color; });
  item.addEventListener("mouseleave", () => { icon.src = mono; });
});
// endregion

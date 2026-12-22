// region Tests Home | Navegacion | Secciones independientes compactas
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(`${__dirname}/home.js`, "utf8");
const start = source.indexOf("function updateActiveMenu()");
const end = source.indexOf("let activeMenuFrame", start);
const sections = [
  { id: "home", offsetTop: 0, dataset: {} },
  { id: "skills", offsetTop: 650, dataset: {} },
  { id: "projects", offsetTop: 1050, dataset: {} },
  { id: "experience", offsetTop: 1620, dataset: {} },
  { id: "contact", offsetTop: 2270, dataset: {} },
];
const menuButtons = sections.map(({ id }) => ({
  dataset: { section: id },
  active: false,
  classList: { toggle(_, active) { menuButtons.find(button => button.dataset.section === id).active = active; } },
  setAttribute(name, value) { this[name] = value; },
  removeAttribute(name) { delete this[name]; },
}));
const document = {
  documentElement: { scrollHeight: 2520 },
  body: { dataset: {}, classList: { toggle() {} } },
};
const window = { scrollY: 0, innerHeight: 900, performance: { now: () => 1000 } };
const context = vm.createContext({ sections, menuButtons, document, window, homeLayoutLockUntil: 0, requestedMenuSection: null });
vm.runInContext(source.slice(start, end), context);
function check(scroll, id, theme = id) {
  window.scrollY = scroll;
  vm.runInContext("updateActiveMenu()", context);
  assert.equal(document.body.dataset.section, theme);
  assert.deepEqual(menuButtons.filter(button => button.active).map(button => button.dataset.section), [id]);
  assert.deepEqual(menuButtons.filter(button => button["aria-current"] === "location").map(button => button.dataset.section), [id]);
}
check(0, "home");
check(600, "skills");
check(1000, "projects");
check(1600, "experience");
check(1620, "contact"); // The compact final section cannot reach the top of the viewport.
context.requestedMenuSection = "experience";
check(1620, "experience"); // Clicking Experience must work even when Contact is also fully visible.
context.requestedMenuSection = null;
document.documentElement.scrollHeight = 3500; // Opening details extends Experience.
sections[4].offsetTop = 3250;
check(1850, "experience");
check(2600, "contact");
window.innerHeight = 600;
check(2600, "experience");
console.log("Navigation: five sections, current link, chosen destination, expandable content and compact Contact passed.");
// endregion

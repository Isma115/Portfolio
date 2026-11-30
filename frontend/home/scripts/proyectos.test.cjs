const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(`${__dirname}/proyectos.js`, "utf8");
const classes = new Set();
const scrolls = [];
let wheel;
const carousel = {
  querySelectorAll: () => [],
  classList: { add: name => classes.add(name) },
  querySelector: () => ({ addEventListener: (name, callback, options) => {
    assert.equal(name, "wheel");
    assert.equal(options.passive, false);
    wheel = callback;
  } }),
};
vm.runInNewContext(source, {
  document: { querySelector: () => carousel },
  window: { innerHeight: 900, scrollBy: options => scrolls.push(options.top) },
  WheelEvent: { DOM_DELTA_LINE: 1, DOM_DELTA_PAGE: 2 },
});
assert.ok(classes.has("is-enhanced"));
let prevented = 0;
const event = { deltaX: 0, deltaY: 2, deltaMode: 0, preventDefault: () => prevented++ };
wheel(event);
wheel({ ...event, deltaMode: 1 });
wheel({ ...event, deltaMode: 2 });
assert.deepEqual(scrolls, [2, 32, 1800]);
assert.equal(prevented, 3);
wheel({ ...event, ctrlKey: true });
wheel({ ...event, deltaX: 10 });
assert.equal(scrolls.length, 3, "Zoom and horizontal gestures must retain native behavior");
assert.equal(prevented, 3);
vm.runInNewContext(source, { document: { querySelector: () => null } });
console.log("Project carousel initialization, wheel units and native gestures passed.");

// region Tests Home | Expansion independiente de proyectos
const reveal = { offsetHeight: 0, firstElementChild: { scrollHeight: 180 } };
const card = { offsetHeight: 300, querySelector: () => reveal };
let height;
let resize;
let anchored = false;
const slot = {
  querySelector: () => card,
  style: { setProperty: (name, value) => {
    assert.equal(name, "--project-expanded-height");
    height = value;
  } },
  classList: { add: name => { assert.equal(name, "is-anchored"); anchored = true; } },
};
vm.runInNewContext(source, {
  document: { querySelector: () => null, querySelectorAll: () => [slot] },
  ResizeObserver: class {
    constructor(callback) { resize = callback; }
    observe(target) { assert.equal(target, card); }
  },
});
assert.ok(anchored);
assert.equal(height, "480px", "Reserve the full description height before hovering to protect the section arrow");
card.offsetHeight = 480;
reveal.offsetHeight = 180;
resize();
assert.equal(height, "480px", "Expanding one card must not change its reserved space");
card.offsetHeight = 540;
reveal.offsetHeight = 200;
reveal.firstElementChild.scrollHeight = 200;
resize();
assert.equal(height, "540px", "The reserved space must adapt to wrapping and viewport changes");
card.offsetHeight = 340;
reveal.offsetHeight = 0;
resize();
assert.equal(height, "540px");
console.log("Independent project expansion: stable slot, responsive sizing and collapse passed.");
// endregion

// region Tests Home | Seleccion de proyectos
const projects = Array.from({ length: 3 }, () => {
  const state = new Set();
  const button = {
    hidden: true, firstElementChild: { textContent: "Ver descripción" },
    setAttribute: (name, value) => { assert.equal(name, "aria-expanded"); button.expanded = value; },
  };
  return {
    button,
    classList: {
      contains: name => state.has(name),
      toggle: (name, active) => active ? state.add(name) : state.delete(name),
    },
    querySelector: () => button,
    addEventListener: (name, callback) => { assert.equal(name, "click"); button.click = callback; },
  };
});
const selectionClasses = new Set();
let outsideClick;
let sectionObserved;
vm.runInNewContext(source, {
  IntersectionObserver: class { constructor(callback) { sectionObserved = callback; } observe() {} },
  document: {
    addEventListener: (name, callback) => { assert.equal(name, "click"); outsideClick = callback; },
    querySelector: () => ({
      classList: { add: name => selectionClasses.add(name) },
      querySelector: () => null,
      querySelectorAll: () => projects,
    }),
  },
});
assert.ok(selectionClasses.has("is-selectable"));
assert.ok(projects.every(project => !project.button.hidden));
const click = { target: { closest: () => null } };
projects[0].button.click(click);
assert.deepEqual(projects.map(project => project.button.expanded), ["true", "false", "false"]);
assert.equal(projects[0].button.firstElementChild.textContent, "Ocultar descripción");
projects[1].button.click(click);
assert.deepEqual(projects.map(project => project.button.expanded), ["false", "true", "false"]);
projects[2].button.click({ target: { closest: () => ({}) } });
assert.equal(projects[1].button.expanded, "true", "External links must not change the selected project");
projects[1].button.click(click);
assert.ok(projects.every(project => project.button.expanded === "false"));
assert.ok(projects.every(project => !project.classList.contains("is-selected")));
projects[0].button.click(click);
assert.equal(projects[0].button.expanded, "true");
outsideClick({ target: { closest: () => ({}) } });
assert.equal(projects[0].button.expanded, "true", "Clicks inside a project must keep it selected");
outsideClick({ target: { closest: () => null } });
assert.ok(projects.every(project => project.button.expanded === "false"), "Clicking elsewhere must deselect");
projects[2].button.click(click);
sectionObserved([{ isIntersecting: true }]);
assert.equal(projects[2].button.expanded, "true");
sectionObserved([{ isIntersecting: false }]);
assert.ok(projects.every(project => project.button.expanded === "false"), "Leaving the section must deselect");
console.log("Project selection: exclusive selection, closing, accessible state and external links passed.");
// endregion

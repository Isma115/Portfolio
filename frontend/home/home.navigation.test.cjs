const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(`${__dirname}/home.js`, "utf8");

test("the directional glitch shows the latest hash and respects reduced motion", async () => {
  const handlers = {};
  const animations = [];
  const classList = { toggle() {}, remove() {} };
  const menuToggle = { classList, addEventListener() {}, setAttribute() {} };
  const parts = ["heading", "content"].map(kind => ({
    matches: () => kind === "heading",
    animate(frames, options) {
      const { promise, resolve } = Promise.withResolvers();
      const animation = { frames, options, finished: promise, finish: resolve, cancel() {} };
      animations.push(animation);
      return animation;
    },
  }));
  const sections = ["home", "skills", "projects", "experience", "contact"].map(id => ({
    id,
    querySelectorAll: () => parts,
  }));
  const menuButtons = sections.map(({ id }) => ({
    ...menuToggle,
    dataset: { section: id },
    setAttribute(name, value) { this[name] = value; },
    removeAttribute(name) { delete this[name]; },
  }));
  const body = { dataset: {}, classList };
  const location = { hash: "#home" };
  const motion = { matches: false };
  const experience = Array.from({ length: 2 }, () => {
    const cover = {
      addEventListener(type, handler) { this[type] = handler; },
      setAttribute(name, value) { this[name] = value; },
      focus() { this.focused = true; },
    };
    const details = { hidden: true, scrollHeight: 480, clientHeight: 320 };
    return { cover, details, classList, querySelector: selector => selector === ".experience-card__cover" ? cover : details };
  });
  vm.runInNewContext(source, {
    document: {
      body,
      documentElement: { scrollHeight: 600 },
      querySelector: () => menuToggle,
      querySelectorAll(selector) {
        if (selector === ".top-menu__item") return menuButtons;
        if (selector === ".experience-template > .experience-card") return experience;
        return sections;
      },
      addEventListener: (type, handler) => { handlers[type] = handler; },
    },
    window: {
      history: {},
      innerHeight: 600,
      scrollY: 0,
      scrollTo() {},
      addEventListener: (type, handler) => { handlers[type] = handler; },
    },
    location,
    setTimeout: () => 0,
    clearTimeout() {},
    matchMedia: () => motion,
  });

  function navigate(id) {
    location.hash = `#${id}`;
    return handlers.hashchange();
  }

  function visible(id) {
    assert.equal(body.dataset.section, id);
    assert.deepEqual(sections.filter(section => !section.hidden).map(section => section.id), [id]);
    assert.deepEqual(menuButtons.filter(button => button["aria-current"] === "location")
      .map(button => button.dataset.section), [id]);
  }

  async function finishPhase() {
    animations.slice(-parts.length).forEach(animation => animation.finish());
    await new Promise(setImmediate);
  }

  visible("home");
  assert.equal(animations.length, 0);
  navigate("skills");
  assert.equal(animations[0].options.direction, "reverse");
  assert.equal(animations[0].frames[0].translate, "-32px");
  await navigate("experience");
  visible("home");
  await finishPhase();
  visible("experience");
  assert.equal(animations[2].options.direction, "normal");
  assert.equal(animations[2].frames[0].translate, "32px");
  assert.equal(animations[3].frames[0].translate, "-32px");
  assert.notEqual(animations[2].frames[1].clipPath, animations[3].frames[1].clipPath);

  const [hidralab, myeg] = experience;
  hidralab.cover.click();
  assert.equal(hidralab.details.hidden, false);
  assert.equal(hidralab.cover["aria-expanded"], "true");
  myeg.cover.click();
  assert.equal(hidralab.details.hidden, true);
  assert.equal(myeg.details.hidden, false);
  const target = { closest: () => myeg.details };
  handlers.wheel({ target, deltaX: 0, deltaY: 60, deltaMode: 0, preventDefault: () => assert.fail("The details should scroll") });
  handlers.touchstart({ target, touches: [{ clientX: 0, clientY: 120 }] });
  handlers.touchend({ touches: [], changedTouches: [{ clientX: 0, clientY: 40 }] });
  assert.equal(location.hash, "#experience");

  handlers.keydown({ key: "Escape", target });
  assert.equal(myeg.details.hidden, true);
  assert.equal(myeg.cover.focused, true);

  await navigate("projects");
  await finishPhase();
  assert.equal(animations[4].frames[0].translate, "32px");
  await finishPhase();
  visible("projects");
  assert.equal(animations[6].frames[0].translate, "-32px");
  await finishPhase();

  motion.matches = true;
  await navigate("contact");
  visible("contact");
  assert.equal(animations.length, 8);
});

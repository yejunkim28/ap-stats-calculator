// Wires one task page: tabs, the Guided / Your turn walkthrough, Practice checks.
import { createWalkthrough } from "../engine/walkthrough.js";
import { checkAnswer } from "../engine/answer.js";
import { renderKeypad } from "../keypad/keypad.js";
import { safeGet, safeSet } from "./storage.js";

const TAB_KEY = "nspire-guide:tab";
const TABS = ["guided", "turn", "practice"];
const $ = (id) => document.getElementById(id);

const checks = JSON.parse($("practice-checks").textContent);
const practicePanel = $("panel-practice");

for (const form of practicePanel.querySelectorAll(".prob__check")) {
  const i = Number(form.closest(".prob").dataset.index);
  const input = form.querySelector(".prob__input");
  const msg = form.querySelector(".prob__msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const { expected, minDecimals } = checks[i];
    const r = checkAnswer(input.value, expected, { minDecimals });
    msg.textContent = r.message;
    msg.classList.toggle("is-good", r.ok);
    msg.classList.toggle("is-bad", !r.ok);
  });
}

// Practice-only pages have no calculator panel or tabs.
if ($("panel-calc")) wireWalkthrough();

function wireWalkthrough() {
  const page = JSON.parse($("page-data").textContent);
  const screen = $("screen");
  const screenBase = screen.getAttribute("src").replace(/00\.png$/, "");
  const screenSrc = (i) => `${screenBase}${String(i).padStart(2, "0")}.png`;

  const calcPanel = $("panel-calc");
  const tabButtons = [...document.querySelectorAll('[role="tab"]')];
  const els = {
    count: $("step-count"),
    text: $("step-text"),
    msg: $("step-msg"),
    done: $("step-done"),
    nextTabLink: $("next-tab-link"),
    back: $("btn-back"),
    next: $("btn-next"),
    reset: $("btn-reset"),
  };

  let mode = "guided";
  let walk = createWalkthrough(page.steps, mode);
  const keypad = renderKeypad($("keypad"), (id) => {
    walk.press(id);
    update();
  });

  function update() {
    const v = walk.view();
    screen.src = screenSrc(v.index);
    screen.alt = v.done ? "Calculator screen with the final answer" : `Calculator screen before step ${v.index + 1}`;
    if (!v.done && v.index + 1 <= v.total) new Image().src = screenSrc(v.index + 1);

    els.count.textContent = v.done ? `Done · ${v.total} steps` : `Step ${v.index + 1} of ${v.total}`;
    els.text.textContent = v.text;
    els.text.hidden = v.done;
    els.msg.textContent = v.message;
    els.msg.classList.toggle("is-good", v.message === "Correct.");
    els.msg.classList.toggle("is-bad", v.message !== "" && v.message !== "Correct.");
    els.done.hidden = !v.done;
    els.back.disabled = v.index === 0;
    els.next.hidden = mode !== "guided" || v.done;
    keypad.setGlow(v.glowKey);
  }

  function selectTab(tab, { focus = false } = {}) {
    if (!TABS.includes(tab)) tab = "guided";
    safeSet(TAB_KEY, tab);
    for (const b of tabButtons) {
      const on = b.dataset.tab === tab;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    }
    const calc = tab !== "practice";
    calcPanel.hidden = !calc;
    practicePanel.hidden = calc;
    if (calc) {
      mode = tab;
      calcPanel.dataset.mode = mode;
      calcPanel.setAttribute("aria-labelledby", `tab-${mode}`);
      walk = createWalkthrough(page.steps, mode);
      els.nextTabLink.textContent = mode === "guided" ? "Now try it yourself: Your turn →" : "Practice with new numbers →";
      els.nextTabLink.dataset.tab = mode === "guided" ? "turn" : "practice";
      update();
    } else {
      keypad.setGlow(null);
    }
  }

  for (const b of tabButtons) {
    b.addEventListener("click", () => selectTab(b.dataset.tab));
    b.addEventListener("keydown", (e) => {
      const i = TABS.indexOf(b.dataset.tab);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const j = (i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
        selectTab(TABS[j], { focus: true });
      }
    });
  }

  els.nextTabLink.addEventListener("click", (e) => {
    e.preventDefault();
    selectTab(els.nextTabLink.dataset.tab);
    document.querySelector(".tabs").scrollIntoView({ block: "start", behavior: "smooth" });
  });
  els.back.addEventListener("click", () => { walk.back(); update(); });
  els.next.addEventListener("click", () => { walk.next(); update(); });
  els.reset.addEventListener("click", () => { walk.reset(); update(); });

  selectTab(safeGet(TAB_KEY, "guided"));
}

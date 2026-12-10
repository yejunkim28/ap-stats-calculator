// Renders the drawn keypad into a container. Browser only.
import { KEYS } from "./layout.js";

const AREAS = ["top", "pad", "main", "letters"];

export function renderKeypad(container, onPress) {
  const doc = container.ownerDocument;
  const root = doc.createElement("div");
  root.className = "keypad";
  const buttons = new Map();
  const blocks = {};

  for (const area of AREAS) {
    const block = doc.createElement("div");
    block.className = `keypad__${area}`;
    blocks[area] = block;
  }

  for (const key of KEYS) {
    const b = doc.createElement("button");
    b.type = "button";
    b.className = `key key--${key.area}`;
    if (/^[0-9]$/.test(key.id) || key.id === "dot" || key.id === "neg") b.classList.add("key--digit");
    if (key.id === "enter") b.classList.add("key--enter");
    b.dataset.key = key.id;
    b.textContent = key.label;
    b.setAttribute("aria-label", key.ariaLabel ?? key.label);
    b.title = key.ariaLabel ?? key.label;
    b.style.gridRow = String(key.row + 1);
    b.style.gridColumn = `${key.col + 1} / span ${key.span ?? 1}`;
    b.addEventListener("click", () => onPress(key.id));
    blocks[key.area].append(b);
    buttons.set(key.id, b);
  }

  // The touchpad sits inside the top block, between the left and right key columns.
  blocks.top.append(blocks.pad);
  root.append(blocks.top, blocks.main, blocks.letters);
  container.append(root);

  let glowing = null;
  return {
    setGlow(id) {
      if (glowing) glowing.classList.remove("key--glow");
      glowing = id ? buttons.get(id) ?? null : null;
      if (glowing) glowing.classList.add("key--glow");
    },
  };
}

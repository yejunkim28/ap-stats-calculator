const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
function answer(form, check, done = "") {
  form.onsubmit = (e) => {
    e.preventDefault();
    const r = checkNumber(form.querySelector("input").value, check), out = form.querySelector(".res");
    out.classList.toggle("ok", r.ok);
    out.replaceChildren(el("b", r.title), r.ok ? done : r.text);
    const more = form.querySelector(".show");
    if (more) more.hidden = !r.ok && !(form.tries = (form.tries ?? 0) + 1);
    if (more && r.ok) more.open = true;
  };
}
function start(root, data) {
  const $ = (s) => root.querySelector(s);
  if (data.practice) return root.querySelectorAll("form").forEach((f, i) => answer(f, data.practice[i]));
  if (!data.steps) return;
  // Keep the step after a reload. It lasts until the tab is closed. Some browsers block storage, so it may not work there.
  const saved = `step:${document.title}`;
  let at = 0;
  try { at = Number(sessionStorage.getItem(saved)) || 0; } catch {}
  if (!data.steps[at]) at = 0;
  const calc = $(".calc"), items = [...root.querySelectorAll(".s")], phone = matchMedia("(max-width:900px)");
  const keyName = (id) => KEY_NAMES[id];
  $(".device").innerHTML = CALC_SVG;
  const para = (name, ...inside) => { const p = el("p", ""); p.className = name; p.append(...inside); return p; };
  const press = (s) => {
    const p = para("press");
    if (s.press) { p.innerHTML = s.press; return p; }
    const yours = s.yours ?? [], own = yours.map(keyName).join(""), line = ["Press "];
    if (own) { const m = el(s.color ? "mark" : "b", own); if (s.color) m.className = s.color; line.push(m); }
    s.keys.slice(yours.length).map(keyName).forEach((t, i) => line.push(i || own ? ", then " : "", el("b", t), t === "▼" ? " until you reach it" : ""));
    p.append(...line, ".");
    return p;
  };
  const draw = () => {
    const s = data.steps[at], yours = s.yours ?? [], more = document.createElement("div"), next = el("button", at < data.steps.length - 1 ? "Next step" : data.check ? "Check your answer" : "What to do next");
    root.querySelector(".more")?.remove();
    items.forEach((li, i) => {
      li.classList.toggle("on", i === at);
      i === at ? li.firstChild.setAttribute("aria-current", "step") : li.firstChild.removeAttribute("aria-current");
    });
    more.className = "more";
    more.append(press(s), para("why", s.why));
    if (s.help) more.append(para("help", Object.assign(el("a", "Show me how to enter data"), { href: s.help })));
    next.type = "button"; next.id = "next";
    next.onclick = () => {
      if (at < data.steps.length - 1) { go(at + 1); root.querySelector("#next").focus({ preventScroll: true }); return; }
      $("#check").scrollIntoView();
      $("#a")?.focus({ preventScroll: true });
    };
    if (phone.matches) more.append(calc); else $("#walk").append(calc);
    more.append(Object.assign(para("next"), { id: "nav" }));
    more.lastChild.append(next);
    if (s.stuck) more.append(para("odd", el("b", "Looks different? "), s.stuck));
    items[at].append(more);
    calc.querySelectorAll("[data-key]").forEach((k) => {
      const mine = yours.includes(k.dataset.key) && (s.color || s.press), on = s.keys.includes(k.dataset.key);
      k.classList.remove("a", "b", "c", "d");
      k.classList.toggle("yours", mine);
      k.classList.toggle("now", on && !mine);
      if (mine && s.color) k.classList.add(s.color);
      if (on || mine) k.parentNode.append(k); // on top, so the next key doesn't cover its outline
    });
    calc.classList.toggle("letters", s.letters);
    const image = IMAGES[s.screen];
    if (image) $("#screen").replaceChildren(Object.assign(new Image(), { src: image, alt: SCREENS[s.screen] }));
    else $("#screen").innerHTML = s.sketch;
    $("#cap").textContent = image ? s.note ?? "" : "A sketch, not a real screen";
  };
  const go = (i) => {
    at = i; draw();
    try { sessionStorage.setItem(saved, i); } catch {}
    const r = items[i].getBoundingClientRect();
    if (phone.matches || r.top < 0 || r.bottom > innerHeight) items[i].scrollIntoView({ block: phone.matches ? "start" : "center" });
  };
  items.forEach((li, i) => { li.firstChild.onclick = () => go(i); });
  phone.addEventListener("change", draw);
  if (data.check) answer($("#check"), data.check, data.done);
  draw();
}

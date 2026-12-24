const $ = (s) => document.querySelector(s);
let at = 0;
const box = $("#screen"), draw = () => {
  const s = DATA.steps[at], last = at === DATA.steps.length - 1;
  $("#count").textContent = `Step ${at + 1} of ${DATA.steps.length}`;
  $("#do").textContent = s.do;
  $("#why").textContent = s.why;
const yours = s.yours ?? [], name = (id) => document.querySelector(`[data-key="${id}"]`).textContent;
  const bold = (t) => Object.assign(document.createElement("b"), { textContent: t });
  const rest = s.keys.slice(yours.length).map(name), line = ["Press "];
  if (yours.length) line.push(bold(yours.map(name).join("")), rest.length ? ", then " : "");
  rest.forEach((t, i) => line.push(i ? ", then " : "", bold(t), t === "▼" ? " until you reach it" : ""));
  line.push(".", yours.length ? ` Put your own number in place of ${yours.map(name).join("")}.` : "");
  $("#keys").replaceChildren(...line);
  $("#note").textContent = s.note ?? "";
  $("#stuck").hidden = !s.stuck;
  $("#stuck").open = false;
  $("#tip").textContent = s.stuck ?? "";
  document.querySelectorAll(".key").forEach((k) => {
    k.classList.toggle("now", s.keys.includes(k.dataset.key));
    k.classList.toggle("yours", yours.includes(k.dataset.key));
  });
  document.querySelectorAll("#list button").forEach((b, i) => i === at ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
  $("#back").disabled = at === 0;
  $("#next").textContent = last ? "Check your answer" : "Next";
  box.replaceChildren();
  const label = s.screen && DATA.screens[s.screen];
  if (s.screen && IMAGES[s.screen]) box.append(Object.assign(new Image(), { src: IMAGES[s.screen], alt: label }));
  else box.append(Object.assign(document.createElement("p"), { textContent: s.screen ? `Screenshot ${s.screen.split("-")[0]} goes here: ${label[0].toLowerCase() + label.slice(1)}` : "The answer is on your own calculator now." }));
};
const go = (i) => { at = Math.max(0, Math.min(DATA.steps.length - 1, i)); draw(); };
DATA.steps.forEach((s, i) => {
  const li = document.createElement("li"), b = document.createElement("button");
  b.type = "button"; b.append(Object.assign(document.createElement("span"), { textContent: s.do }));
  b.onclick = () => { go(i); if (innerWidth <= 980) $("#walk").scrollIntoView(); };
  li.append(b); $("#list").append(li);
});
$("#back").onclick = () => go(at - 1);
$("#next").onclick = () => { if (at === DATA.steps.length - 1) { $("#check").scrollIntoView(); $("#a").focus({ preventScroll: true }); } else go(at + 1); };
$("#check").onsubmit = (e) => {
  e.preventDefault();
  const r = checkAnswer($("#a").value), out = $("#res");
  out.className = r.ok ? "ok" : "";
  out.replaceChildren(Object.assign(document.createElement("b"), { textContent: r.title }), r.text);
};
draw();

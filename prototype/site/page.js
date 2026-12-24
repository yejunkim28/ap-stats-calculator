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
  let at = 0;
  const keyName = (id) => $(`[data-key="${id}"]`).textContent;
  const draw = () => {
    const s = data.steps[at], yours = s.yours ?? [];
    $("#count").textContent = `Step ${at + 1} of ${data.steps.length}`;
    $("#do").textContent = s.do;
    $("#why").textContent = s.why;
    if (s.press) $("#keys").innerHTML = s.press;
    else {
      const own = yours.map(keyName).join(""), line = ["Press "];
      if (own) line.push(el("b", own));
      s.keys.slice(yours.length).map(keyName).forEach((t, i) => line.push(i || own ? ", then " : "", el("b", t), t === "▼" ? " until you reach it" : ""));
      $("#keys").replaceChildren(...line, ".", own ? ` Put your own number in place of ${own}.` : "");
    }
    $("#help").hidden = !s.help;
    $("#note").textContent = s.note ?? "";
    $("#stuck").hidden = !s.stuck;
    $("#stuck").open = false;
    $("#tip").textContent = s.stuck ?? "";
    root.querySelectorAll(".key").forEach((k) => {
      k.classList.toggle("now", s.keys.includes(k.dataset.key));
      k.classList.toggle("yours", yours.includes(k.dataset.key));
    });
    $(".calc").classList.toggle("letters", !!$(".let .now"));
    root.querySelectorAll("#list button").forEach((b, i) => i === at ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
    $("#back").disabled = at === 0;
    $("#next").textContent = at < data.steps.length - 1 ? "Next" : data.check ? "Check your answer" : "What to do next";
    const image = IMAGES[s.screen];
    $("#screen").replaceChildren(image ? Object.assign(new Image(), { src: image, alt: SCREENS[s.screen] })
      : el("p", s.screen ? `Screenshot goes here: ${SCREENS[s.screen][0].toLowerCase() + SCREENS[s.screen].slice(1)}` : "Look at your own calculator now."));
  };
  const go = (i) => { at = i; draw(); };
  data.steps.forEach((s, i) => {
    const li = document.createElement("li"), b = document.createElement("button");
    b.type = "button";
    b.append(el("span", s.do));
    b.onclick = () => { go(i); if (innerWidth <= 980) $("#walk").scrollIntoView(); };
    li.append(b);
    $("#list").append(li);
  });
  $("#back").onclick = () => go(at - 1);
  $("#next").onclick = () => {
    if (at < data.steps.length - 1) return go(at + 1);
    $(".after").scrollIntoView();
    $("#a")?.focus({ preventScroll: true });
  };
  if (data.check) answer($("#check"), data.check, data.done);
  draw();
}

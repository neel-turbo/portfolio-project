import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
  "Multiplayer cursors": labelled cursors fly in, drag a selection box over an element,
  and the element appears inside the box as it is drawn.
*/

export const CREW = [
  { name: "React Native", bg: "#2340e6", fg: "#ffffff" },
  { name: "Kotlin", bg: "#ffb020", fg: "#141a2e" },
  { name: "Swift", bg: "#ff5c8a", fg: "#ffffff" },
  { name: "Expo", bg: "#141a2e", fg: "#ffffff" },
  { name: "ChromaDB", bg: "#00a3a3", fg: "#ffffff" },
  { name: "MCP", bg: "#ff7a1a", fg: "#141a2e" },
  { name: "Ollama", bg: "#5b6478", fg: "#ffffff" },
  { name: "TypeScript", bg: "#7a5cff", fg: "#ffffff" },
  { name: "Firebase", bg: "#e8453c", fg: "#ffffff" },
  { name: "LangGraph", bg: "#1f9d63", fg: "#ffffff" },
  { name: "Reanimated", bg: "#c13584", fg: "#ffffff" },
  { name: "Python", bg: "#99425b", fg: "#ffffff" },
  { name: "PyTorch", bg: "#ee4c2c", fg: "#ffffff" },
];

export const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let layer;
function getLayer() {
  if (layer && document.body.contains(layer)) return layer;
  layer = document.createElement("div");
  layer.className = "crew-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  return layer;
}

// document coordinates of an element
function docRect(el) {
  const r = el.getBoundingClientRect();
  return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
}

export function makeCursor(member) {
  const c = document.createElement("div");
  c.className = "crew-cursor";
  c.style.setProperty("--bg", member.bg);
  c.style.setProperty("--fg", member.fg);
  c.innerHTML =
    '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="var(--bg)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
    `<span>${member.name}</span>`;
  getLayer().appendChild(c);
  return c;
}

function makeBox(member, rect, label = true) {
  const b = document.createElement("div");
  b.className = "crew-box";
  b.style.setProperty("--bg", member.bg);
  b.style.setProperty("--fg", member.fg);
  b.style.left = rect.x + "px";
  b.style.top = rect.y + "px";
  b.innerHTML =
    '<i class="h tl"></i><i class="h tr"></i><i class="h bl"></i><i class="h br"></i>' +
    (label ? "<em></em>" : "");
  getLayer().appendChild(b);
  return b;
}

/*
  Adds to timeline `tl` (at `at`) the steps for `member` to build `el`.
  `reveal` controls how the element appears: 'clip' (drawn from the top left), 'fade', or 'none'.
*/
export function addBuild(
  tl,
  el,
  member,
  {
    at = 0,
    from = "left",
    reveal = "clip",
    drag = 0.75,
    label = true,
    travel = 0.7,
  } = {},
) {
  const r = docRect(el);
  const cur = makeCursor(member);
  const box = makeBox(member, r, label);
  const badge = box.querySelector("em");
  const vw = innerWidth;
  const startX =
    from === "left"
      ? scrollX - 60
      : from === "right"
        ? scrollX + vw + 40
        : r.x + r.w * 0.3;
  const startY =
    from === "bottom"
      ? r.y + r.h + 220
      : r.y + r.h * 0.5 + (Math.random() * 120 - 60);
  gsap.set(cur, { x: startX, y: startY, opacity: 1 });
  gsap.set(box, { width: 0, height: 0, opacity: 0 });
  const size = { w: 0, h: 0 };
  const upd = () => {
    box.style.width = size.w + "px";
    box.style.height = size.h + "px";
    if (badge)
      badge.textContent = `${Math.round(size.w)} × ${Math.round(size.h)}`;
  };
  const exitX =
    from === "right"
      ? scrollX + vw + 60
      : from === "left"
        ? scrollX - 80
        : r.x + r.w + 200;

  const d0 = at + travel; // cursor arrives at the top-left corner
  const d1 = d0 + 0.16; // ...presses
  tl.to(cur, { x: r.x, y: r.y, duration: travel, ease: "power3.inOut" }, at)
    .to(cur, { scale: 0.85, duration: 0.08, yoyo: true, repeat: 1 }, d0)
    .set(box, { opacity: 1 }, d1)
    .to(
      cur,
      { x: r.x + r.w, y: r.y + r.h, duration: drag, ease: "power2.inOut" },
      d1,
    )
    .to(
      size,
      { w: r.w, h: r.h, duration: drag, ease: "power2.inOut", onUpdate: upd },
      d1,
    );
  if (reveal === "clip") {
    tl.fromTo(
      el,
      { clipPath: "inset(0% 100% 100% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: drag,
        ease: "power2.inOut",
        clearProps: "clipPath",
      },
      d1,
    );
  } else if (reveal === "fade") {
    tl.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1, duration: drag, ease: "power1.out" },
      d1 + drag * 0.3,
    );
  }
  tl.to(box, { opacity: 0, duration: 0.35 }, d1 + drag + 0.15)
    .to(
      cur,
      { x: exitX, y: r.y + r.h + 80, duration: 0.8, ease: "power3.in" },
      d1 + drag + 0.1,
    )
    .add(
      () => {
        cur.remove();
        box.remove();
      },
      d1 + drag + 0.95,
    );
  return { cur, box };
}

let crewIndex = 0;
const nextMember = () => CREW[crewIndex++ % CREW.length];

/*
  Every element with [data-build] is hidden, then built by a cursor when it scrolls into view.
  data-build may name the side the cursor comes from: left | right | bottom.
  An element with [data-build-each] has each of its children built by its own cursor, a beat apart.
*/
export function setupScrollBuilds(scope = document) {
  const singles = [...scope.querySelectorAll("[data-build]")];
  const groups = [...scope.querySelectorAll("[data-build-each]")];
  if (reduceMotion()) return () => {};
  const hidden = [];
  const hide = (el) => {
    gsap.set(el, { clipPath: "inset(0% 100% 100% 0%)" });
    hidden.push(el);
  };

  const make = (trigger, items, side) => {
    items.forEach(hide);
    let done = false;
    const run = (instant) => {
      if (done) return;
      done = true;
      if (instant) {
        gsap.set(items, { clearProps: "clipPath" });
        return;
      }
      const tl = gsap.timeline();
      items.forEach((el, i) => {
        const from = side || (i % 2 ? "right" : "left");
        addBuild(tl, el, nextMember(), {
          at: i * 0.16,
          from,
          drag: items.length > 1 ? 0.55 : 0.7,
          travel: 0.5,
          label: items.length < 2 || i % 2 === 0,
        });
      });
    };
    return ScrollTrigger.create({
      trigger,
      start: "top 82%",
      onEnter: () => run(false),
      // landed below it (refresh, back button): show it without the show
      onRefresh: (self) => {
        if (self.progress > 0.25) run(true);
      },
    });
  };
  const triggers = [
    ...singles.map((el) => make(el, [el], el.dataset.build)),
    ...groups.map((g) => make(g, [...g.children], g.dataset.buildEach)),
  ];
  return () => {
    triggers.forEach((t) => t.kill());
    hidden.forEach((el) => gsap.set(el, { clearProps: "clipPath" }));
  };
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Typing effect — edit these phrases
const phrases = ["Power BI dashboards.", "SQL that reconciles.", "Python pipelines.", "Excel automation."];
const typed = document.getElementById("typed");
let p = 0, c = 0, deleting = false;
function type() {
  const word = phrases[p];
  typed.textContent = deleting ? word.slice(0, --c) : word.slice(0, ++c);
  let delay = deleting ? 40 : 85;
  if (!deleting && c === word.length) { delay = 1600; deleting = true; }
  else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 300; }
  setTimeout(type, delay);
}
if (reduceMotion) typed.textContent = phrases[0]; else type();

// 2. Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// 3. Scroll progress bar
const bar = document.getElementById("progress");
const nav = document.querySelector(".nav");
function onScroll() {
  nav.classList.toggle("scrolled", window.scrollY > 20);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 4. Custom cursor (mouse devices only)
const cursor = document.getElementById("cursor");
const label = document.getElementById("cursorLabel");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
  document.body.classList.add("has-cursor");
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  window.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });
  (function loop() {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll("[data-cursor]").forEach((el) => {
    const kind = el.dataset.cursor;
    el.addEventListener("mouseenter", () => {
      cursor.classList.add(kind);
      label.textContent = kind === "view" ? "View" : "";
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove(kind);
      label.textContent = "";
    });
  });

  // 5. Magnetic effect on the big contact link
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.08}px, ${(e.clientY - r.top - r.height / 2) * 0.12}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

// Light / dark mode toggle (remembers the choice)
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

document.getElementById("year").textContent = new Date().getFullYear();

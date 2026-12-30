/**
 * Portfolio interactions. No dependencies.
 * Edit LINKS to publish your URLs; empty values stay visibly "not added yet".
 */
const LINKS = {
  email: "",    // "you@example.com"
  github: "",   // "https://github.com/your-handle"
  linkedin: "", // "https://www.linkedin.com/in/your-handle"
  resume: "",   // "assets/documents/resume.pdf"
  "lumynar-demo": "",
  "lumynar-repo": "",
  "huurscanner-demo": "",
  "huurscanner-repo": "",
  "offarat-demo": "",
  "offarat-repo": "",
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/** Turn each pending placeholder into a real link once a URL exists. */
function initLinks() {
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.dataset.link;
    const value = (LINKS[key] || "").trim();
    if (!value) return;

    const a = document.createElement("a");
    a.className = el.className.replace("is-pending", "").trim();
    a.innerHTML = el.innerHTML;
    a.querySelectorAll("[data-pending-note]").forEach((n) => n.remove());
    if (el.getAttribute("aria-label")) a.setAttribute("aria-label", el.dataset.label);

    if (key === "email") {
      a.href = `mailto:${value}`;
    } else {
      a.href = value;
      if (key === "resume") a.setAttribute("download", "");
      else Object.assign(a, { target: "_blank", rel: "noopener noreferrer" });
    }
    el.replaceWith(a);
  });
}

function initMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
  };
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  toggle.addEventListener("click", () => setOpen(!isOpen()));
  menu.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) { setOpen(false); toggle.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (isOpen() && !e.target.closest("header")) setOpen(false);
  });
  window.matchMedia("(min-width: 64rem)").addEventListener("change", () => setOpen(false));
}

/** Mark the nav link for the section currently under the header. */
function initScrollSpy() {
  const links = [...document.querySelectorAll("[data-nav]")];
  const sections = links.map((l) => document.querySelector(l.getAttribute("href")));
  let queued = false;

  const update = () => {
    queued = false;
    const line = window.innerHeight * 0.35;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) current = i; });
    if (atBottom) current = sections.length - 1;
    links.forEach((l, i) =>
      i === current ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();
}

/** Play the hero's request trace once, and again on demand. */
function initTrace() {
  const steps = [...document.querySelectorAll(".trace-step")];
  const replay = document.querySelector("[data-replay]");
  let timers = [];

  const play = () => {
    timers.forEach(clearTimeout);
    if (reducedMotion.matches) return steps.forEach((s) => s.classList.remove("is-waiting"));
    steps.forEach((s) => s.classList.add("is-waiting"));
    timers = steps.map((s, i) => setTimeout(() => s.classList.remove("is-waiting"), 350 + i * 550));
  };
  replay.addEventListener("click", play);
  play();
}

/** Reveal blocks as they scroll into view. */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return items.forEach((el) => el.classList.add("is-visible"));
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      e.target.classList.add("is-visible");
      observer.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => observer.observe(el));
}

initLinks();
initMenu();
initScrollSpy();
initTrace();
initReveal();
document.querySelector("[data-year]").textContent = new Date().getFullYear();

const root = document.documentElement;
const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu]");
const menuPanel = document.querySelector("[data-nav-panel]");
const themeButton = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector('meta[name="theme-color"]');
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function storedTheme() {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch (error) {
    return null;
  }
}

function applyTheme(theme, persist = false) {
  root.dataset.theme = theme;
  if (themeButton) {
    const nextTheme = theme === "dark" ? "light" : "dark";
    themeButton.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    themeButton.setAttribute("title", `Switch to ${nextTheme} theme`);
    themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  }
  if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#0d131b" : "#f5f2ea");
  if (persist) {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      // The selected theme remains active when storage is unavailable.
    }
  }
}

applyTheme(root.dataset.theme || (systemTheme.matches ? "dark" : "light"));

themeButton?.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
});

systemTheme.addEventListener("change", (event) => {
  if (!storedTheme()) applyTheme(event.matches ? "dark" : "light");
});

function setMenu(open) {
  if (!menuButton || !menuPanel) return;
  menuButton.setAttribute("aria-expanded", String(open));
  menuPanel.classList.toggle("open", open);
  const label = menuButton.querySelector(".menu-label");
  if (label) label.textContent = open ? "Close" : "Menu";
}

menuButton?.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

menuPanel?.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
    menuButton?.focus();
  }
});

document.addEventListener("click", (event) => {
  if (menuPanel?.classList.contains("open") && !event.target.closest(".nav")) setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) setMenu(false);
}, { passive: true });

const localAnchorLinks = [...document.querySelectorAll('a[href^="#"]')];
localAnchorLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href").slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", `#${id}`);
  });
});

const trackedLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const trackedSections = trackedLinks
  .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
  .filter(Boolean);

function updateNavigation() {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
  if (!trackedSections.length) return;

  const marker = window.scrollY + (header?.offsetHeight || 80) + 220;
  let activeId = trackedSections[0].id;
  trackedSections.forEach((section) => {
    if (section.offsetTop <= marker) activeId = section.id;
  });

  trackedLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${activeId}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

let scrollFrame;
window.addEventListener("scroll", () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    updateNavigation();
    scrollFrame = null;
  });
}, { passive: true });

updateNavigation();

const revealItems = [...document.querySelectorAll(".reveal")];
if (revealItems.length && !reducedMotion.matches && "IntersectionObserver" in window) {
  root.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8%", threshold: 0.08 });
  revealItems.forEach((item) => revealObserver.observe(item));
}

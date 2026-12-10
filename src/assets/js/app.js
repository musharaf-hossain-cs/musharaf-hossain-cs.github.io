const themeSelect = document.querySelector("[data-theme-select]");
const root = document.documentElement;

themeSelect.value = root.dataset.theme || "system";
themeSelect.closest("[data-appearance]").hidden = false;
themeSelect.addEventListener("change", () => {
  const theme = themeSelect.value;
  if (theme === "system") {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = theme;
  }
  try {
    if (theme === "system") {
      localStorage.removeItem("portfolio-theme");
    } else {
      localStorage.setItem("portfolio-theme", theme);
    }
  } catch {
    // The current page can still use the selected appearance.
  }
});

const menu = document.querySelector("[data-menu]");
const navigation = menu.closest("nav");
const header = navigation.closest(".site-header");
const panel = document.getElementById(menu.getAttribute("aria-controls"));
const wideNavigation = window.matchMedia("(min-width: 75rem)");
const isMenuOpen = () => menu.getAttribute("aria-expanded") === "true";
const setMenuOpen = (open) => menu.setAttribute("aria-expanded", String(open));

menu.hidden = false;
new ResizeObserver(() => {
  root.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
}).observe(header);

menu.addEventListener("click", () => setMenuOpen(!isMenuOpen()));
navigation.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !navigation.contains(event.relatedTarget)) setMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || wideNavigation.matches || !isMenuOpen()) return;
  event.preventDefault();
  setMenuOpen(false);
  menu.focus();
});
panel.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || wideNavigation.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  setMenuOpen(false);
  target.focus({ preventScroll: true });
});
wideNavigation.addEventListener("change", (event) => {
  if (!event.matches && panel.contains(document.activeElement)) {
    setMenuOpen(true);
  } else {
    setMenuOpen(false);
  }
});

const preview = document.querySelector("[data-pdf-preview]");
if (preview && navigator.pdfViewerEnabled !== false) {
  const documentTemplate = preview.querySelector("template");
  preview.hidden = false;
  preview.addEventListener("toggle", () => {
    if (!preview.open || !documentTemplate.isConnected) return;
    documentTemplate.replaceWith(documentTemplate.content);
  });
}

import { DEFAULT_STATE, createStore } from "./state.js";
import { readDraft, saveDraft, clearDraft } from "./storage.js";
import { getPalette } from "./modules/colors.js";
import { renderBrief, bindBrief, updateBrief } from "./modules/brief.js";
import { renderColors, bindColors, updateColors } from "./modules/colors.js";
import { renderTypography, bindTypography, updateTypography } from "./modules/typography.js";
import { renderLayouts, bindLayouts, updateLayouts, renderPrintBook } from "./modules/layouts.js";

const pageRoot = document.querySelector("#page-root");
const statusNode = document.querySelector("#storage-status");
const navLinks = [...document.querySelectorAll("[data-route]")];
const printBook = document.querySelector("#print-book");

const initialRead = readDraft();
const store = createStore(initialRead.ok && initialRead.found ? initialRead.state : DEFAULT_STATE);

const pages = {
  brief: { render: renderBrief, bind: bindBrief, update: updateBrief },
  colors: { render: renderColors, bind: bindColors, update: updateColors },
  typography: { render: renderTypography, bind: bindTypography, update: updateTypography },
  layouts: { render: renderLayouts, bind: bindLayouts, update: updateLayouts }
};

let activePage = "brief";
let cleanupActivePage = () => { };
let lastStatusKind = initialRead.ok ? "success" : "error";

function updatePrintBook(state) {
  if (!printBook) return;
  const markup = renderPrintBook(state);
  printBook.innerHTML = markup.slice(markup.indexOf(">") + 1, markup.lastIndexOf("</section>"));
}

function setStatus(message, kind = "success") {
  lastStatusKind = kind;
  statusNode.textContent = message;
  statusNode.dataset.kind = kind;
}

function applyTheme(state) {
  const palette = getPalette(state.paletteId);
  const root = document.documentElement;
  root.style.setProperty("--page-bg", palette.pageBg);
  root.style.setProperty("--page-text", palette.pageText);
  root.style.setProperty("--surface", palette.surface);
  root.style.setProperty("--surface-text", palette.surfaceText);
  root.style.setProperty("--accent", palette.accent);
  root.style.setProperty("--accent-text", palette.accentText);
  root.style.setProperty("--accent-soft", palette.accentSoft);
  root.style.setProperty("--muted", palette.muted);
  root.style.setProperty("--line", palette.line);
}

function currentRoute() {
  const route = window.location.hash.replace(/^#/, "").trim();
  return Object.hasOwn(pages, route) ? route : "brief";
}

function renderRoute(route = currentRoute()) {
  activePage = route;
  const page = pages[route];
  const state = store.getState();
  applyTheme(state);
  cleanupActivePage();
  pageRoot.innerHTML = page.render(state);
  cleanupActivePage = page.bind(pageRoot, store) || (() => { });
  navLinks.forEach((link) => {
    const isActive = link.dataset.route === route;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

store.subscribe((state) => {
  applyTheme(state);
  pages[activePage].update(pageRoot, state);
  updatePrintBook(state);
  if (lastStatusKind === "success") setStatus("Есть несохранённые изменения.", "pending");
});

window.addEventListener("hashchange", () => renderRoute(currentRoute()));

document.querySelector("#save-button").addEventListener("click", () => {
  const result = saveDraft(store.getState());
  setStatus(result.message, result.ok ? "success" : "error");
});

document.querySelector("#load-button").addEventListener("click", () => {
  const result = readDraft();
  if (result.ok && result.found) {
    store.replaceState(result.state);
    setStatus(result.message, "success");
  } else if (result.ok) {
    setStatus("Сохранённого черновика пока нет. Текущие изменения не затронуты.", "pending");
  } else {
    setStatus(`${result.message} Текущие данные не затронуты.`, "error");
  }
});

document.querySelector("#reset-button").addEventListener("click", () => {
  store.reset();
  const result = clearDraft();
  setStatus(result.message, result.ok ? "success" : "error");
});

updatePrintBook(store.getState());
renderRoute();
setStatus(initialRead.message, initialRead.ok ? "success" : "error");

// Убираем CSS-переход фона на время печати: он может проявляться белым
// кадром при возврате из системного диалога. DOM страницы не заменяется.
window.addEventListener("beforeprint", () => document.body.classList.add("is-printing"));
window.addEventListener("afterprint", () => document.body.classList.remove("is-printing"));

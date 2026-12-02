import { escapeHTML } from "../state.js";

/**
 * Страница 02 — Цвет.
 *
 * TODO: замените плейсхолдер-палитры на палитры бренда.
 * Поля pageBg / pageText / surface / surfaceText / accent / accentText /
 * accentSoft / muted / line применяются к CSS-переменным всего сайта
 * (см. applyTheme в js/app.js). swatches — список цветов для показа на странице.
 *
 * При добавлении/удалении палитры обновите ALLOWED_PALETTES в js/state.js.
 */
export const PALETTES = {
  "palette-1": {
    id: "palette-1",
    name: "Палитра 1",
    note: "Описание настроения палитры.",
    pageBg: "#F5F5F5",
    pageText: "#111111",
    surface: "#FFFFFF",
    surfaceText: "#111111",
    accent: "#555555",
    accentText: "#FFFFFF",
    accentSoft: "#BBBBBB",
    muted: "#777777",
    line: "#999999",
    swatches: [
      { name: "Цвет 1", hex: "#111111", role: "Роль цвета" },
      { name: "Цвет 2", hex: "#F5F5F5", role: "Роль цвета" },
      { name: "Цвет 3", hex: "#FFFFFF", role: "Роль цвета" },
      { name: "Цвет 4", hex: "#555555", role: "Роль цвета" },
      { name: "Цвет 5", hex: "#BBBBBB", role: "Роль цвета" }
    ]
  },
  "palette-2": {
    id: "palette-2",
    name: "Палитра 2",
    note: "Описание настроения палитры.",
    pageBg: "#161616",
    pageText: "#F5F5F5",
    surface: "#FFFFFF",
    surfaceText: "#111111",
    accent: "#E0E0E0",
    accentText: "#111111",
    accentSoft: "#888888",
    muted: "#9A9A9A",
    line: "#666666",
    swatches: [
      { name: "Цвет 1", hex: "#161616", role: "Роль цвета" },
      { name: "Цвет 2", hex: "#F5F5F5", role: "Роль цвета" },
      { name: "Цвет 3", hex: "#E0E0E0", role: "Роль цвета" },
      { name: "Цвет 4", hex: "#888888", role: "Роль цвета" }
    ]
  },
  "palette-3": {
    id: "palette-3",
    name: "Палитра 3",
    note: "Описание настроения палитры.",
    pageBg: "#DCE6EE",
    pageText: "#111111",
    surface: "#FFFFFF",
    surfaceText: "#111111",
    accent: "#3F5A73",
    accentText: "#FFFFFF",
    accentSoft: "#9FB4C7",
    muted: "#5C6F80",
    line: "#3F5A73",
    swatches: [
      { name: "Цвет 1", hex: "#DCE6EE", role: "Роль цвета" },
      { name: "Цвет 2", hex: "#3F5A73", role: "Роль цвета" },
      { name: "Цвет 3", hex: "#9FB4C7", role: "Роль цвета" },
      { name: "Цвет 4", hex: "#FFFFFF", role: "Роль цвета" },
      { name: "Цвет 5", hex: "#111111", role: "Роль цвета" }
    ]
  }
};

export function getPalette(id = "palette-1") {
  return PALETTES[id] || PALETTES["palette-1"];
}

function swatchMarkup(swatch) {
  return `<div class="swatch-item">
    <span class="swatch-chip" style="--swatch-color:${swatch.hex}"></span>
    <span class="swatch-name">${escapeHTML(swatch.name)}</span>
    <code>${swatch.hex}</code>
    <span class="swatch-role">${escapeHTML(swatch.role)}</span>
  </div>`;
}

function paletteCard(palette, activeId) {
  const active = palette.id === activeId;
  const miniSwatches = palette.swatches.map((swatch) =>
    `<span class="palette-mini-swatch" style="--swatch-color:${swatch.hex}"></span>`
  ).join("");
  return `<button type="button" class="palette-card${active ? " is-selected" : ""}" data-palette-choice="${palette.id}" aria-pressed="${active}">
    <span class="palette-card__top"><span class="palette-card__name">${escapeHTML(palette.name)}</span><span class="palette-card__check">${active ? "✓" : "＋"}</span></span>
    <span class="palette-mini-swatches">${miniSwatches}</span>
    <span class="palette-card__note">${escapeHTML(palette.note)}</span>
    <span class="palette-card__action">${active ? "Выбрана ✓" : "Выбрать палитру"}</span>
  </button>`;
}

export function renderColors(state) {
  const active = getPalette(state.paletteId);
  const cards = Object.values(PALETTES).map((palette) => paletteCard(palette, active.id)).join("");

  return `<section class="page-section colors-page">
    <div class="page-heading">
      <p class="eyebrow">02 / COLOR SYSTEM</p>
      <h1>Цветовая система</h1>
      <p class="page-lead">Описание раздела. Выбор палитры обновляет тему интерфейса и макеты.</p>
    </div>

    <!-- Выбор палитры -->
    <div class="palette-grid">${cards}</div>

    <!-- Подробности активной палитры -->
    <section class="color-detail panel" aria-live="polite">
      <div class="color-detail__header">
        <div>
          <p class="eyebrow">ACTIVE COLOR SET</p>
          <h2 data-color-name>${escapeHTML(active.name)}</h2>
          <p data-color-note>${escapeHTML(active.note)}</p>
        </div>
        <span class="panel-index">01 / 03</span>
      </div>

      <!-- Плейсхолдер живого превью палитры -->
      <div class="color-live-preview" data-color-preview style="--preview-bg:${active.pageBg};--preview-ink:${active.pageText};--preview-accent:${active.accent};--preview-soft:${active.accentSoft}">
        <div class="color-live-preview__top"><span data-color-preview-title>BRAND / ${escapeHTML(active.name.toUpperCase())}</span><span>COLOR PREVIEW</span></div>
        <div class="color-live-preview__main"><strong>ЗАГОЛОВОК<br>ПРЕВЬЮ</strong><span>Акцентный текст</span></div>
        <div class="color-live-preview__bottom"><i></i><i></i><i></i><i></i></div>
      </div>

      <div class="swatch-grid" data-swatch-grid>${active.swatches.map(swatchMarkup).join("")}</div>
    </section>
  </section>`;
}

export function bindColors(root, store) {
  const onClick = (event) => {
    const card = event.target.closest("[data-palette-choice]");
    if (card) store.setState({ paletteId: card.dataset.paletteChoice });
  };
  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}

export function updateColors(root, state) {
  const active = getPalette(state.paletteId);

  root.querySelectorAll("[data-palette-choice]").forEach((card) => {
    const selected = card.dataset.paletteChoice === active.id;
    card.classList.toggle("is-selected", selected);
    card.setAttribute("aria-pressed", String(selected));
    const action = card.querySelector(".palette-card__action");
    if (action) action.textContent = selected ? "Выбрана ✓" : "Выбрать палитру";
    const check = card.querySelector(".palette-card__check");
    if (check) check.textContent = selected ? "✓" : "＋";
  });

  const name = root.querySelector("[data-color-name]");
  const note = root.querySelector("[data-color-note]");
  const preview = root.querySelector("[data-color-preview]");
  const swatches = root.querySelector("[data-swatch-grid]");

  if (name) name.textContent = active.name;
  if (note) note.textContent = active.note;
  if (preview) {
    preview.style.setProperty("--preview-bg", active.pageBg);
    preview.style.setProperty("--preview-ink", active.pageText);
    preview.style.setProperty("--preview-accent", active.accent);
    preview.style.setProperty("--preview-soft", active.accentSoft);
    const title = preview.querySelector("[data-color-preview-title]");
    if (title) title.textContent = `BRAND / ${active.name.toUpperCase()}`;
  }
  if (swatches) swatches.innerHTML = active.swatches.map(swatchMarkup).join("");
}

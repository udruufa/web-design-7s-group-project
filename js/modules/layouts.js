import { escapeHTML } from "../state.js";
import { getPalette } from "./colors.js";
import { getFontStack } from "./typography.js";

/**
 * Страница 04 — Макеты.
 *
 * Три плейсхолдер-композиции (wireframe). Каждая принимает общее состояние
 * (название, слоган, текст, палитра, шрифт) и собирает из него «плакат».
 * TODO: замените разметку на реальные макеты бренда.
 *
 * При добавлении/удалении макета обновите LAYOUT_OPTIONS ниже,
 * renderPoster() и ALLOWED_LAYOUTS в js/state.js.
 */
const LAYOUT_OPTIONS = [
  { id: "layout-1", label: "01 — Макет 1 (текст + графика)" },
  { id: "layout-2", label: "02 — Макет 2 (две колонки)" },
  { id: "layout-3", label: "03 — Макет 3 (по центру)" }
];

/** Передаёт палитру и типографику в CSS-переменные плаката. */
function posterVars(palette, state) {
  return [
    `--poster-bg:${palette.pageBg}`,
    `--poster-ink:${palette.pageText}`,
    `--poster-accent:${palette.accent}`,
    `--poster-accent-text:${palette.accentText}`,
    `--poster-soft:${palette.accentSoft}`,
    `--poster-body-font:${getFontStack(state.fontId)}`,
    `--poster-body-size:${state.fontSize}px`,
    `--poster-body-weight:${state.fontWeight}`
  ].join(";");
}

/** Заглушка под изображение/графику: рамка с диагональными линиями. */
function placeholderBox(label = "Графика / изображение") {
  return `<div class="placeholder-box" role="img" aria-label="${escapeHTML(label)}"><span>${escapeHTML(label)}</span></div>`;
}

function posterTopline(name) {
  return `<div class="poster-topline"><strong>${escapeHTML(name || "BRAND")}</strong><span>КАТЕГОРИЯ</span><span>ГОД</span></div>`;
}

function posterBottomline(left, right) {
  return `<div class="poster-bottomline"><span>${left}</span><span>${right}</span></div>`;
}

/* ----- Макет 1: текст слева, графика справа ----- */
function renderLayout1(state, palette) {
  return `<article class="poster poster--one" style="${posterVars(palette, state)}" aria-label="Макет 1">
    ${posterTopline(state.name)}
    <div class="poster-one__body">
      <div class="poster-one__copy">
        <p class="poster-overline">OVERLINE / 001</p>
        <h2>ЗАГОЛОВОК<br><span>МАКЕТА</span></h2>
        <p class="poster-tagline">${escapeHTML(state.slogan)}</p>
        <p class="poster-caption">${escapeHTML(state.previewText)}</p>
      </div>
      <div class="poster-one__graphic">${placeholderBox()}</div>
    </div>
    ${posterBottomline("ПОДПИСЬ СЛЕВА", "ПОДПИСЬ СПРАВА")}
  </article>`;
}

/* ----- Макет 2: визуальная колонка + текстовая колонка ----- */
function renderLayout2(state, palette) {
  return `<article class="poster poster--two" style="${posterVars(palette, state)}" aria-label="Макет 2">
    <div class="poster-two__visual">
      ${posterTopline(state.name)}
      <div class="poster-two__graphic">${placeholderBox("Визуал")}</div>
    </div>
    <div class="poster-two__copy">
      <p class="poster-overline">OVERLINE / 002</p>
      <h2>ЗАГОЛОВОК<br>МАКЕТА</h2>
      <p class="poster-tagline">${escapeHTML(state.slogan)}</p>
      <p class="poster-caption">${escapeHTML(state.previewText)}</p>
      <div class="poster-stamp">02</div>
    </div>
  </article>`;
}

/* ----- Макет 3: центрированная композиция + полоса графики ----- */
function renderLayout3(state, palette) {
  return `<article class="poster poster--three" style="${posterVars(palette, state)}" aria-label="Макет 3">
    ${posterTopline(state.name)}
    <div class="poster-three__main">
      <p class="poster-overline">OVERLINE / 003</p>
      <h2>ЗАГОЛОВОК<br><span>МАКЕТА</span></h2>
      <p class="poster-tagline">${escapeHTML(state.slogan)}</p>
    </div>
    <div class="poster-three__graphic">${placeholderBox("Полоса графики")}</div>
    ${posterBottomline(escapeHTML(state.previewText), "ПОДПИСЬ СПРАВА")}
  </article>`;
}

export function renderPoster(state) {
  const palette = getPalette(state.paletteId);
  if (state.layoutId === "layout-2") return renderLayout2(state, palette);
  if (state.layoutId === "layout-3") return renderLayout3(state, palette);
  return renderLayout1(state, palette);
}

export function renderLayouts(state) {
  const options = LAYOUT_OPTIONS.map((layout) =>
    `<option value="${layout.id}"${state.layoutId === layout.id ? " selected" : ""}>${layout.label}</option>`
  ).join("");

  return `<section class="page-section layouts-page">
    <div class="page-heading">
      <p class="eyebrow">04 / APPLICATION</p>
      <h1>Итоговые макеты</h1>
      <p class="page-lead">Описание раздела. Макет обновляется из общих настроек бренда: брифа, цвета и типографики.</p>
    </div>

    <div class="layout-toolbar panel">
      <label class="field field--inline" for="layout-select">
        <span class="field-label">Вариант макета</span>
        <select class="form-control form-select" id="layout-select" data-state-field="layoutId">${options}</select>
      </label>
      <span class="layout-toolbar__note">Макет обновляется из общего состояния.</span>
    </div>

    <div class="poster-stage" data-poster-stage>${renderPoster(state)}</div>
    <p class="poster-footnote">ПРЕДПРОСМОТР · 3 КОМПОЗИЦИИ</p>
  </section>`;
}

export function bindLayouts(root, store) {
  const onChange = (event) => {
    const select = event.target.closest('[data-state-field="layoutId"]');
    if (select) store.setState({ layoutId: select.value });
  };
  root.addEventListener("change", onChange);
  return () => root.removeEventListener("change", onChange);
}

export function updateLayouts(root, state) {
  const select = root.querySelector('[data-state-field="layoutId"]');
  if (select) select.value = state.layoutId;
  const stage = root.querySelector("[data-poster-stage]");
  if (stage) stage.innerHTML = renderPoster(state);
}

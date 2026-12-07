import { escapeHTML } from "../state.js";
import { getPalette } from "./colors.js";
import { getFontStack } from "./typography.js";

const LAYOUT_OPTIONS = [
  { id: "hero-banner", label: "01 — Hero banner" },
  { id: "split-poster", label: "02 — Split poster" },
  { id: "pulse-poster", label: "03 — Pulse poster" }
];

function paletteVars(palette, state) {
  return `--poster-bg:${palette.pageBg};--poster-ink:${palette.pageText};--poster-accent:${palette.accent};--poster-accent-text:${palette.accentText};--poster-soft:${palette.accentSoft};--poster-body-font:${getFontStack(state.fontId)};--poster-body-size:${state.fontSize}px;--poster-body-weight:${state.fontWeight};`;
}

/** Фирменные линии: толщина каждой линии меняется по синусоидальному ритму. */
function makeRhythmLines({ color, secondary, variant = "diagonal", count = 18 }) {
  const lines = Array.from({ length: count }, (_, index) => {
    const rhythm = (Math.sin(index * 0.79) + 1) / 2;
    const width = (1.4 + rhythm * 5.2).toFixed(2);
    const stroke = index % 4 === 0 ? secondary : color;
    if (variant === "horizontal") {
      const y = 8 + index * 10;
      const x2 = 70 + index * 13;
      return `<path d="M 0 ${y} L ${x2} ${y - 4}" stroke="${stroke}" stroke-width="${width}" fill="none" stroke-linecap="square"/>`;
    }
    if (variant === "wave") {
      const y = 10 + index * 8;
      return `<path d="M 0 ${y} C 72 ${y - 45}, 145 ${y + 45}, 220 ${y} S 340 ${y - 40}, 420 ${y}" stroke="${stroke}" stroke-width="${width}" fill="none"/>`;
    }
    const x = 8 + index * 18;
    return `<path d="M ${x} 220 L ${x + 78} 0" stroke="${stroke}" stroke-width="${width}" fill="none" stroke-linecap="square"/>`;
  }).join("");
  return `<svg class="poster-lines" viewBox="0 0 420 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${lines}</svg>`;
}

function posterHeader(name, light = false) {
  return `<div class="poster-topline"><strong>${escapeHTML(name || "EAZE")}</strong><span>SPORT / EVERYDAY</span><span>BRAND 2026</span></div>`;
}

function renderHero(state, palette) {
  return `<article class="poster poster--hero" style="${paletteVars(palette, state)}" aria-label="Макет 1 — Hero banner">
    ${posterHeader(state.name)}
    <div class="poster-hero__body">
      <div class="poster-hero__copy">
        <p class="poster-overline">MOVE IN YOUR RHYTHM / 001</p>
        <h2>MOVE<br><span>YOUR WAY.</span></h2>
        <p class="poster-tagline">${escapeHTML(state.slogan)}</p>
        <p class="poster-caption">${escapeHTML(state.previewText)}</p>
      </div>
      <div class="poster-hero__graphic">${makeRhythmLines({ color: palette.accent, secondary: palette.accentSoft, variant: "diagonal", count: 18 })}<span class="poster-graphic-index">01 / 03</span></div>
    </div>
    <div class="poster-bottomline"><span>BUILT FOR EVERY MOVE</span><span>FUNCTION × STYLE × FREEDOM</span></div>
  </article>`;
}

function renderSplit(state, palette) {
  return `<article class="poster poster--split" style="${paletteVars(palette, state)}" aria-label="Макет 2 — Split poster">
    <div class="poster-split__visual">
      ${posterHeader(state.name)}
      <div class="poster-split__graphic">${makeRhythmLines({ color: palette.pageText, secondary: palette.accentSoft, variant: "horizontal", count: 19 })}</div>
      <span class="poster-split__vertical">EAZE / MOVE IN YOUR RHYTHM</span>
    </div>
    <div class="poster-split__copy">
      <p class="poster-overline">THE EVERYDAY ATHLETE</p>
      <h2>OWN<br>YOUR<br><em>PACE.</em></h2>
      <p class="poster-tagline">${escapeHTML(state.slogan)}</p>
      <p class="poster-caption">${escapeHTML(state.previewText)}</p>
      <div class="poster-stamp">E / 02</div>
    </div>
  </article>`;
}

function renderPulse(state, palette) {
  return `<article class="poster poster--pulse" style="${paletteVars(palette, state)}" aria-label="Макет 3 — Pulse poster">
    ${posterHeader(state.name)}
    <div class="poster-pulse__main">
      <p class="poster-overline">RHYTHM IS PERSONAL / 003</p>
      <h2>EVERY<br><span>MOVE</span><br>MATTERS.</h2>
      <p class="poster-tagline">${escapeHTML(state.slogan)}</p>
    </div>
    <div class="poster-pulse__graphic">${makeRhythmLines({ color: palette.accent, secondary: palette.pageText, variant: "wave", count: 18 })}</div>
    <div class="poster-bottomline"><span>${escapeHTML(state.previewText)}</span><span>FIND YOUR FLOW</span></div>
  </article>`;
}

export function renderPoster(state, layoutId = state.layoutId) {
  const palette = getPalette(state.paletteId);
  if (layoutId === "split-poster") return renderSplit(state, palette);
  if (layoutId === "pulse-poster") return renderPulse(state, palette);
  return renderHero(state, palette);
}

/**
 * Печатная версия: все варианты макета подряд, по одному на страницу.
 * На экране блок скрыт (display: none), в печати показывается вместо интерактивного плаката.
 */
export function renderPrintSheet(state) {
  return LAYOUT_OPTIONS.map((layout) =>
    `<section class="print-page"><p class="print-page__label">${escapeHTML(layout.label)}</p>${renderPoster(state, layout.id)}</section>`
  ).join("");
}


const LAYOUT_LABELS = {
  "hero-banner": "01 — Hero banner",
  "split-poster": "02 — Split poster",
  "pulse-poster": "03 — Pulse poster"
};

export function renderPrintBook(state) {
  const palette = getPalette(state.paletteId);
  const fields = [
    ["Название бренда", state.name],
    ["Слоган", state.slogan],
    ["Целевая аудитория", state.audience],
    ["Цель", state.goal],
    ["Характер бренда", state.character]
  ];
  const brief = fields.map(([label, value]) =>
    `<div class="print-book__field"><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd></div>`
  ).join("");
  const parameters = [
    ["Цветовая палитра", palette.name],
    ["Шрифт", state.fontId],
    ["Размер текста", `${state.fontSize} px`],
    ["Насыщенность", String(state.fontWeight)],
    ["Выбранная композиция", LAYOUT_LABELS[state.layoutId] || state.layoutId]
  ].map(([label, value]) =>
    `<div class="print-book__parameter"><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd></div>`
  ).join("");
  return `<section class="print-book" id="print-book" aria-label="Печатный брендбук">
    <header class="print-book__intro">
      <p class="eyebrow">EAZE / BRAND GUIDELINES / 2026</p>
      <h1>Итоговый брендбук</h1>
      <p>Бриф, выбранные параметры и макеты бренда</p>
    </header>
    <section class="print-book__brief">
      <h2>Бриф бренда</h2>
      <dl>${brief}</dl>
    </section>
    <section class="print-book__settings">
      <h2>Выбранные параметры</h2>
      <dl>${parameters}</dl>
    </section>
    <section class="print-book__layouts">
      <h2>Макеты</h2>
      ${renderPrintSheet(state)}
    </section>
  </section>`;
}

export function renderLayouts(state) {
  const options = LAYOUT_OPTIONS.map((layout) =>
    `<option value="${layout.id}"${state.layoutId === layout.id ? " selected" : ""}>${layout.label}</option>`
  ).join("");
  return `<section class="page-section layouts-page">
    <div class="page-heading">
      <p class="eyebrow">04 / APPLICATION</p>
      <h1>Итоговые макеты</h1>
      <p class="page-lead">Один формат — три композиционных решения. Выберите вариант плаката и посмотрите, как на него влияют общие настройки бренда.</p>
    </div>
    <div class="layout-toolbar panel">
      <label class="field field--inline" for="layout-select"><span class="field-label">Вариант макета</span><select class="form-control form-select" id="layout-select" data-state-field="layoutId">${options}</select></label>
      <span class="layout-toolbar__note">Плакат обновляется из общего состояния EAZE.</span>
      <button class="button button--primary" type="button" data-action="print-layouts" title="Откроется окно печати браузера. Для PDF выберите «Сохранить как PDF».">Печать / PDF</button>
    </div>
    <div class="poster-stage" data-poster-stage>${renderPoster(state)}</div>
    <p class="poster-footnote">ПРЕДПРОСМОТР / POSTER SYSTEM · 3 COMPOSITIONS · VARIABLE RHYTHM LINES</p>
  </section>`;
}

/** Открывает системное окно печати браузера. Никаких данных не отправляется. */
async function openBrowserPrint() {
  try {
    // Дожидаемся шрифтов, чтобы в печать не попал запасной шрифт.
    if (document.fonts?.ready) await document.fonts.ready;
  } catch {
    // Если шрифты не удалось дождаться, всё равно открываем печать.
  }
  window.print();
}

export function bindLayouts(root, store) {
  const onChange = (event) => {
    const select = event.target.closest('[data-state-field="layoutId"]');
    if (select) store.setState({ layoutId: select.value });
  };
  const onClick = (event) => {
    if (event.target.closest('[data-action="print-layouts"]')) openBrowserPrint();
  };
  root.addEventListener("change", onChange);
  root.addEventListener("click", onClick);
  return () => {
    root.removeEventListener("change", onChange);
    root.removeEventListener("click", onClick);
  };
}

export function updateLayouts(root, state) {
  const select = root.querySelector('[data-state-field="layoutId"]');
  if (select) select.value = state.layoutId;
  const stage = root.querySelector("[data-poster-stage]");
  if (stage) stage.innerHTML = renderPoster(state);
}

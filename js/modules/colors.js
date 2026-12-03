import { escapeHTML } from "../state.js";

/**
 * Три палитры собраны только из цветов EAZE, выбранных в концепции.
 * light — технический ID демопалитры Essential из исходного задания.
 */
export const PALETTES = {
  light: {
    id: "light",
    name: "Essential",
    note: "Чистая база, спокойствие и универсальность.",
    pageBg: "#F8F8F2",
    pageText: "#000000",
    surface: "#FFFFFF",
    surfaceText: "#000000",
    accent: "#FF3300",
    accentText: "#000000",
    accentSoft: "#FFCA00",
    accentSupport0: "#0A66DD",
    accentSupport1: "#ABEEFE",
    accentSupport2: "#FFCCFF",
    accentSupport3: "#826E50",
    muted: "#826E50",
    line: "#826E50",
    swatches: [
      { name: "Black", hex: "#000000", role: "Текст / контраст" },
      { name: "Off-White", hex: "#F8F8F2", role: "Основной фон" },
      { name: "White", hex: "#FFFFFF", role: "Поверхности" },
      { name: "Deutsch Orange", hex: "#FF3300", role: "Главный акцент" },
      { name: "Sunny Yellow", hex: "#FFCA00", role: "Второй акцент" },
      { name: "Ocean Blue", hex: "#0A66DD", role: "Главный акцент" },
      { name: "Pink Lemonade", hex: "#FFCCFF", role: "Второй акцент" },
      { name: "Golden Rush", hex: "#826E50", role: "Дополнительный тон" },
      { name: "Sky Blue", hex: "#ABEEFE", role: "Дополнительный тон" }
    ]
  },
  energy: {
    id: "energy",
    name: "Energy",
    note: "Сильный контраст, импульс и спортивная энергия.",
    pageBg: "#000000",
    pageText: "#FFFFFF",
    surface: "#FFFFFF",
    surfaceText: "#000000",
    accent: "#FF3300",
    accentText: "#000000",
    accentSoft: "#FFCA00",
    muted: "#826E50",
    line: "#FFCA00",
    swatches: [
      { name: "Black", hex: "#000000", role: "Основной фон" },
      { name: "Deutsch Orange", hex: "#FF3300", role: "Энергия / CTA" },
      { name: "Sunny Yellow", hex: "#FFCA00", role: "Второй акцент" },
      { name: "Pink Lemonade", hex: "#FFCCFF", role: "Графические детали" },
      { name: "Golden Rush", hex: "#826E50", role: "Дополнительный тон" }
    ]
  },
  flow: {
    id: "flow",
    name: "Flow",
    note: "Воздух, гибкость и ощущение непрерывного движения.",
    pageBg: "#ABEEFE",
    pageText: "#000000",
    surface: "#FFFFFF",
    surfaceText: "#000000",
    accent: "#0A66DD",
    accentText: "#FFFFFF",
    accentSoft: "#FFCCFF",
    muted: "#826E50",
    line: "#0A66DD",
    swatches: [
      { name: "Sky Blue", hex: "#ABEEFE", role: "Основной фон" },
      { name: "Ocean Blue", hex: "#0A66DD", role: "Главный акцент" },
      { name: "White", hex: "#FFFFFF", role: "Поверхности" },
      { name: "Pink Lemonade", hex: "#FFCCFF", role: "Второй акцент" },
      { name: "Black", hex: "#000000", role: "Текст" }
    ]
  }
};

export function getPalette(id = "light") {
  return PALETTES[id] || PALETTES.light;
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
  const miniSwatches = palette.swatches.slice(0, 9).map((swatch) =>
    `<span class="palette-mini-swatch" style="--swatch-color:${swatch.hex}"></span>`
  ).join("");
  return `<button type="button" class="palette-card${active ? " is-selected" : ""}" data-palette-choice="${palette.id}" aria-pressed="${active}">
    <span class="palette-card__top"><span class="palette-card__name">${palette.name}</span><span class="palette-card__check">${active ? "✓" : "＋"}</span></span>
    <span class="palette-mini-swatches">${miniSwatches}</span>
    <span class="palette-card__note">${escapeHTML(palette.note)}</span>
    <span class="palette-card__action">${active ? "Выбрана" : "Выбрать палитру"}</span>
  </button>`;
}

export function renderColors(state) {
  const active = getPalette(state.paletteId);
  const options = Object.values(PALETTES).map((palette) =>
    `<option value="${palette.id}"${palette.id === active.id ? " selected" : ""}>${palette.name}</option>`
  ).join("");
  const cards = Object.values(PALETTES).map((palette) => paletteCard(palette, active.id)).join("");

  return `<section class="page-section colors-page">
    <div class="page-heading">
      <p class="eyebrow">02 / COLOR SYSTEM</p>
      <h1>Цветовая система</h1>
      <p class="page-lead">Три настроения одной айдентики. Выберите палитру — она обновит общую тему интерфейса и визуальные макеты.</p>
    </div>
    <div class="palette-grid">${cards}</div>
    <section class="color-detail panel" aria-live="polite">
      <div class="color-detail__header"><div><p class="eyebrow">ACTIVE COLOR SET</p><h2 data-color-name>${active.name}</h2><p data-color-note>${escapeHTML(active.note)}</p></div><span class="panel-index">01 / 03</span></div>
      <div class="color-live-preview" data-color-preview style="--preview-bg:${active.pageBg};--preview-ink:${active.pageText};--preview-accent:${active.accent};--preview-soft:${active.accentSoft};--preview-support0:${active.accentSupport0};--preview-support1:${active.accentSupport1};--preview-support2:${active.accentSupport2};--preview-support3:${active.accentSupport3}">
        <div class="color-live-preview__top"><span>EAZE / ${active.name.toUpperCase()}</span><span>COLOR IN MOTION</span></div>
        <div class="color-live-preview__main"><strong>MOVE IN<br>YOUR RHYTHM.</strong><span>Двигайся в своём ритме.</span></div>
        <div class="color-live-preview__bottom"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="swatch-grid" data-swatch-grid>${active.swatches.map(swatchMarkup).join("")}</div>
    </section>
  </section>`;
}

export function bindColors(root, store) {
  const onChange = (event) => {
    const field = event.target.closest('[data-state-field="paletteId"]');
    if (field) store.setState({ paletteId: field.value });
  };
  const onClick = (event) => {
    const card = event.target.closest("[data-palette-choice]");
    if (card) store.setState({ paletteId: card.dataset.paletteChoice });
  };
  root.addEventListener("change", onChange);
  root.addEventListener("click", onClick);
  return () => {
    root.removeEventListener("change", onChange);
    root.removeEventListener("click", onClick);
  };
}

export function updateColors(root, state) {
  const active = getPalette(state.paletteId);
  const select = root.querySelector('[data-state-field="paletteId"]');
  if (select) select.value = active.id;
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
    preview.style.setProperty("--preview-support0", active.accentSupport0);
    preview.style.setProperty("--preview-support1", active.accentSupport1);
    preview.style.setProperty("--preview-support2", active.accentSupport2);
    preview.style.setProperty("--preview-support3", active.accentSupport3);
    const top = preview.querySelector(".color-live-preview__top span");
    if (top) top.textContent = `EAZE / ${active.name.toUpperCase()}`;
  }
  if (swatches) swatches.innerHTML = active.swatches.map(swatchMarkup).join("");
}

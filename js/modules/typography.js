import { escapeHTML } from "../state.js";

/**
 * Страница 03 — Типографика.
 *
 * TODO: замените системные шрифты на шрифты проекта:
 *   1) подключите их в <head> index.html (например, через Google Fonts);
 *   2) пропишите font-family в FONTS ниже;
 *   3) при изменении набора обновите ALLOWED_FONTS в js/state.js.
 */
export const FONTS = {
  "font-1": {
    id: "font-1",
    name: "Шрифт 1",
    role: "HEADLINES / ЗАГОЛОВКИ",
    description: "Описание шрифта и сценариев его использования.",
    stack: '"Helvetica Neue", Arial, sans-serif',
    link: "#"
  },
  "font-2": {
    id: "font-2",
    name: "Шрифт 2",
    role: "BODY / ОСНОВНОЙ ТЕКСТ",
    description: "Описание шрифта и сценариев его использования.",
    stack: 'Georgia, "Times New Roman", serif',
    link: "#"
  }
};

const WEIGHT_LABELS = {
  400: "Regular",
  500: "Medium",
  600: "SemiBold",
  700: "Bold",
  800: "ExtraBold"
};

export function getFont(fontId) {
  return FONTS[fontId] || FONTS["font-1"];
}

export function getFontStack(fontId) {
  return getFont(fontId).stack;
}

function fontCard(font) {
  return `<article class="font-card panel">
    <div class="font-card__meta"><strong>${escapeHTML(font.name)}</strong><span>${escapeHTML(font.role)}</span></div>
    <p class="font-card__sample" style="font-family:${font.stack}">Образец<br>текста.</p>
    <p class="font-card__description">${escapeHTML(font.description)}</p>
    <a href="${font.link}" target="_blank" rel="noreferrer">Источник шрифта →</a>
  </article>`;
}

export function renderTypography(state) {
  const font = getFont(state.fontId);

  const fontOptions = Object.values(FONTS).map((item) =>
    `<option value="${item.id}"${state.fontId === item.id ? " selected" : ""}>${escapeHTML(item.name)}</option>`
  ).join("");

  const weightOptions = Object.entries(WEIGHT_LABELS).map(([weight, label]) =>
    `<option value="${weight}"${state.fontWeight === Number(weight) ? " selected" : ""}>${weight} — ${label}</option>`
  ).join("");

  return `<section class="page-section typography-page">
    <div class="page-heading">
      <p class="eyebrow">03 / TYPE SYSTEM</p>
      <h1>Типографика</h1>
      <p class="page-lead">Описание раздела. Выберите шрифт, насыщенность и размер — предпросмотр обновится сразу.</p>
    </div>

    <!-- Управление -->
    <div class="type-controls panel">
      <label class="field" for="font-select">
        <span class="field-label">Шрифт предпросмотра</span>
        <select id="font-select" class="form-control form-select" data-state-field="fontId">${fontOptions}</select>
      </label>
      <label class="field" for="weight-select">
        <span class="field-label">Насыщенность</span>
        <select id="weight-select" class="form-control form-select" data-state-field="fontWeight">${weightOptions}</select>
      </label>
      <label class="field field--range" for="font-size-range">
        <span class="field-label">Размер <output data-font-size>${state.fontSize} px</output></span>
        <input id="font-size-range" class="form-range" type="range" min="12" max="36" step="1" value="${state.fontSize}" data-state-field="fontSize">
        <span class="range-scale"><span>12 px</span><span>36 px</span></span>
      </label>
    </div>

    <!-- Живой образец -->
    <section class="type-preview panel">
      <div class="panel-heading">
        <div><p class="eyebrow">LIVE SPECIMEN</p><h2>Предпросмотр текста</h2></div>
        <span class="panel-index">Aa / Яя</span>
      </div>
      <label class="field" for="preview-text">
        <span class="field-label">Ваш текст</span>
        <input id="preview-text" class="form-control" type="text" maxlength="120" value="${escapeHTML(state.previewText)}" data-state-field="previewText">
      </label>
      <div class="type-specimen" data-type-specimen style="font-family:${font.stack};font-size:${state.fontSize}px;font-weight:${state.fontWeight}">
        <p class="type-specimen__eyebrow">${escapeHTML(font.name)} / ${state.fontWeight}</p>
        <p class="type-specimen__main" data-preview-text>${escapeHTML(state.previewText)}</p>
        <p class="type-specimen__alphabet">Аа Бб Вв Гг Дд Ее Ёё Жж Зз Ии Йй Кк Лл Мм Нн Оо Пп Рр Сс Тт Уу Фф Хх Цц Чч Шш Щщ Ъъ Ыы Ьь Ээ Юю Яя</p>
        <p class="type-specimen__numbers">Aa Bb Cc Dd Ee Ff Gg · 0123456789</p>
      </div>
    </section>

    <!-- Карточки шрифтовой пары -->
    <div class="font-pair-grid">${Object.values(FONTS).map(fontCard).join("")}</div>
  </section>`;
}

export function bindTypography(root, store) {
  const updateFromControl = (event) => {
    const control = event.target.closest("[data-state-field]");
    if (!control) return;
    const key = control.dataset.stateField;
    const value = key === "fontSize" || key === "fontWeight" ? Number(control.value) : control.value;
    store.setState({ [key]: value });
  };
  root.addEventListener("input", updateFromControl);
  root.addEventListener("change", updateFromControl);
  return () => {
    root.removeEventListener("input", updateFromControl);
    root.removeEventListener("change", updateFromControl);
  };
}

export function updateTypography(root, state) {
  const font = getFont(state.fontId);
  const specimen = root.querySelector("[data-type-specimen]");
  const previewText = root.querySelector("[data-preview-text]");
  const sizeOutput = root.querySelector("[data-font-size]");
  const fontSelect = root.querySelector('[data-state-field="fontId"]');
  const weightSelect = root.querySelector('[data-state-field="fontWeight"]');
  const sizeRange = root.querySelector('[data-state-field="fontSize"]');
  const textInput = root.querySelector('[data-state-field="previewText"]');

  if (specimen) {
    specimen.style.fontFamily = font.stack;
    specimen.style.fontSize = `${state.fontSize}px`;
    specimen.style.fontWeight = String(state.fontWeight);
    const eyebrow = specimen.querySelector(".type-specimen__eyebrow");
    if (eyebrow) eyebrow.textContent = `${font.name} / ${state.fontWeight}`;
  }
  if (previewText) previewText.textContent = state.previewText;
  if (sizeOutput) sizeOutput.textContent = `${state.fontSize} px`;
  if (fontSelect) fontSelect.value = state.fontId;
  if (weightSelect) weightSelect.value = String(state.fontWeight);
  if (sizeRange) sizeRange.value = String(state.fontSize);
  if (textInput && document.activeElement !== textInput) textInput.value = state.previewText;
}

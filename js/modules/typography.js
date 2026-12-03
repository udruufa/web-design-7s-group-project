import { escapeHTML } from "../state.js";

export const FONT_STACKS = {
  "Manrope": '"Manrope", Arial, sans-serif',
  "Golos Text": '"Golos Text", Arial, sans-serif'
};

export function getFontStack(fontId) {
  return FONT_STACKS[fontId] || FONT_STACKS["Golos Text"];
}

export function renderTypography(state) {
  const fontOptions = Object.keys(FONT_STACKS).map((font) =>
    `<option value="${font}"${state.fontId === font ? " selected" : ""}>${font}</option>`
  ).join("");
  const weightOptions = [400, 500, 600, 700, 800].map((weight) =>
    `<option value="${weight}"${state.fontWeight === weight ? " selected" : ""}>${weight} — ${weight === 400 ? "Regular" : weight === 500 ? "Medium" : weight === 600 ? "SemiBold" : weight === 700 ? "Bold" : "ExtraBold"}</option>`
  ).join("");

  return `<section class="page-section typography-page">
    <div class="page-heading">
      <p class="eyebrow">03 / TYPE SYSTEM</p>
      <h1>Типографика</h1>
      <p class="page-lead">Два бесплатных кириллических шрифта: Manrope задаёт выразительный ритм, Golos Text отвечает за ясное чтение.</p>
    </div>
    <div class="type-controls panel">
      <label class="field" for="font-select"><span class="field-label">Шрифт предпросмотра</span><select id="font-select" class="form-control form-select" data-state-field="fontId">${fontOptions}</select></label>
      <label class="field" for="weight-select"><span class="field-label">Насыщенность</span><select id="weight-select" class="form-control form-select" data-state-field="fontWeight">${weightOptions}</select></label>
      <label class="field field--range" for="font-size-range"><span class="field-label">Размер <output data-font-size>${state.fontSize} px</output></span><input id="font-size-range" class="form-range" type="range" min="12" max="36" step="1" value="${state.fontSize}" data-state-field="fontSize"><span class="range-scale"><span>12 px</span><span>36 px</span></span></label>
    </div>
    <section class="type-preview panel">
      <div class="panel-heading"><div><p class="eyebrow">LIVE SPECIMEN</p><h2>Предпросмотр текста</h2></div><span class="panel-index">Aa / Яя</span></div>
      <label class="field" for="preview-text"><span class="field-label">Ваш текст</span><input id="preview-text" class="form-control" type="text" maxlength="120" value="${escapeHTML(state.previewText)}" data-state-field="previewText"></label>
      <div class="type-specimen" data-type-specimen style="font-family:${getFontStack(state.fontId)};font-size:${state.fontSize}px;font-weight:${state.fontWeight}">
        <p class="type-specimen__eyebrow">${escapeHTML(state.fontId)} / ${state.fontWeight}</p>
        <p class="type-specimen__main" data-preview-text>${escapeHTML(state.previewText)}</p>
        <p class="type-specimen__alphabet">Аа Бб Вв Гг Дд Ее Ёё Жж Зз Ии Йй Кк Лл Мм Нн Оо Пп Рр Сс Тт Уу Фф Хх Цц Чч Шш Щщ Ъъ Ыы Ьь Ээ Юю Яя</p>
        <p class="type-specimen__numbers">0123456789 · MOVE IN YOUR RHYTHM.</p>
      </div>
    </section>
    <div class="font-pair-grid">
      <article class="font-card panel"><div class="font-card__meta"><strong>Manrope</strong><span>HEADLINES / 700–800</span></div><p class="font-card__sample font-card__sample--manrope">ДВИЖЕНИЕ<br>БЕЗ ГРАНИЦ.</p><p class="font-card__description">Геометричный и энергичный. Для заголовков, слоганов и крупных акцентов.</p><a href="https://fonts.google.com/specimen/Manrope" target="_blank" rel="noreferrer">Google Fonts →</a></article>
      <article class="font-card panel"><div class="font-card__meta"><strong>Golos Text</strong><span>BODY / 400–600</span></div><p class="font-card__sample font-card__sample--golos">Свобода<br>движения.</p><p class="font-card__description">Нейтральный и функциональный. Для основного текста, интерфейса и пояснений.</p><a href="https://fonts.google.com/specimen/Golos+Text" target="_blank" rel="noreferrer">Google Fonts →</a></article>
    </div>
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
  const specimen = root.querySelector("[data-type-specimen]");
  const previewText = root.querySelector("[data-preview-text]");
  const sizeOutput = root.querySelector("[data-font-size]");
  const fontSelect = root.querySelector('[data-state-field="fontId"]');
  const weightSelect = root.querySelector('[data-state-field="fontWeight"]');
  const sizeRange = root.querySelector('[data-state-field="fontSize"]');
  const textInput = root.querySelector('[data-state-field="previewText"]');

  if (specimen) {
    specimen.style.fontFamily = getFontStack(state.fontId);
    specimen.style.fontSize = `${state.fontSize}px`;
    specimen.style.fontWeight = String(state.fontWeight);
    const eyebrow = specimen.querySelector(".type-specimen__eyebrow");
    if (eyebrow) eyebrow.textContent = `${state.fontId} / ${state.fontWeight}`;
  }
  if (previewText) previewText.textContent = state.previewText;
  if (sizeOutput) sizeOutput.textContent = `${state.fontSize} px`;
  if (fontSelect) fontSelect.value = state.fontId;
  if (weightSelect) weightSelect.value = String(state.fontWeight);
  if (sizeRange) sizeRange.value = String(state.fontSize);
  if (textInput && document.activeElement !== textInput) textInput.value = state.previewText;
}

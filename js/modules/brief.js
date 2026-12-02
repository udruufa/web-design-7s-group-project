import { escapeHTML } from "../state.js";

/**
 * Страница 01 — Бриф.
 * Поля формы описываются массивом FIELDS: чтобы добавить поле,
 * добавьте объект сюда и ключ в DEFAULT_STATE / normalizeState (js/state.js).
 */
const FIELDS = [
  { key: "name", label: "Название бренда", type: "input", hint: "Короткое имя бренда" },
  { key: "slogan", label: "Слоган", type: "input", hint: "Фраза, которая передаёт характер бренда" },
  { key: "audience", label: "Аудитория", type: "textarea", hint: "Для кого существует бренд" },
  { key: "goal", label: "Цель бренда", type: "textarea", hint: "Что бренд объединяет или обещает" },
  { key: "character", label: "Характер", type: "textarea", hint: "Каким бренд должен ощущаться" }
];

export function renderBrief(state) {
  const fields = FIELDS.map((field) => {
    const value = escapeHTML(state[field.key]);
    const control = field.type === "textarea"
      ? `<textarea class="form-control form-control--textarea" data-state-field="${field.key}" rows="3" placeholder="${field.hint}">${value}</textarea>`
      : `<input class="form-control" data-state-field="${field.key}" type="text" value="${value}" placeholder="${field.hint}">`;
    return `<label class="field field--brief"><span class="field-label">${field.label}</span>${control}</label>`;
  }).join("");

  return `
    <section class="page-section brief-page">
      <div class="page-heading">
        <p class="eyebrow">01 / BRAND FOUNDATION</p>
        <h1>Бриф бренда</h1>
        <p class="page-lead">Заголовок-описание страницы. Введённые здесь данные используются в остальных разделах и в макетах.</p>
      </div>

      <div class="brief-grid">
        <!-- Форма -->
        <section class="panel brief-form-panel" aria-labelledby="brief-form-title">
          <div class="panel-heading">
            <div>
              <p class="eyebrow">PROJECT INPUT</p>
              <h2 id="brief-form-title">Исходные данные</h2>
            </div>
            <span class="panel-index">01—05</span>
          </div>
          <div class="brief-fields">${fields}</div>
        </section>

        <!-- Сводка (обновляется по мере ввода) -->
        <aside class="brief-summary" aria-label="Краткое описание бренда">
          <div class="brief-summary__top"><span>BRAND SNAPSHOT</span><span>↓</span></div>
          <div class="brief-summary__body">
            <p class="brief-summary__kicker">КАТЕГОРИЯ / НАПРАВЛЕНИЕ</p>
            <p class="brief-summary__name" data-preview="name">${escapeHTML(state.name)}</p>
            <p class="brief-summary__slogan" data-preview="slogan">${escapeHTML(state.slogan)}</p>
            <div class="brief-summary__rule"></div>
            <p class="brief-summary__label">AUDIENCE</p>
            <p class="brief-summary__copy" data-preview="audience">${escapeHTML(state.audience)}</p>
            <p class="brief-summary__label">PURPOSE</p>
            <p class="brief-summary__copy" data-preview="goal">${escapeHTML(state.goal)}</p>
            <p class="brief-summary__label">PERSONALITY</p>
            <p class="brief-summary__copy" data-preview="character">${escapeHTML(state.character)}</p>
          </div>
          <div class="brief-summary__footer"><span>СЛОГАН БРЕНДА</span><span>BRAND / ГОД</span></div>
        </aside>
      </div>
    </section>`;
}

export function bindBrief(root, store) {
  const onInput = (event) => {
    const control = event.target.closest("[data-state-field]");
    if (!control) return;
    store.setState({ [control.dataset.stateField]: control.value });
  };
  root.addEventListener("input", onInput);
  return () => root.removeEventListener("input", onInput);
}

export function updateBrief(root, state) {
  FIELDS.forEach(({ key }) => {
    const preview = root.querySelector(`[data-preview="${key}"]`);
    if (preview) preview.textContent = state[key];

    // Синхронизируем поле формы (например, после кнопки «Загрузить»),
    // но не трогаем то, в которое сейчас вводится текст.
    const control = root.querySelector(`[data-state-field="${key}"]`);
    if (control && document.activeElement !== control) control.value = state[key];
  });
}

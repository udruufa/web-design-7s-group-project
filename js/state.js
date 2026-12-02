/**
 * Единый источник состояния приложения.
 * Все страницы читают данные из store и отправляют изменения через setState().
 *
 * Чтобы добавить новое поле в общую модель:
 *   1) добавьте его в DEFAULT_STATE;
 *   2) добавьте проверку в normalizeState().
 */

export const DEFAULT_STATE = Object.freeze({
  // --- Бриф ---
  name: "Название бренда",
  slogan: "Слоган бренда",
  audience: "Описание целевой аудитории",
  goal: "Цель бренда",
  character: "Характер бренда",

  // --- Цвет ---
  paletteId: "palette-1",

  // --- Типографика ---
  fontId: "font-1",
  fontSize: 16,
  fontWeight: 400,
  previewText: "Пример текста для предпросмотра",

  // --- Макеты ---
  layoutId: "layout-1"
});

// Допустимые значения. При добавлении палитры/шрифта/макета в модулях
// не забудьте добавить его id и сюда.
const ALLOWED_PALETTES = new Set(["palette-1", "palette-2", "palette-3"]);
const ALLOWED_FONTS = new Set(["font-1", "font-2"]);
const ALLOWED_LAYOUTS = new Set(["layout-1", "layout-2", "layout-3"]);
const ALLOWED_WEIGHTS = [400, 500, 600, 700, 800];
const STATE_KEYS = Object.keys(DEFAULT_STATE);

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function nearestWeight(value) {
  const number = Number(value);
  return ALLOWED_WEIGHTS.reduce((best, weight) =>
    Math.abs(weight - number) < Math.abs(best - number) ? weight : best,
    ALLOWED_WEIGHTS[0]
  );
}

/** Возвращает безопасный объект строго с полями общей модели. */
export function normalizeState(candidate = {}) {
  const source = candidate && typeof candidate === "object" ? candidate : {};
  const merged = { ...DEFAULT_STATE, ...source };
  const safe = {};

  for (const key of ["name", "slogan", "audience", "goal", "character", "previewText"]) {
    safe[key] = String(merged[key] ?? DEFAULT_STATE[key]).slice(0, 1200);
  }

  safe.paletteId = ALLOWED_PALETTES.has(merged.paletteId) ? merged.paletteId : DEFAULT_STATE.paletteId;
  safe.fontId = ALLOWED_FONTS.has(merged.fontId) ? merged.fontId : DEFAULT_STATE.fontId;
  safe.fontSize = clamp(Math.round(Number(merged.fontSize) || DEFAULT_STATE.fontSize), 12, 36);
  safe.fontWeight = nearestWeight(merged.fontWeight);
  safe.layoutId = ALLOWED_LAYOUTS.has(merged.layoutId) ? merged.layoutId : DEFAULT_STATE.layoutId;

  // Не допускаем появления полей, не входящих в общую модель.
  return Object.fromEntries(STATE_KEYS.map((key) => [key, safe[key]]));
}

export function createStore(initialState = DEFAULT_STATE) {
  let currentState = normalizeState(initialState);
  const listeners = new Set();

  function getState() {
    return { ...currentState };
  }

  function notify() {
    const snapshot = getState();
    listeners.forEach((listener) => listener(snapshot));
  }

  /** Частичное обновление: store.setState({ name: "Новое имя" }) */
  function setState(patch) {
    if (!patch || typeof patch !== "object") return getState();
    currentState = normalizeState({ ...currentState, ...patch });
    notify();
    return getState();
  }

  /** Полная замена состояния (загрузка черновика). */
  function replaceState(nextState) {
    currentState = normalizeState(nextState);
    notify();
    return getState();
  }

  function reset() {
    return replaceState(DEFAULT_STATE);
  }

  function subscribe(listener) {
    if (typeof listener !== "function") return () => { };
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return { getState, setState, replaceState, reset, subscribe };
}

/** Экранирование пользовательского текста перед вставкой в HTML-шаблон. */
export function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

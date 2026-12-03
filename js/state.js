export const DEFAULT_STATE = Object.freeze({
  // --- Бриф ---
  name: "EAZE",
  slogan: "Двигайся в своём ритме.",
  audience: "Люди 25–35 лет, спортсмены и сторонники активного образа жизни",
  goal: "Объединить стиль, комфорт и универсальность",
  character: "Динамичный, уверенный, современный, вдохновляющий",

  // --- Цвет ---
  paletteId: "light",

  // --- Типографика ---
  fontId: "Golos Text",
  fontSize: 16,
  fontWeight: 400,
  previewText: "«Создано ради движения.»",

  // --- Макеты ---
  layoutId: "hero-banner"
});

// Допустимые значения. При добавлении палитры/шрифта/макета в модулях
// не забудьте добавить его id и сюда.
const ALLOWED_PALETTES = new Set(["light", "energy", "flow"]);
const ALLOWED_FONTS = new Set(["Manrope", "Golos Text"]);
const ALLOWED_LAYOUTS = new Set(["hero-banner", "split-poster", "pulse-poster"]);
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

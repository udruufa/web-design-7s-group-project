/**
 * Изолированный слой localStorage.
 * В случае запрета доступа, переполнения или повреждённого JSON приложение
 * продолжает работать в памяти и возвращает человеку понятный статус.
 */
import { normalizeState } from "./state.js";

export const STORAGE_KEY = "brandbook-draft";

function readableError(error) {
  if (error?.name === "QuotaExceededError") {
    return "В хранилище браузера закончилось место.";
  }
  if (error?.name === "SecurityError") {
    return "Браузер запретил доступ к локальному хранилищу.";
  }
  return "Браузер не разрешил доступ к локальному хранилищу.";
}

export function readDraft() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return { ok: true, found: false, state: null, message: "Сохранённый черновик не найден. Используются значения по умолчанию." };
    }

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { ok: false, found: false, state: null, message: "Сохранённый черновик повреждён. Используются значения по умолчанию." };
    }

    return {
      ok: true,
      found: true,
      state: normalizeState(parsed),
      message: "Черновик загружен из этого браузера."
    };
  } catch (error) {
    return {
      ok: false,
      found: false,
      state: null,
      message: `${readableError(error)} Работа продолжается без сохранения.`
    };
  }
}

export function saveDraft(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeState(state)));
    return { ok: true, message: "Изменения сохранены в этом браузере." };
  } catch (error) {
    return {
      ok: false,
      message: `${readableError(error)} Изменения останутся в памяти до перезагрузки страницы.`
    };
  }
}

export function clearDraft() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return { ok: true, message: "Черновик удалён. Восстановлены значения по умолчанию." };
  } catch (error) {
    return {
      ok: false,
      message: `${readableError(error)} Данные сброшены только в текущей вкладке.`
    };
  }
}

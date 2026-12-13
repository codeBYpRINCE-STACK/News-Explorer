import { normalizeArticle } from "./validators";

const BOOKMARKS_KEY = "news_explorer_bookmarks_v1";
const THEME_KEY = "news_explorer_theme_v1";

export function loadBookmarks() {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item, idx) => normalizeArticle(item, idx))
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function saveBookmarks(articles) {
  try {
    const sanitized = Array.isArray(articles)
      ? articles.map((item, idx) => normalizeArticle(item, idx)).filter(Boolean)
      : [];
    window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(sanitized));
  } catch {
    // Fail silently if storage quota is full or blocked by browser privacy settings
  }
}

export function loadThemePreference() {
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Ignore storage access error
  }
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function saveThemePreference(theme) {
  if (theme !== "light" && theme !== "dark") return;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage access error
  }
}
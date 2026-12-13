import { getDemoTopHeadlines, searchDemoArticles } from "../data/demoNews";
import { normalizeArticle, sanitizeSearchQuery } from "../utils/validators";

const BASE_URL = "https://gnews.io/api/v4";
const DEFAULT_MAX_RESULTS = 10;

export const CATEGORIES = [
  { id: "general", label: "General" },
  { id: "world", label: "World" },
  { id: "nation", label: "Nation" },
  { id: "business", label: "Business" },
  { id: "technology", label: "Technology" },
  { id: "entertainment", label: "Entertainment" },
  { id: "sports", label: "Sports" },
  { id: "science", label: "Science" },
  { id: "health", label: "Health" },
];

export const COUNTRIES = [
  { code: "", label: "All Countries" },
  { code: "us", label: "United States" },
  { code: "gb", label: "United Kingdom" },
  { code: "in", label: "India" },
  { code: "ca", label: "Canada" },
  { code: "au", label: "Australia" },
  { code: "de", label: "Germany" },
  { code: "fr", label: "France" },
  { code: "jp", label: "Japan" },
];

export const LANGUAGES = [
  { code: "", label: "All Languages" },
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "ja", label: "Japanese" },
];

export const SORT_OPTIONS = [
  { value: "publishedAt", label: "Newest First" },
  { value: "relevance", label: "Most Relevant" },
];

const responseCache = new Map();
const CACHE_TTL_MS = 2 * 60 * 1000;
let quotaExhausted = false;

function getApiKey() {
  const raw = import.meta.env.VITE_GNEWS_API_KEY;
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim().replace(/^["']|["']$/g, "");
  if (!trimmed || trimmed === "your_api_key_here") return "";
  return trimmed;
}

export function isDemoModeActive() {
  return !getApiKey();
}

function mapHttpError(status, apiErrors = []) {
  const detail =
    Array.isArray(apiErrors) && apiErrors.length > 0
      ? ` (${apiErrors.join(" ")})`
      : "";

  switch (status) {
    case 400:
      return `Invalid search parameters${detail}. Please adjust your filters and try again.`;
    case 401:
    case 403:
      return `Invalid or unauthorized GNews API key${detail}. Check your VITE_GNEWS_API_KEY configuration.`;
    case 429:
      quotaExhausted = true;
      return "Daily GNews API rate limit reached (HTTP 429). Automatic retries are paused to protect your quota.";
    case 500:
    case 502:
    case 503:
      return "GNews service is temporarily unavailable. Please try again shortly.";
    default:
      return `Unable to retrieve news articles (HTTP ${status})${detail}.`;
  }
}

async function requestGNews(endpoint, queryParams, signal) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("MISSING_API_KEY");
  }

  if (quotaExhausted) {
    throw new Error(
      "API quota limit was reached during this session. Reload after quota reset or remove VITE_GNEWS_API_KEY to use Demo Mode."
    );
  }

  const cacheKey = `${endpoint}?${queryParams.toString()}`;
  const cached = responseCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  const authParams = new URLSearchParams(queryParams);
  authParams.set("apikey", apiKey);

  let response;
  try {
    response = await fetch(`${BASE_URL}/${endpoint}?${authParams.toString()}`, {
      method: "GET",
      signal,
    });
  } catch (err) {
    if (err && err.name === "AbortError") {
      throw err;
    }
    throw new Error("Network error: Unable to reach GNews. Check your internet connection.");
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    if (!response.ok) {
      throw new Error(mapHttpError(response.status));
    }
    throw new Error("Received malformed JSON from the news provider.");
  }

  if (!response.ok) {
    throw new Error(mapHttpError(response.status, payload?.errors));
  }

  if (!payload || !Array.isArray(payload.articles)) {
    throw new Error("Unexpected response structure received from GNews API.");
  }

  const normalizedArticles = payload.articles
    .map((item, idx) => normalizeArticle(item, idx))
    .filter(Boolean);

  const result = {
    articles: normalizedArticles,
    totalArticles:
      typeof payload.totalArticles === "number"
        ? payload.totalArticles
        : normalizedArticles.length,
    isDemo: false,
  };

  responseCache.set(cacheKey, {
    timestamp: Date.now(),
    data: result,
  });

  return result;
}

export async function fetchTopHeadlines({
  category = "general",
  country = "",
  lang = "en",
  max = DEFAULT_MAX_RESULTS,
  signal,
} = {}) {
  if (isDemoModeActive()) {
    const demo = getDemoTopHeadlines({ category, country, lang });
    return {
      articles: demo.articles.map((item, idx) => normalizeArticle(item, idx)).filter(Boolean),
      totalArticles: demo.totalArticles,
      isDemo: true,
    };
  }

  const validCategory = CATEGORIES.some((c) => c.id === category) ? category : "general";
  const params = new URLSearchParams();
  params.set("category", validCategory);
  params.set("max", String(Math.min(Math.max(1, max), 10)));
  if (country) params.set("country", country);
  if (lang) params.set("lang", lang);

  return requestGNews("top-headlines", params, signal);
}

export async function searchArticles({
  query,
  country = "",
  lang = "en",
  sortBy = "publishedAt",
  page = 1,
  max = DEFAULT_MAX_RESULTS,
  signal,
} = {}) {
  const cleanQuery = sanitizeSearchQuery(query);
  if (!cleanQuery) {
    return { articles: [], totalArticles: 0, isDemo: isDemoModeActive() };
  }

  if (isDemoModeActive()) {
    const demo = searchDemoArticles({ query: cleanQuery, page, pageSize: 6 });
    return {
      articles: demo.articles.map((item, idx) => normalizeArticle(item, idx)).filter(Boolean),
      totalArticles: demo.totalArticles,
      hasMore: demo.hasMore,
      isDemo: true,
    };
  }

  const params = new URLSearchParams();
  params.set("q", cleanQuery);
  params.set("max", String(Math.min(Math.max(1, max), 10)));
  params.set("page", String(Math.max(1, page)));
  params.set("sortby", sortBy === "relevance" ? "relevance" : "publishedAt");
  if (country) params.set("country", country);
  if (lang) params.set("lang", lang);

  const data = await requestGNews("search", params, signal);
  return {
    ...data,
    hasMore: page * max < data.totalArticles && page < 10,
  };
}
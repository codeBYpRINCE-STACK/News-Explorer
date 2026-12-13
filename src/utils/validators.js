const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);
const MAX_QUERY_LENGTH = 150;

/**
 * Validates external URLs and strictly enforces HTTP/HTTPS protocols.
 */
export function isValidHttpUrl(rawUrl) {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) {
    return false;
  }
  try {
    const parsed = new URL(rawUrl.trim());
    return ALLOWED_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Returns a safe HTTP/HTTPS URL or null if unsafe/malformed.
 */
export function sanitizeExternalUrl(rawUrl) {
  return isValidHttpUrl(rawUrl) ? rawUrl.trim() : null;
}

/**
 * Trims, normalizes whitespace, and enforces maximum length on search queries.
 */
export function sanitizeSearchQuery(input) {
  if (typeof input !== "string") {
    return "";
  }
  return input.trim().replace(/\s+/g, " ").slice(0, MAX_QUERY_LENGTH);
}

/**
 * Normalizes and validates an article object from API or localStorage.
 * Ensures safe strings and valid external URLs without trusting raw payloads.
 */
export function normalizeArticle(raw, index = 0) {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const safeUrl = sanitizeExternalUrl(raw.url);
  const title = typeof raw.title === "string" ? raw.title.trim() : "";

  if (!safeUrl || !title) {
    return null;
  }

  const sourceName =
    raw.source && typeof raw.source.name === "string" && raw.source.name.trim()
      ? raw.source.name.trim()
      : typeof raw.sourceName === "string" && raw.sourceName.trim()
        ? raw.sourceName.trim()
        : "News Source";

  const sourceUrl =
    raw.source && isValidHttpUrl(raw.source.url) ? raw.source.url.trim() : null;

  const safeImage = isValidHttpUrl(raw.image) ? raw.image.trim() : null;

  return {
    id: safeUrl || `article-${index}`,
    title,
    description:
      typeof raw.description === "string" && raw.description.trim()
        ? raw.description.trim()
        : "No summary description provided by the publisher.",
    url: safeUrl,
    image: safeImage,
    publishedAt: typeof raw.publishedAt === "string" ? raw.publishedAt : "",
    source: {
      name: sourceName,
      url: sourceUrl,
    },
    isDemo: Boolean(raw.isDemo),
  };
}